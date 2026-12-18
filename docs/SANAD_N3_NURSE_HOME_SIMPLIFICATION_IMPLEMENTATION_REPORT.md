# SANAD — N3 Implementation Report: Nurse Home Simplification & Quick-Access Hierarchy

## 1. Executive Summary and Disposition

**Disposition:** **SOURCE-COMPLETE / VERIFIED AT SOURCE-MOCK LEVEL (NATIVE ANDROID ACCEPTANCE PENDING)**

SANAD UX Refinement Batch **N3** audited every actionable and informational element on `NurseHomeScreen`, separated primary emergency response from secondary incident workflows and the independent educational pillar, removed redundant bottom-tab mirror cards and inline session-reset bloat, and improved Arabic RTL structure while retaining the **Liquid Glass bottom navigation**, onboarding/app entrance, **N1** typography/font-scaling policy, and **N2** data-entry/error-handling integrity.

Key outcomes:
- **Redundant rows removed/consolidated:** Removed the `"Signaler un AES"` (`nurse-home-report` -> `tabNavigation.navigate('report')`) and `"Ma prise en charge"` (`nurse-home-care` -> `tabNavigation.navigate('care')`) tab-mirror cards, and consolidated the duplicate `"Éducation"` tab switch (`nurse-home-education`) plus verbose `"Mes favoris"` session-warning card (`nurse-home-my-favorites`, already hosted inside `AcademyLandingWithFavoritesScreen`) into one direct, independent **Open Academy** entry (`nurse-home-academy` -> `rootNavigation?.navigate('academy')`).
- **Clear visual pyramid:** `nurse-home-urgent-cta` is now the single dominant solid-green primary Hero CTA; `nurse-home-new-report` (`newDeclaration`) and `nurse-home-my-incidents` (`nurseIncidentList`) form a balanced 2-up secondary workflow row (`palette.surface`, green accent border on `New report`); and `nurse-home-academy` anchors a dedicated independent educational pillar (`icon="book-open"`).
- **Proactive clinical follow-up fixed & retained:** `nurse-home-follow-up-reminder` now renders with RTL-aware row direction (`getLayoutRowDirection`), an icon, and stacked `actionCopy` text wrapping rather than flat horizontal concatenation.
- **Full verification after the final edit:** **105/105 Jest suites (1,925 tests)** passed (`198.766 s`), **`npm run typecheck`** exited `0`, **`npm run lint`** exited `0` (`0` errors, `379` pre-existing warnings), and **`git diff --check`** exited `0`. No Android build, Gradle command, emulator launch, or physical-device installation was executed.

---

## 2. Documents and Research Consulted

