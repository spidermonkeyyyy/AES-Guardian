# SANAD P09 — Help and Lightweight Onboarding Implementation Report

## Disposition

**P09 permanent Help: implemented. Optional onboarding: intentionally not added.**

The existing `helpGlossary` route already provides a permanent Help entry point and is available without changing the app entrance. The Help content is now task-oriented, localized, role-aware, offline, and linked from the existing Profile screen. The frozen `aesSplash` entrance remains unchanged; adding onboarding there would alter the protected first-launch experience and is not necessary for permanent Help.

## Research and product direction consulted

Product decisions were reconciled with the live implementation before changes. Consulted materials:

- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch1.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch2.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_3_Gamification_Serious_Games.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch4_NSI_Epidemiology_Tunisia.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_4_React_Native_Architecture_Offline_Implementation.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_5_Final_Integrated_Specification.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_2_PFE_Questionnaire_and_Evaluation_Methodology.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md`
- `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_6_Integrated_Technical_and_Product_Audit.md`
- `docs/research/SANAD_Programme_IV_Master_Research_Report.md`
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
- `docs/SANAD_P02_OPTIONAL_BIOMETRIC_AUTHENTICATION_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P03_COMPLETE_THEME_SYSTEM_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P04_PRACTICAL_ACCESSIBILITY_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P05_KEYBOARD_AND_INPUT_RELIABILITY_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P05_KEYBOARD_CONTROLLER_APP_WIDE_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P07_GLOSSARY_FOUNDATION_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P08_LOTTIE_UI_FEEDBACK_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P11_P27_INCIDENT_TIMELINE_AND_FOLLOW_UP_SUMMARY_REPORT.md`
- `docs/SANAD_P12_CLINICIAN_DASHBOARD_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P18_ACADEMY_PROGRESS_TRACKER_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P19_ACADEMY_SEARCH_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P20_HOME_SHORTCUTS_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P21_APPLICATION_WIDE_LANGUAGE_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P23_VISUAL_GLOSSARY_IMPLEMENTATION_REPORT.md`
- `docs/SANAD_P28_PRESSURE_FREE_PRACTICE_MODE_IMPLEMENTATION_REPORT.md`

Programme I remains absent and was not reconstructed. Research direction governs product scope; live routes and role guards govern implementation behavior.

## Repository baseline and preservation

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch: `migration/aes-guardian`
- HEAD before and after implementation: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- The pre-implementation worktree already contained extensive tracked modifications and untracked files, including Android/Gradle paths, source, tests, research materials, reports, and generated artifacts. Those changes were preserved.
- No stage, commit, push, fetch, pull, reset, clean, stash, checkout, branch switch, APK build/install, or Android/Gradle regeneration was performed.

## Existing implementation and decisions

- `HelpGlossaryScreen` was already mounted at the public `helpGlossary` route. Its Help copy was outdated, described legacy administrative flows, and used prototype/demo disclaimers. In nurse mode it hid the Help sections behind a content-review notice.
- Profile already had localized Help-link text but no navigation control.
- Existing route access controls distinguish public Academy destinations from nurse incident/report/care destinations and clinician care-queue destinations. These access rules were not changed.
- No Favorites feature was present. Help now states this rather than promising it.
- The Academy glossary/search/practice links lead to existing routes; P07/P23 glossary publication status was not changed.
- No onboarding screen was added. The existing splash remains the initial route, and the permanent Help experience does not block or delay first launch.

## Implementation

Help now explains, concisely:

1. SANAD and its three areas: AES reporting, care/follow-up, and the independent Academy.
2. How to reach the existing report form and the need to follow institutional reporting procedures.
3. How to revisit available incidents and their displayed status.
4. How linked, clinician-defined plans and milestones are displayed, distinguishing nurse-entered information from clinical decisions.
5. Academy content and independent practice.
6. Academy search and glossary, with Favorites explicitly marked unavailable.
7. Profile language and appearance settings.
8. Offline operation, local-device storage limitations, and institutional/medical boundaries.

The nurse content-review notice remains visible alongside Help instead of replacing it. Contextual destinations are role-gated: nurses see report, incident, and personal-care links; clinicians see the clinician care queue; guests see public Academy destinations only. No route registration or permission policy was altered.

The existing Profile screen now links to Help. Existing `ThemeContext`, theme palette, centralized FR/EN/AR localization, layout-direction helpers, and shared UI components are used. Help text and directional controls respect Arabic RTL. The Profile link and Help quick links meet the existing 48dp minimum touch target. No dependencies, network requests, telemetry, database changes, user profiles, or persistent Help state were added.

The disclaimer and guidance do not provide first-aid steps, antiseptic instructions, PEP decisions, clinical timelines, serology interpretation, or treatment recommendations. They state that SANAD does not replace institutional procedures, statutory reporting, medical assessment, or clinician decisions.

## Files changed for P09

- `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx`
- `src/features/aes-guardian/screens/AesGuardianProfileScreen.tsx`
- `src/localization/index.ts`
- `src/features/aes-guardian/__tests__/help-glossary-profile.test.tsx`
- `docs/SANAD_P09_HELP_AND_LIGHTWEIGHT_ONBOARDING_IMPLEMENTATION_REPORT.md` (this report)

No navigation configuration, splash/entrance, declaration, incident, care-plan, Academy workflow, Android, or Gradle file was changed for P09.

## Verification

| Check | Baseline | Final |
|---|---:|---:|
| Focused Help/Profile Jest tests | Not separately recorded | 1 suite, 16 tests passed |
| Full Jest suite | 99 suites, 1,807 tests passed | 99 suites, 1,812 tests passed |
| TypeScript | Passed | Passed |
| ESLint | 0 errors, 375 warnings | 0 errors, 375 warnings |
| `git diff --check` | Passed | Passed |

Final `git diff --check` emitted only existing LF-to-CRLF working-copy warnings for unrelated files. No APK was built or installed, and no native/device acceptance is claimed.

## Remaining limitations

- Favorites are not implemented and are identified as unavailable.
- Local application records are not a server backup; Help does not promise remote sync, recovery, or institutional reporting.
- Native/device verification was not part of this UI/content change and was not performed.
- Optional onboarding remains deferred to protect the frozen entrance; permanent Help is the delivered P09 experience.
