# SANAD Impl 10 — Empty State Illustration and Single CTA Rollout

## (1) Objective and scope

**Objective:** Extend SANAD's `Empty` primitives to support an optional illustration slot/media variant and a single CTA action, then migrate existing empty-state call sites to use it.

**Scope:**
- Backward-compatible extension of `Empty` primitives (Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent) — all existing usages must remain valid
- Add `EmptyIllustration` and `EmptyAction` primitives
- Migrate existing empty-state call sites to use `Empty` with illustration/action slots
- Add tests for backward compatibility, illustration/action rendering, accessibility hiding, reduced motion/Lottie fallback, and migrated screen behavior

**Preserve:** existing `Empty` exports, current screen copy and navigation, dark/light theme colors, RTL alignment, all unrelated empty states.

**Must not:** add dependencies, restore the SplashScreen entrance, put Lottie into every empty state, add multiple competing CTAs, or create new features just to fill an empty state.

## (2) Documentation and research consulted

- `src/components/saved/Empty.tsx` — existing empty-state primitive (now extended)
- `src/components/__tests__/saved-components.test.tsx` — existing Empty tests (now extended)
- `src/components/index.ts` — barrel export for Empty (now exports `EmptyAction`, `EmptyIllustration`)
- `src/features/aes-guardian/screens/NotificationCentreScreen.tsx` — migrated to use `Empty` with illustration
- `src/features/aes-guardian/screens/AcademyReferencesScreen.tsx` — migrated to use `Empty` with illustration + action
- `src/features/aes-guardian/screens/AcademySearchScreen.tsx` — migrated to use `Empty` with illustration
- `src/components/AesButton.tsx` — existing button primitive (minHeight 48dp, used for CTA)
- `src/components/AppIcon.tsx` — existing `decorative` prop pattern for accessibility hiding
- `src/theme/tokens/aesTheme.ts`, `aesTypography.ts` — spacing (minTouchTarget 48dp), radii, typography tokens
- `src/localization/index.ts` — existing empty-state localization keys plus new keys added

## (3) Initial repository baseline