- `.agents/skills/sanad-prompt-standard/SKILL.md` (SANAD Master Prompt Engineering Standard).
- `.unslop-anything/chart.md` and Dr. Unslopovich's diagnosis (`.unslop-anything/visits/2026-12-09-2208-nurse-app.md`).
- `docs/SANAD_N1_TYPOGRAPHY_ARABIC_IMPLEMENTATION_REPORT.md` (amended P04 font scaling, Arabic RTL normalization, `getLayoutRowDirection`, and Liquid Glass tab preservation).
- `docs/SANAD_N2_ERROR_HANDLING_DATA_ENTRY_IMPLEMENTATION_REPORT.md` (truthful local persistence, retry/recovery guarantees, and N2-to-N3 boundary).
- `docs/screenshots/SANAD_FULL_UI_AUDIT_GROUND_ZERO/MANIFEST.md` plus captured Nurse Home PNGs (`05_NurseHome_fr_light_top.png`, `06_NurseHome_fr_light_scrolled.png`) — also noted directly that manifest entries `24_NurseHome_ar_light_top.png` and `25_NurseHome_ar_light_scrolled.png` actually capture the older Arabic Profile screen prior to Nurse-only/N1 updates rather than `NurseHomeScreen`.
- `docs/SANAD_UX_REFINEMENT_BATCH_01_HOME_AND_VISUAL_DENSITY.md`.
- `docs/SANAD_P20_HOME_SHORTCUTS_IMPLEMENTATION_REPORT.md` (New report / My incidents routing context).
- `docs/SANAD_P22_FAVORITES_IMPLEMENTATION_REPORT.md` (Academy Landing & Favorites shortcut architecture).
- `docs/SANAD_LIQUID_GLASS_NAVIGATION_INTEGRATION_REPORT.md` (tab dock destinations, height, and RTL ordering).
- `docs/SANAD_NURSE_SPECIALISED_PRODUCT_TRANSITION_AUDIT.md`.
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` (ARCH-03 open Academy decision, ADR-02, ADR-10).
- Live source inspected across `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`, `src/navigation/AesGuardianTabNavigator.tsx`, `src/navigation/LiquidGlassNavigation.tsx`, `src/navigation/AppNavigator.tsx`, `src/features/aes-guardian/screens/PersonalCareScreen.tsx`, `src/features/academy/screens/AcademyFavoritesEntryScreens.tsx`, `src/features/aes-guardian/screens/AcademyLandingScreen.tsx`, `src/components/AppIcon.tsx`, `src/features/aes-guardian/navigation/notification-navigation-resolver.ts`, and `src/localization/index.ts`.

Programme I was previously confirmed absent and was not reconstructed.

---

## 3. Initial Repository State

Recorded at N3 start before any N3 file edit:
- **Branch:** `migration/aes-guardian`
- **HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`
- **`git status --porcelain` counts:** `369` total (`146` tracked modified, `223` untracked, `0` staged).
- All prior N1, N2, Step 1–4, Ground Zero, and Android build/cache state was preserved intact.

---

## 4. Nurse Home Action-to-Destination Audit

Every element on `NurseHomeScreen` was audited against the five permanently docked **Liquid Glass** tabs (`home`, `education`, `report`, `care`, `profile` in `src/navigation/AesGuardianTabNavigator.tsx`):

| Home Element (`testID`) | Displayed Purpose | Actual Handler & Destination | Available in Bottom Tab? | Unique Contextual Value | Classification |
|---|---|---|---|---|---|
| `nurse-home-follow-up-reminder` *(conditional)* | Proactive due/overdue care reminder | `openReminder` -> `resolveFollowUpReminderNavigation` -> `'nurseIncidentDetail'` or `'personalCare'` | Only passively inside `care` tab | High contextual urgency when `dueReminders.length > 0` | **RETAIN** (with RTL layout fix) |
| `nurse-home-urgent-cta` | Immediate AES exposure urgent guidance | `rootNavigation?.navigate('urgentFirstAid')` -> `UrgentFirstAidScreen` | Inside `'report'` tab (`NurseReportScreen`, 2 taps) | Critical 1-tap emergency top action with 0 form prerequisite | **RETAIN** (Sole Primary CTA) |
| `nurse-home-new-report` | Open 5-step AES declaration form | `rootNavigation?.navigate('newDeclaration')` -> `DeclarationFormScreen` | **No** (`report` tab opens `NurseReportScreen` -> `incidentCapture`) | Unique 1-tap direct launch into structured declaration | **RETAIN** (Secondary tier tile) |
| `nurse-home-my-incidents` | Browse recorded incidents & drafts | `rootNavigation?.navigate('nurseIncidentList')` -> `NurseCareHubScreen` | **No** (`care` tab renders `PersonalCareScreen`) | Unique 1-tap direct route to incident history & detail views | **RETAIN** (Secondary tier tile) |
| `nurse-home-education` | Open Education tab | `tabNavigation.navigate('education')` -> `NurseEducationHomeScreen` (2 taps to reach `'academy'`) | **Exact duplicate** of Tab 2 (`navigation.tab.education`, `'book'`) | Reached only intermediate hub instead of Academy | **CONSOLIDATE** into `nurse-home-academy` |
| `nurse-home-my-favorites` | Open session Favorites + 4-line memory-wipe notice | `rootNavigation?.navigate('academyFavorites')` -> `AcademyFavoritesScreen` | Hosted inside `academy` landing (`AcademyLandingWithFavoritesScreen`) & Help | Added tall technical session-reset block onto Home fold | **CONSOLIDATE / REPOSITION** (Keep inside Academy landing & Help) |
| `nurse-home-report` | Open Report tab | `tabNavigation.navigate('report')` -> `NurseReportScreen` | **Exact duplicate** of Tab 3 (`navigation.tab.report`, `'document-add'`) | Zero unique value above Urgent CTA + New Report | **REMOVE** |
| `nurse-home-care` | Open Personal Care tab | `tabNavigation.navigate('care')` -> `PersonalCareTabScreen` (`PersonalCareScreen`) | **Exact duplicate** of Tab 4 (`navigation.tab.care`, `'activity'`) | Proactive due items already surface at top; `care` tab always visible | **REMOVE** |
| `nurse-home-prototype-disclaimer` *(non-interactive)* | Non-diagnostic medical-approval notice | N/A | N/A | Preserves non-prescriptive safety boundary concisely | **RETAIN** |

