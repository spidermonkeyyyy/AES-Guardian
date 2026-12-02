# SANAD Guided UX Refinement — Batch 1: Home Page, Visual Density and Interaction Quality

## 1. Initial repository state

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- HEAD subject: `feat(aes-guardian): complete theme migration, RTL/multilingual localization, and durable CAPA workflow`
- HEAD date: `2026-11-26`
- Initial porcelain status: **607 entries**
  - 0 staged
  - 94 tracked unstaged
  - 512 untracked
  - 1 deleted tracked file
- The worktree was already substantially dirty, including generated Android/Gradle files and unrelated source changes. Those changes were preserved and were not reverted, staged, reset, cleaned or stashed.

## 2. Home-page screens and components inspected

The routed nurse home is `NurseHomeScreen` in `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`. It is selected as the `home` tab in `src/navigation/AesGuardianTabNavigator.tsx`.

Role-specific variants inspected:

- `NurseHomeScreen`: exposed-professional/nurse home with urgent first aid, education, reporting and personal care.
- `ClinicianModeHomeScreen`: role-switched occupational-health home with care-queue entry and exit control.
- `NurseReportScreen`: report tab; inspected for repeated home-style copy.
- `AesGuardianProfileScreen`: synthetic account disclosure, prototype/about information and role controls.
- `AesGuardianWorkspaceScreen` in `src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx`: an older, not routed central demonstration implementation. It retains its existing prototype disclaimer and role selector; the active tab navigator does not route to this file.

Reusable components and conventions reviewed:

- `AesScreenHeader`
- `AesCard`
- `AesButton`
- `AppCard`
- `AppButton`
- `AnimatedAppIcon`
- Theme palettes and tokens
- Existing Reanimated `useReducedMotion` support

No 55-image JPEG collection was found in the repository. The only ZIP found under the repository was `docs/research/research programmes 2, 3 and master synthesis.zip`, which is a research archive rather than the supplied UI reference collection. The implementation therefore applied the written UX principles and existing SANAD design tokens, not image-literal copying.

## 3. Demo wording identified and disposition

- The routed nurse home had no repeated role-switcher or synthetic-account banner. Its home subtitle was concise but framed as support after an exposure.
- `nurse.home.disclaimer` was displayed in the ordinary nurse home and repeated in the report tab. It was a clinical-content approval/safety caution rather than repeated synthetic-data marketing.
- The ordinary nurse home prototype disclaimer was removed because prototype transparency is already retained in a more appropriate location in `AesGuardianProfileScreen` and during entry/disclosure flows.
- The report-tab disclaimer was left unchanged because it provides a clinically relevant safety statement outside the ordinary home.
- The profile's `profile.demoAccountNotice` and `nurse.profile.prototype` copy remains unchanged and continues to disclose synthetic/demo boundaries in the profile context.
- The clinician home had a repeated explanation: the page subtitle and the care-queue card both repeated the restricted-demonstration description.
- The clinician card now has a distinct action-oriented queue description, while the page subtitle retains the role-context explanation.
- Role switching, reset controls, demo account capabilities and safety boundaries were not moved or weakened.
- No entrance, welcome, logo, language-selection, authentication or initial-flow copy was changed.

## 4. Copy changes by locale

Localized changes are in `src/localization/index.ts`; no hardcoded UI copy was introduced.

### Nurse home subtitle

- French: shortened to `Conseils immédiats, ressources éducatives et suivi personnel.`
- English: shortened to `Immediate guidance, learning resources, and personal follow-up.`
- Arabic: shortened to `إرشادات فورية ومصادر تعليمية ومتابعة شخصية.`

### Clinician care-queue card

- French: `Consulter les dossiers assignés et gérer les suivis autorisés.`
- English: `View assigned cases and manage authorized follow-up.`
- Arabic: `عرض الحالات المسندة وإدارة المتابعات المصرح بها.`