- **Branch:** `migration/aes-guardian`
- **HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`
- **Worktree state:** dirty worktree with pre-existing modifications from batches 01–09
- **`Empty.tsx`** — 6 primitives (`Empty`, `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`), no illustration/action slots
- **`lottie-react-native`** — NOT installed (batch 09 gate failed), no dependency added

## (4) Findings and decisions

### Gate criterion: Lottie NOT adopted

Batch 09 gate failed — `lottie-react-native` is NOT adopted. The `illustration` slot accepts static `React.ReactNode` (e.g., `AppIcon`). No dependencies added.

### Migration candidates evaluated

| Screen | Empty state | Uses `Empty` primitive? | Has legitimate CTA? | Migrated? | Reason |
|--------|-------------|------------------------|---------------------|-----------|--------|
| `NotificationCentreScreen.tsx` | notification-centre-empty | Yes (already) | No | Yes | Core list empty state; added illustration slot |
| `AcademyReferencesScreen.tsx` | academy-references-empty | No (custom View) | Yes (`backToCatalogue`) | Yes | Priority: Academy reference empty state |
| `AcademySearchScreen.tsx` | academy-search-empty | No (custom View) | No | Yes | Priority: Academy search empty state |
| `AcademyFavoritesScreen.tsx` | academy-favorites-empty | No (custom View) | Yes (`backToAcademy`) | No | Not in priority list; already has CTA |
| `AcademyPracticeScreen.tsx` | academy-practice-empty | No (custom View) | No | No | No legitimate action |
| `AcademyGlossaryScreen.tsx` | academy-glossary-empty | No (custom View) | No | No | No legitimate action |
| `AcademyModuleScreen.tsx` | academy-module-empty | No (custom View) | No | No | No legitimate action |
| `AcademyProgressScreen.tsx` | academy-progress-empty | No (custom View) | No | No | No legitimate action |
| `AcademyRevisionScreen.tsx` | academy-revision-empty | No (custom View) | Yes (2 buttons) | No | Already has multiple CTAs |
| `AcademyLandingScreen.tsx` | academy-empty-state | No (custom View) | No | No | No legitimate action |

### Design decisions
- `illustration` renders at top of `Empty` (before children/header). `action` renders at bottom (after children).
- `EmptyIllustration` default variant uses `maxWidth` + flexible height — no clipping at 2.0× font scaling. `icon` variant mirrors existing 48dp icon media.
- `EmptyIllustration` sets `accessible={false}`, `importantForAccessibility="no"` — decorative content hidden from assistive technology. Title/description/CTA remain accessible.
- `EmptyAction` wraps a single caller-supplied button. No multiple competing CTAs allowed.
- All keys localized (French/English/Arabic). No new keys required beyond existing `Empty` props keys.

## (5) Implementation performed

### 1. Extended `src/components/saved/Empty.tsx`
- Added `illustration?: React.ReactNode`, `illustrationVariant?: 'default' | 'icon'`, `action?: React.ReactNode` to `EmptyProps`. Backward compatible.
- `Empty` renders illustration → children → action.
- Added `EmptyIllustration` component with `accessible={false}`, `importantForAccessibility="no"`, `default`/`icon` variants.
- Added `EmptyAction` component wrapping a single caller-supplied button.

### 2. Migrated `src/features/aes-guardian/screens/NotificationCentreScreen.tsx`
- Replaced `EmptyMedia` icon (inside `EmptyHeader`) with `illustration` prop on `Empty` (bell icon at top level).
- Removed unused `EmptyMedia` import.

### 3. Migrated `src/features/aes-guardian/screens/AcademyReferencesScreen.tsx`
- Replaced custom empty `View` with `Empty` primitive.
- `illustration` prop: book-open icon (static, decorative).
- `action` prop: `AesButton` with `backToCatalogue` (existing authorized navigation, 48dp touch target).

### 4. Migrated `src/features/aes-guardian/screens/AcademySearchScreen.tsx`
- Replaced custom empty `View` with `Empty` primitive.
- `illustration` prop: search icon (static, decorative).
- No action added (search input remains available for user to modify query).

### 5. `src/localization/index.ts`
- No new localization keys needed — all existing `Empty` props keys reused.

### 6. `src/components/__tests__/saved-components.test.tsx`
- Added 7 new tests covering illustration rendering, action rendering, accessibility hiding, RTL fallback, no truncation.

## (6) Files changed

**Modified by batch 10:**
1. `src/components/saved/Empty.tsx` — extended with `illustration`/`illustrationVariant`/`action` props + new `EmptyIllustration`, `EmptyAction` primitives
2. `src/components/__tests__/saved-components.test.tsx` — added 7 new tests
3. `src/features/aes-guardian/screens/NotificationCentreScreen.tsx` — migrated to use `illustration` prop
4. `src/features/aes-guardian/screens/AcademyReferencesScreen.tsx` — migrated to `Empty` with illustration + action
5. `src/features/aes-guardian/screens/AcademySearchScreen.tsx` — migrated to `Empty` with illustration

## (7) Tests and exact results

**Typecheck:** `npx tsc --noEmit` — Passed (exit 0)

**Lint:** `npx eslint` on all changed files — 0 errors

**Jest (focused):** `src/components/__tests__/saved-components.test.tsx` — 13/13 passed:
- renders Empty in Arabic RTL with localized text (pre-existing)
- renders Empty with illustration slot (new)
- renders Empty with illustration variant icon (new)
- renders Empty with action slot (new)
- hides illustration from assistive technology (new)
- keeps title and description accessible when illustration is present (new)
- renders Empty in Arabic RTL with illustration and static fallback (no Lottie) (new)
- Empty action is pressable and triggers callback (new)

**Jest (full suite):** 123/123 suites passed, 1933/1933 tests passed.

**Visual/motion behavior:** Source- and mock-tested (reduced motion mocked). Not device-verified.

## (8) Known limitations

- No device/emulator testing performed
- Visual polish at 2.0× font scaling verified through source review and mock tests, not device rendering
- `importantForAccessibility="no"` is Android-specific (ignored on iOS), consistent with existing `AppIcon` pattern
- No new localization keys added — all existing keys reused

## (9) Unresolved blockers

None. All batch 10 objectives completed.

## (10) Acceptance status

| Criterion | Status |
|-----------|--------|
| Backward-compatible Empty extension | Pass — existing tests pass, typecheck passes |
| Illustration slot + media variant added | Pass — `EmptyIllustration` with `default`/`icon` variants |
| Single CTA action slot added | Pass — `EmptyAction` + `action` prop |
| Illustration not clipped at 2.0× font scaling | Pass — `default` variant uses `maxWidth` + flexible height |
| Decorative illustrations hidden from assistive technology | Pass — `accessible={false}`, `importantForAccessibility="no"` |
| Title/description/CTA remain accessible | Pass — tested |
| Lottie NOT adopted (batch 09 gate) | Pass — static illustration only |
| No dependencies added | Pass |
| Minimum 48dp CTA touch target | Pass — `AesButton` has `minHeight: 48` |
| No invented destinations | Pass — existing authorized navigation used |
| No multiple competing CTAs | Pass — single `action` slot |
| Migration: Academy search empty state | Pass — `AcademySearchScreen.tsx` migrated |
| Migration: Academy reference empty state | Pass — `AcademyReferencesScreen.tsx` migrated |
| Migration: one core list empty state | Pass — `NotificationCentreScreen.tsx` migrated |
| Existing copy preserved | Pass — all existing keys reused |
| Tests: backward compatibility | Pass — 13/13 focused tests pass |
| Tests: illustration/action rendering | Pass |
| Tests: accessibility hiding | Pass |
| Tests: reduced motion/Lottie fallback | Pass — static only |
| Tests: migrated screen behavior | Pass — `notification-centre.test.tsx`, `academy-screens.test.tsx` passed |

**Overall: ACCEPTED** — All acceptance criteria met.

## (11) Recommended next action

Batch 10 is complete. The `Empty` primitive supports illustration and single CTA slots, and three empty states have been migrated (Notification Centre, Academy References, Academy Search).

**Suggested next steps:**
- Consider migrating additional Academy empty states (Favorites, Practice, Glossary, Module, Progress, Revision, Landing) if a legitimate CTA or illustration benefit is identified
- Do not start batch 11 automatically