---

## 5. Retained, Consolidated, Removed, and Repositioned Elements

- **Retained:**
  - `nurse-home-follow-up-reminder` (conditional proactive follow-up banner)
  - `nurse-home-urgent-cta` (`urgentFirstAid` hero CTA)
  - `nurse-home-new-report` (`newDeclaration` shortcut tile)
  - `nurse-home-my-incidents` (`nurseIncidentList` shortcut tile)
  - `nurse-home-prototype-disclaimer` (`nurse.home.disclaimer` clinical boundary notice)
- **Consolidated:**
  - `nurse-home-education` + `nurse-home-my-favorites` consolidated into **`nurse-home-academy`** (`rootNavigation?.navigate('academy')`) under the section header **`nurse.home.academySection`** (`"Académie indépendante"` / `"Independent Academy"` / `"الأكاديمية المستقلة"`), rendered via `ActionCard` with `icon="book-open"`.
- **Removed:**
  - `nurse-home-report` (redundant `'report'` tab switch)
  - `nurse-home-care` (redundant `'care'` tab switch)
- **Repositioned (Already Hosted in Destination):**
  - Academy Favorites entry remains immediately reachable inside the consolidated Academy landing screen (`AcademyLandingWithFavoritesScreen` -> `academy-home-favorites-shortcut`) and `HelpGlossaryScreen`.

---

## 6. Rationale for Every Removal or Consolidation

1. **`nurse-home-report` removed:** Label (`navigation.tab.report`), icon (`document-add`), and action (`tabNavigation.navigate('report')`) duplicated the permanently visible center tab of `LiquidGlassNavigation` while sitting directly beneath `nurse-home-urgent-cta` and `nurse-home-new-report`.
2. **`nurse-home-care` removed:** Label (`navigation.tab.care`), icon (`activity`), and action (`tabNavigation.navigate('care')`) duplicated bottom tab 4 verbatim. Follow-up discovery remains immediate through the bottom `Ma prise en charge` tab, proactive top `nurse-home-follow-up-reminder` banners when due, and 1-tap `nurse-home-my-incidents` access.
3. **`nurse-home-education` + `nurse-home-my-favorites` consolidated into `nurse-home-academy`:**
   - `nurse-home-education` duplicated Tab 2 (`Éducation`) and forced an extra tap through `NurseEducationHomeScreen` before reaching the Academy.
   - `nurse-home-my-favorites` placed a 4-line technical explanation of in-memory session clearing (`academy.favorites.sessionNotice`) on the clinical Home screen even though `AcademyLandingWithFavoritesScreen` already surfaces `"Mes favoris"` natively (`AcademyFavoritesEntryScreens.tsx:48-50`).
   - Replacing both with one direct **`nurse-home-academy`** card removes vertical bloat, reduces Home-to-Academy navigation from **2 taps to 1 tap**, uses the domain-appropriate `'book-open'` icon rather than `'sparkles'`, and reinforces Academy as a standalone educational pillar (Decision C / Section 5D).