The existing nurse home disclaimer key remains available for relevant report/safety contexts and is no longer rendered by the ordinary nurse home.

## 5. Visual improvements

- Preserved the urgent clinical entry as the first and strongest action.
- Preserved the grouped three-card quick-access section.
- Removed the ordinary-home prototype/safety footer to reduce repetitive footer copy and information density.
- Reduced duplicate clinician-home content by separating page context from action-card purpose.
- Reused the existing surface, border, text, accent and banner palette conventions.
- Preserved existing card radii, spacing, touch targets and SANAD green visual identity.

## 6. Interaction and animation changes

- Added `activeOpacity={0.82}` press feedback to the existing nurse home action cards and urgent call-to-action.
- No entrance, stagger, layout, or transition animation was added.
- No new animation dependency was introduced.
- Existing Reanimated reduced-motion conventions remain in place elsewhere; this Batch 1 change does not introduce motion that requires a new reduced-motion branch.

## 7. Accessibility and RTL considerations

- Existing 76dp-or-larger action cards and 116dp urgent card remain intact.
- Existing accessibility roles and localized labels/hints remain unchanged.
- Added clinician queue copy is localized in FR/EN/AR.
- RTL row direction and text alignment for the home and clinician screens continue to use the existing localization direction helpers.
- The profile synthetic-data disclosure remains available outside the ordinary home.
- Physical-device TalkBack/VoiceOver, 200% text, and actual RTL device rendering were not performed in this batch.

## 8. Files changed

- `src/features/aes-guardian/screens/NurseJourneyScreens.tsx`
  - Removed the ordinary nurse-home prototype disclaimer.
  - Added subtle press feedback to action cards and the urgent CTA.
  - Added action-specific clinician queue copy instead of repeating the clinician-page description.
- `src/localization/index.ts`
  - Shortened the nurse home subtitle in FR/EN/AR.
  - Added `nurse.clinician.queueDescription` in FR/EN/AR and the translation-key union.
- `src/features/aes-guardian/__tests__/workspace-screen.test.tsx`
  - Updated localized home assertions.
  - Added verification that the ordinary home no longer renders the prototype footer.
  - Added clinician-home copy and exit-control coverage.
- `src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx`
  - Added the clinician queue description key to the localization-completeness list.
- `docs/SANAD_UX_REFINEMENT_BATCH_01_HOME_AND_VISUAL_DENSITY.md`
  - Added this report.

## 9. Tests and results

- Focused Jest:
  - `src/features/aes-guardian/__tests__/workspace-screen.test.tsx`
  - `src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx`
  - **2 suites passed, 14 tests passed**
- `npm run typecheck`: passed.
- `git diff --check`: passed.
- No full-suite rerun was performed for this focused batch.
- No APK, Android build or emulator/device check was performed.

## 10. Known limitations

- The 55-image UI reference collection was not present at or below the repository root; only the research ZIP was available.
- This batch refined the routed nurse/clinician home copy and interaction feedback. It did not redesign every dashboard or role variant.
- The obsolete central `AesGuardianWorkspaceScreen` implementation was inspected but not modified because it is not routed and appears outside the active home path.
- Clinical protocols, PEP/follow-up logic, incident handling, database behavior and role boundaries were unchanged.
- Device-level accessibility and reduced-motion behavior were not physically validated.

## 11. Final repository evidence

- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Working-tree counts after completing Batch 1: `611` entries, `0` staged, `94` tracked unstaged, `517` untracked, `1` deleted tracked file.
- Existing generated Android/Gradle, source, report and untracked changes were preserved.
- No branch switch, staging, commit, reset, clean, stash or fetch/pull/push occurred.

## 12. Entrance-preservation confirmation

The app entrance, welcome/splash experience, original SANAD logo placement, language selection, entry copy and demo-entry flow were not modified. The work is limited to the authenticated/routed home and role-specific home copy and press feedback.
