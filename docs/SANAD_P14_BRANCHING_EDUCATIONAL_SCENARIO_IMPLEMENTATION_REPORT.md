# SANAD P14 — Branching Educational Scenario Implementation Report

## 1. Disposition

P14 implementation is complete as a **draft/under-clinical-review supplementary Academy scenario**.

The scenario is not published. It does not diagnose risk, select PEP, recommend drugs, choose test schedules or establish a Tunisian institutional protocol.

P14 was authorized after P24 completion and P24's final report was reviewed.

## 2. Research and predecessor review

Consulted:

- Master synthesis, approved scope, roadmap and decision register.
- Research programmes and master/evidence/clinical-validation registers.
- Academy A1-A40 and A40 package.
- Programmes II/III/IV.
- P16-A through P16-E, P24 and P25 reports.
- P03/P04/P05/P08/P09/P18/P19/P21/P22/P23/P28 reports.
- Existing scenario graph model, renderer, validator, progress callbacks and P24 incident/reminder architecture.

Programme I remains absent and was not reconstructed.

The P14 implementation uses the existing `scenario_branch` contract and no clinical content policy was expanded.

## 3. Live repository baseline

Live branch: `migration/aes-guardian`.

Live HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`.

The existing dirty and untracked worktree was preserved, including P24, P25, P16, Android/Gradle and unrelated files.

No staging, commit, push, fetch, pull, reset, clean, stash, checkout, branch switch, dependency installation, native regeneration, APK build or APK installation was performed.

## 4. Scenario model and graph

Activity ID: `activity-p14-workplace-exposure-scenario`

Lesson ID: `lesson-p14-reporting-and-prevention-scenario`

Objective ID: `objective-p14-branching-exposure-response`

Status:

- Activity: `under_clinical_review`
- Lesson: `under_clinical_review`
- Scenario objective: `under_clinical_review`
- All branch feedback and nodes are draft/under-review content.

The graph has:

- 7 nodes.
- 1 initial node.
- 4 terminal nodes.
- 6 meaningful choices.
- 3 branching/feedback decision points.
- No cycles.
- No unreachable nodes.
- Valid destination IDs.

Branch paths include:

1. Prompt report and professional guidance.
2. Prompt report followed by authorized process choice.
3. Delayed report followed by corrective reporting.
4. Delayed report followed by unsafe inaction.
5. Professional guidance versus self-selected treatment.

Terminal outcomes distinguish responsible reporting, correction, clinical-boundary guidance and missed guidance.

## 5. Educational content and sources

The scenario is fictional and limited to:

- Recognizing a workplace exposure situation.
- Stopping unsafe activity and reporting promptly.
- Seeking occupational-health or referring-professional guidance.
- Avoiding self-selection of treatment or follow-up.

The scenario does not:

- Diagnose an exposure.
- Calculate risk.
- Recommend PEP.
- Name a medication or dose.
- Establish testing or follow-up dates.
- Represent a Tunisian institutional protocol.

Primary traceability:

- `source-guide-national-aes-2025`
- Guide National AES 2025, p. 13.

The scenario remains under clinical and bilingual review.

## 6. Architecture and implementation

P14 reuses:

- `ScenarioBranchActivity`.
- `ScenarioBranchActivityRenderer`.
- Existing scenario graph validation.
- `ActivityShell`.
- `FeedbackDetails`.
- Existing retry behavior.
- Existing localized text model.
- Existing publication validation and P18 progress callbacks.

No P14-specific parallel progress store or engine was introduced.

The existing scenario renderer already:

- Prevents advancing while selection confirmation is in progress.
- Stops on terminal nodes.
- Offers branch review.
- Supports restart when retry is authorized.
- Fails closed for missing destinations.

P14 adds no scores, XP, leaderboards or competence claims.

## 7. FR/EN/AR and RTL

P14 title, prompt, node text, choices, feedback, terminal debriefs and clinical boundaries are represented in French, English and Arabic.

Arabic uses existing RTL text layout. No clinical artwork is introduced or mirrored.

The scenario is not published and no qualified FR/AR translation approval is claimed.

## 8. Visual evidence and limitations

P14 preview artifacts were created through the repository’s browser adapter:

- `docs/SANAD_P14_BRANCHING_SCENARIO_CONTACT_SHEET.png`
- `docs/SANAD_P14_RENDERED_SCENARIO/opening-fr393.png`

The P14 temporary exporter was removed after use.

Browser-raster component output was used only as a preview. The existing HTML/SVG adapter could not fully materialize the nested React Native scenario choice tree; its first render showed raw view metadata instead of the final branch controls.

Therefore:

- The P14 browser image is not accepted as a visual-quality verdict.
- It cannot establish native layout, touch behavior or choice control legibility.
- Individual branch and terminal screens require native/component-browser verification that is not available from source tests alone.

No native screenshot or device acceptance is claimed.

## 9. Publication and learning integrity

P14 remains under clinical review and excluded by published-only loading.

The P14 scenario does not:

- Alter lesson status merely by opening.
- Mutate P18 lesson completion until existing terminal-submission semantics apply.
- Add P22 Favorites.
- Add P28 practice eligibility.
- Expose itself in published practice pools.

P14 is supplementary and not in a core published module slot.

## 10. Tests and validation

P14-specific and neighboring catalogue checks passed:

- 3 suites / 131 P14 catalogue, graph and screen tests.

Full Jest:

- 103 suites / 1,867 tests passed.

TypeScript:

- `tsc --noEmit` passed.

ESLint:

- 0 errors / 375 warnings.

`git diff --check`:

- Passed.

Graph coverage includes:

- valid P14 graph;
- terminal node presence;
- resolved choice destinations;
- no cycles;
- no unreachable nodes;
- localized node/choice/terminal content;
- under-review publication state.

## 11. Repository preservation

P24 and P25 work was preserved.

P16 predecessor reports, P16 assets and P25 implementation remain unchanged.

Existing dirty app, docs, Android/Gradle and generated files were preserved.

No P14 visualization/export test remains in source. No dependency, Android build or native regeneration was performed.

## 12. Remaining limitations

- Qualified clinical and bilingual review remain required.
- Browser-rendered P14 controls are not native-device acceptance.
- Physical touch, scroll, long-choice wrapping and terminal-card behavior remain pending.
- The scenario graph needs independent content/editorial review before publication.

No P14 clinical decision was invented.

## 13. Recommended next step

P14 is source-level complete as a draft branching scenario.

Before publication, complete clinical/editorial review and native-device visual verification.

Do not start P17 or another feature batch until P14 approval and P17 authorization are explicitly decided.