4. **Tier 1 vs Tier 2 visual differentiation (`nurse-home-urgent-cta` vs `nurse-home-new-report`):** Ground Zero screenshot `05_NurseHome_fr_light_top.png` showed two stacked solid-green boxes (`Exposition au sang ?` above `Nouveau rapport`) competing for primary focus. Restyling `nurse-home-new-report` as a themed surface card with a green accent border (`palette.accentGreen`) and green `'document-add'` icon establishes a clear visual pyramid where Emergency First Aid is unmistakably `#1 Primary`.

---

## 7. Final Nurse Home Information Hierarchy

Top-to-bottom structure in `NurseHomeScreen`:
1. **Header (`pageTitle` + `pageSubtitle`):** `"Accueil SANAD"` + concise subtitle.
2. **Proactive Care Banner *(when due)* (`nurse-home-follow-up-reminder`):** Full RTL-mirrored card with `activity` icon, title/category stack (`actionCopy`), and chevron.
3. **Tier 1 — Urgent Exposure Hero (`nurse-home-urgent-cta`):** Sole solid green (`palette.primaryAction`) full-width Hero card -> `urgentFirstAid`.
4. **Tier 2 — Secondary Incident Workflows (`homeShortcutRow`):** Equal-height side-by-side surface tiles:
   - `nurse-home-new-report` (`accentGreen` border + `'document-add'` icon -> `newDeclaration`)
   - `nurse-home-my-incidents` (`borderSubdued` + `'clipboard-list'` icon -> `nurseIncidentList`)
5. **Tier 3 — Independent Educational Pillar:** Section title `nurse.home.academySection` (`"Académie indépendante"`) + standalone `nurse-home-academy` `ActionCard` (`'book-open'` icon -> `academy`).
6. **Tier 4 — Clinical Safety Notice (`nurse-home-prototype-disclaimer`):** Concise medical-validation & non-prescriptive boundary statement.
7. **Persistent Bottom Bar:** Unchanged **Liquid Glass** 5-tab navigation (`Accueil`, `Éducation`, `Signaler un AES`, `Ma prise en charge`, `Profil`).

---

## 8. Files Changed and Reasons

| File | Reason for Change |
|---|---|
| `src/features/aes-guardian/screens/NurseJourneyScreens.tsx` | Simplified `NurseHomeScreen` hierarchy; removed `nurse-home-report` & `nurse-home-care`; consolidated `nurse-home-education` & `nurse-home-my-favorites` into direct `nurse-home-academy` (`icon="book-open"`); differentiated `nurse-home-urgent-cta` (sole green hero) from `nurse-home-new-report` (surface + `accentGreen` border); added `homeShortcutHeader` row (`getLayoutRowDirection`); fixed `nurse-home-follow-up-reminder` flex row + `actionCopy` stack; added `writingDirection: direction` across Nurse Home text nodes. |
| `src/localization/index.ts` | Added `nurse.home.academySection` key to `TranslationKey` and FR (`'Académie indépendante'`), EN (`'Independent Academy'`), and AR (`'الأكاديمية المستقلة'`). Existing keys (`nurse.home.quickAccess`, `academy.favorites.homeShortcut`, etc.) remain intact for existing callers/dictionaries. |
| `src/features/aes-guardian/__tests__/workspace-screen.test.tsx` | Updated tests for removed duplicate Home rows, verified independent direct `nurse-home-academy` -> `'academy'` navigation with `'book-open'` icon (and no `'sparkles'`), verified primary-vs-secondary card visual hierarchy, verified proactive due-reminder RTL banner navigation (`due_today`), verified FR/EN/AR copy, and verified Arabic RTL alignment, zero positive `letterSpacing`, and N1 `allowFontScaling` compatibility. |
| `src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx` | Added `'nurse.home.academySection'` to the tri-lingual (`fr`, `en`, `ar`) completeness verification array. |
| `docs/SANAD_N3_NURSE_HOME_SIMPLIFICATION_IMPLEMENTATION_REPORT.md` | Created this single consolidated N3 report. |

---

## 9. French and Arabic Localization Verification

- **French (`fr`):** Verified `'Accueil SANAD'`, `'Exposition au sang ? Informations d’urgence'`, `'Nouveau rapport'`, `'Mes incidents'`, `'Académie indépendante'`, `'Ouvrir l’Académie'`, `'Les contenus cliniques sont soumis à validation médicale...'`.
- **English (`en`):** Verified all retained shortcuts + `'Independent Academy'` / `'Open Academy'`.
- **Arabic (`ar`):** Verified `'الرئيسية - SANAD'`, `'الأكاديمية المستقلة'`, `'فتح الأكاديمية'`, `'بلاغ جديد'`, `'حوادثي'`, with explicit RTL layout assertions in `workspace-screen.test.tsx`:
  - `flexDirection: 'row-reverse'` on `nurse-home-urgent-cta` and `nurse-home-academy` (and RTL `homeShortcutRow` + `homeShortcutHeader` row direction).
  - `textAlign: 'right'`, `writingDirection: 'rtl'`, and `letterSpacing ?? 0 === 0` (no forced uppercase or positive Latin tracking).
- Completeness test in `help-glossary-profile.test.tsx` verifies non-empty translations for `nurse.home.academySection` across `fr`, `en`, and `ar`.

---

## 10. N1 and N2 Compatibility Verification

- **N1 Compatibility:** Verified every rendered `<Text>` inside `NurseHomeScreen` in Arabic mode preserves `allowFontScaling !== false`, uses flexible card/tile min-heights rather than clipping fixed heights, avoids `textTransform: 'uppercase'`, and sets zero positive Arabic letter spacing.
- **N2 Compatibility:** Verified zero edits to `DeclarationFormScreen`, `DeclarationDetailsScreen`, `CorrectionResponseScreen`, `NurseIncidentCaptureScreen`, or SQLite persistence logic; `nurse-home-new-report` (`newDeclaration`) and `nurse-home-my-incidents` (`nurseIncidentList`) continue directly into N2-protected workflows.

---

## 11. Navigation and Interaction Tests

Executed after the final edit (**Source/Mock-tested**):
```text
npx jest src/features/aes-guardian/__tests__/workspace-screen.test.tsx src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx src/navigation/__tests__/AesGuardianTabNavigator.test.tsx src/navigation/__tests__/LiquidGlassNavigation.test.tsx src/navigation/__tests__/academy-navigation-foundation.test.ts src/navigation/__tests__/AppNavigator.academy-security.test.tsx src/features/aes-guardian/__tests__/nurse-phase2.test.tsx --runInBand --no-coverage

Test Suites: 7 passed, 7 total
Tests:       135 passed, 135 total
Snapshots:   0 total
Time:        28.769 s
Exit code:   0
```

---

## 12. Full Jest, TypeScript, Lint, and Diff-Check Results

All executed **after the final source/test edit**:
- **Full Jest (`npx jest --runInBand`):** **105 passed, 105 total** test suites; **1,925 passed, 1,925 total** tests; `0` failures; `0` snapshots (`Time: 198.766 s`, exit code `0`).
- **TypeScript (`npm run typecheck` / `tsc --noEmit`):** Exit code `0` (`0` errors).
- **ESLint (`npm run lint` / `eslint .`):** Exit code `0` (`0` errors, `379` pre-existing warnings; zero new warnings).
- **Diff hygiene (`git diff --check`):** Exit code `0`.

---

## 13. Regressions and Resolutions

During N3 test authoring and verification, three focused test issues were identified and resolved cleanly:
1. **Removed-shortcut test assertions (`workspace-screen.test.tsx`):** Existing tests expected legacy `nurse-home-education`, `nurse-home-report`, `nurse-home-care`, and `nurse-home-my-favorites` shortcuts; replaced with explicit assertions confirming their absence alongside direct `nurse-home-academy` -> `'academy'` verification.
2. **Decorative icon testID query (`workspace-screen.test.tsx`):** `AppIcon` sets `accessible={false}` and `importantForAccessibility="no-hide-descendants"` for `decorative` icons; updated query to `{ includeHiddenElements: true }` to assert `app-icon-book-open` present and `app-icon-sparkles` absent cleanly.
3. **Reminder category TypeScript union (`workspace-screen.test.tsx`):** Initial test fixture used `'due'` instead of schema union `'due_today'`, caught immediately by `npm run typecheck`; corrected to `'due_today'` (`care.reminder.due_today`) and re-verified across TypeScript, lint, focused Jest, and full Jest.

---

## 14. Repository Preservation Verification

- **Branch:** `migration/aes-guardian`
- **HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35` (unchanged)
- **Worktree progression (`git status --porcelain`):**
  - Pre-N3 baseline: `369` total (`146` tracked, `223` untracked, `0` staged).
  - Final post-N3 state: `370` total (`146` tracked, `224` untracked, `0` staged — only this untracked report added; all N3-edited files were pre-existing tracked modifications preserved intact).
- Zero Git `add`, `commit`, `push`, `fetch`, `pull`, `reset`, `clean`, `stash`, `checkout`, or branch switch operations performed.
- Zero `package.json`, lockfile, dependency, Android manifest, Gradle, database schema, or migration modifications.

---

## 15. Remaining Limitations and Blockers

- Visual layout spacing, card proportions, Light/Dark contrast, single-viewport above-the-fold fit, and Arabic RTL alignment on real Android density buckets remain **Source/Mock-tested only** until N6 Android build & capture are authorized.
- Unvirtualized growing collections (`NurseCareHubScreen`, Academy Favorites/Glossary/Search) remain out of N3 scope and queued for **N4**.
- `NurseEducationHomeScreen`'s internal `'sparkles'` icon on `nurse-education-academy` (`NurseJourneyScreens.tsx:381`) was left untouched per N3 scope boundaries (`Keep the implementation limited to N3`).

---

## 16. Android Acceptance Checks Still Required

Scheduled for the separately authorized **N6 Android Acceptance** pass:
1. Confirm simplified `NurseHomeScreen` fits cleanly without redundant quick-access clutter on Light & Dark modes, French & Arabic RTL, and Default + scaled OS font settings.
2. Confirm `nurse-home-urgent-cta` reads cleanly as the unmistakable green primary hero above balanced secondary tiles (`nurse-home-new-report`, `nurse-home-my-incidents`) and `nurse-home-academy` above the Liquid Glass dock without overlap.
3. Confirm in Arabic RTL (`ar`) that shortcut card icons (`homeShortcutHeader`) mirror cleanly to the right alongside right-aligned Arabic titles (`بلاغ جديد`, `حوادثي`, `فتح الأكاديمية`).
4. Confirm tapping every Home action (`urgentFirstAid`, `newDeclaration`, `nurseIncidentList`, `academy`, proactive reminder) and every Liquid Glass bottom tab (`home`, `education`, `report`, `care`, `profile`) works cleanly on device.
5. Refresh Ground Zero Nurse Home screenshots (`05`/`06` French + properly routed Arabic `NurseHome` captures replacing mislabeled `24`/`25`) and manifest.

---

## 17. Confirmation That Liquid Glass Navigation Was Retained

**Explicit Confirmation:** **`LiquidGlassNavigation` was retained completely unchanged.** `src/navigation/LiquidGlassNavigation.tsx` and `src/navigation/AesGuardianTabNavigator.tsx` were not modified; all 5 destinations (`home`, `education`, `report`, `care`, `profile`), capsule design, spring animations, haptics, and N1 scaling caps remain intact.

---

## 18. Confirmation That N4 and P-Step Work Were Not Started

**Explicit Confirmation:**
- **N4 (List Virtualization & Collection Performance) was NOT started.** No `ScrollView`-to-`FlatList` migrations or list-performance edits were performed.
- **No P-step implementation** (clinical protocol updates, schema/migrations, or pending P-item code changes) was started.

---

## Recommended Next Step

**N4 — List Virtualization & Collection Performance**

Inspect the static unvirtualized `ScrollView` + `.map()` collections identified in the diagnosis (prioritizing genuinely growing lists such as `NurseCareHubScreen` and Academy index/search/favorites lists), evaluate real usability/memory benefit before converting short fixed lists, and preserve existing list behavior, pagination/filtering, and navigation contracts. Do not start N4 automatically.
