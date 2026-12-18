# SANAD P16-C5 — PPE Action-Clarity Remediation Report

## Disposition

**C5 visual remediation completed.** Scenes 2, 5, 6, 7, 8 and 9 were corrected and inspected through actual Academy-renderer component output at 360/393 logical-pixel phone widths, in French light/dark and Arabic RTL. The remediated relationships are distinguishable at phone size:

- Scene 2 separates free rear tie ends from fully placed rear bands.
- Scene 5 places the grasping hand on the opposite glove palm and preserves the later bare-hand/removed-glove state.
- Scene 6 shows bare fingers beneath the remaining cuff and a larger two-glove final bundle.
- Scene 7 places a hand at the rear side-arm area without covering the front lens.
- Scene 8 includes visible hands on the inside surfaces, separation from the torso, and a compact inward-turned form.
- Scene 9 uses separate lower-tie and upper-tie hand positions.

This is rendered visual verification, not clinical approval, native-device verification, translation certification or publication authorization. The candidate remains `under_clinical_review`, all PPE scenes remain `pending`, and P16-D remains blocked.

## Preparation and source review

Preparation confirmed branch `migration/aes-guardian` and HEAD `6613859de9978f0de6ad048cfd758fcd26a70a35`. The existing dirty worktree, including Android/Gradle and unrelated source changes, was preserved. The C5 baseline focused run was 3 suites / 84 tests before C5 export and 84 tests again after C5 source/test-landmark changes.

The live implementation was reviewed together with P16-A, P16-B, P16-C, P16-C2, P16-C3 and P16-C4, the master synthesis and approved scope, evidence/validation/governance registers, Academy A1-A40 and Programmes II/III/IV material. Programme I remained absent and was not reconstructed.

The source authority remained the CDC poster **Sequence for Putting On and Removing Personal Protective Equipment (PPE), CS250672-E**, including the selected donning sequence and removal Example 1. The poster supports palm grasp and first-glove peel, bare fingers under the remaining cuff, rear side-arm or ear-piece removal of eye protection, inward gown turning and bundling with inside-only contact, lower-then-upper mask tie removal, and hand hygiene after PPE removal. The poster does not establish exact C5 hand curvature, pixel geometry or every static contact detail. The 2025 Tunisian guide was used only as contextual evidence and was not represented as policy for this CDC sequence.

## Live implementation findings

C4 introduced the principal artwork states, but C4 rendered inspection found:

- Scene 2 bands were difficult to distinguish.
- Scene 5 grasp/palm and peeled states needed stronger geometry.
- Scene 6 fingers and the final glove bundle were too small or visually disconnected.
- Scene 7’s grasp crossed too much of the face/lens area.
- Scene 8 had no visible hands or clear inside-only contact.
- Scene 9 hands did not clearly meet the lower and upper ties.

The C5 changes were limited to the SVG scene artwork and localized content/test landmarks directly affected by the artwork.

## Scene-by-scene remediation

| Scene | C5 change | Before/after visual finding | C5 status |
|---|---|---|---|
| 2 — mask donning | Made the first profile show free band ends and the second show bands following the back of the head and neck. | C4 showed two visually similar profiles. C5 makes the not-yet-fastened/free-end state and placed-band state distinct without inventing a fastening gesture. | **Resolved visually** |
| 5 — first glove removal | Added palm creases to the target glove and retained distinct grasp and bare-hand/result states. | C4 palm grasp and result were recognizable but subtle. C5 makes the grasp on the opposite palm and later removed glove clearer; no peel trajectory is drawn. | **Resolved as ordered static states** |
| 6 — second glove removal | Kept the three high-contrast bare-finger lines beneath the cuff and enlarged/scaled the later glove bundle. | C4 showed bare fingers and a small, potentially disconnected bundle. C5 keeps the under-cuff relationship legible and makes the final bundle easier to recognize; no unsupported rotation motion is animated. | **Resolved as ordered static states** |
| 7 — eye protection removal | Replaced the oversized hand with a rear-side-arm grip positioned away from the lens. | C4 crossed the face/lens area and made rear grasp unclear. C5 makes the hand meet a side-arm location while the patterned front remains visually separate. | **Resolved visually** |
| 8 — gown removal | Added visible inside-contact hands in state 2 and holding hands around the compact bundle in state 3. | C4 had no hands and did not show separation or inside-only contact convincingly. C5 distinguishes released ties, garment separation/inside surface contact, and final bundle while leaving the turning motion unanimated. | **Resolved as source-bounded static sequence** |
| 9 — mask removal | Repositioned distinct hands at the lower tie and upper tie states. | C4 lower/upper progression was visible but exact hand-to-tie contact was weak. C5 shows separate lower and upper tie contact points and no front-mask hand contact. | **Resolved visually** |
| 3 — eye protection donning | No unsupported adjustment motion was introduced. Existing held/positioned static states remain unchanged. | The contact between hands and outer side-arm ends is visible, but exact adjustment movement is still not demonstrated. | **Documented limitation** |
| 10 — hand-hygiene endpoint | No change. | The scene remains a no-method endpoint and does not depict a hand-hygiene technique. | **Preserved** |

## Render method and visual evidence

The C5 export test rendered the complete candidate through `AcademyEducationalAnimationRenderer`, navigated the actual ten authored scenes, and serialized renderer trees using the registered Academy asset registry. A temporary exporter was removed after use.

The existing local browser-to-SVG adapter rasterized the exported React Native trees and SVG geometry in Chrome. Rendered variants were:

- French/light at 360 logical-pixel content width.
- French/light at 393 logical-pixel content width.
- French/dark at 393 logical-pixel content width.
- Arabic/RTL at 393 logical-pixel content width.

The contact sheet was rendered at 1700 × 11000 pixels:

- `docs/SANAD_P16_C5_PPE_RENDERED_VISUAL_CONTACT_SHEET.png`

Individual C5 captures for scenes 2, 5, 6, 7, 8 and 9 are under:

- `docs/SANAD_P16_C5_PPE_RENDERED_SCENES/scene-02-{fr360,fr393,dark393,ar393}.png`
- `docs/SANAD_P16_C5_PPE_RENDERED_SCENES/scene-05-{fr360,fr393,dark393,ar393}.png`
- `docs/SANAD_P16_C5_PPE_RENDERED_SCENES/scene-06-{fr360,fr393,dark393,ar393}.png`
- `docs/SANAD_P16_C5_PPE_RENDERED_SCENES/scene-07-{fr360,fr393,dark393,ar393}.png`
- `docs/SANAD_P16_C5_PPE_RENDERED_SCENES/scene-08-{fr360,fr393,dark393,ar393}.png`
- `docs/SANAD_P16_C5_PPE_RENDERED_SCENES/scene-09-{fr360,fr393,dark393,ar393}.png`

These are browser-raster previews, not React Native Web or native-device screenshots. They cannot establish animation timing, native font metrics, touch behavior or physical-device legibility.

## Rendered visual acceptance

Individual 393-pixel crops were inspected for target scenes in light and dark mode and in Arabic RTL.

- PPE items and hands are recognizable.
- Contact points and ordered states are distinguishable.
- Relevant surfaces and resulting glove/gown/mask states remain separate.
- Anatomy and proportions are plausible and unclipped.
- No front-lens mask or eye-protection contact is introduced.
- Dark mode retains green, skin-neutral, outline and surface distinction.
- Arabic RTL flows correctly; clinical artwork is not mirrored.
- Scene 8 remains a static three-state sequence, not an animated inward-turning movement.
- Scene 3 remains held/placed static states, not an adjustment movement.

## FR/EN/AR content

FR/EN/AR explanations and alternative text were updated for scenes 2, 7, 8 and 9 to match the final artwork. Scene 2 copy explicitly says no fastening gesture or knot is depicted. Scene 7 copy states that the hand reaches a rear side arm and that movement is not animated. Scene 8 copy distinguishes inside-only hand contact, separation and the compact state while not claiming animated turning. Scene 9 copy states lower-then-upper tie states and no front-mask contact.

No qualified translation or clinical-correctness claim was added. Arabic RTL was inspected independently of clinical-art direction.

## Test results and C3 comparison

| Check | C4 baseline | C5 result |
|---|---:|---:|
| Focused Academy animation/content/progress | 3 suites / 84 tests | 3 suites / 84 tests passed |
| Full Jest | 101 suites / 1,847 tests | 101 suites / 1,847 tests passed |
| TypeScript | Passed | Passed |
| ESLint | 0 errors / 375 warnings | 0 errors / 375 warnings |
| `git diff --check` | Passed with unrelated LF/CRLF notices | Passed with unrelated LF/CRLF notices |

The C5 focused command was:

```text
npx jest src/features/academy/__tests__/educational-animation.test.tsx src/features/academy/__tests__/academy-content.test.ts src/features/academy/__tests__/learner-progress.test.ts --runInBand --silent --json --outputFile=<session-json>
```

No test discovery or suite contents were manipulated to reconcile C3’s historical count. C3 previously recorded 3 suites / 140 tests at baseline and 3 suites / 84 tests at final, but the C3 report did not preserve exact baseline/final commands or discovery evidence. The 56-test difference remains unresolved and cannot be attributed to C4/C5 changes with current evidence. C4 and C5 used the same three explicit suites and comparable 84-test counts.

The final full Jest run was 101 suites / 1,847 tests. TypeScript `tsc --noEmit` passed. ESLint was run without quiet mode and remains 0 errors / 375 warnings. `git diff --check` passed; Git reported only existing line-ending conversion notices in unrelated files.

## Publication and lifecycle

The PPE animation and lesson remain `under_clinical_review` / `pending`. The candidate is excluded from published Academy loading. No publish, approve, reviewer, clinical evidence or external review action was introduced. P16-D was not started.

## Worktree preservation

Branch and HEAD remain `migration/aes-guardian` and `6613859de9978f0de6ad048cfd758fcd26a70a35`. Existing dirty app, docs and Android/Gradle files were preserved. No staging, commit, push, fetch, pull, reset, clean, stash, checkout, branch switching, dependency installation, native regeneration, APK build or APK installation was performed.

C5 changed the PPE SVG asset, the directly affected localized scene copy/test landmarks, and added the C5 report and render artifacts. The temporary C5 exporter test was deleted after rendering.

## Remaining ambiguities and recommendation

No C5 target scene remains visually unresolved: scenes 2, 5, 6, 7, 8 and 9 now communicate their source-bounded static relationships at 393 logical-pixel phone width.

Scene 3 remains a static pair of states and may require additional clinical evidence or authored side-arm adjustment geometry if an adjustment movement is desired. Scene 10 remains intentionally non-methodological.

The historical C3 test-count discrepancy also remains unresolved because exact C3 commands and discovery evidence were not retained. C5 does not normalize or suppress that historical discrepancy.

**Recommendation:** keep P16-C under clinical review and do not publish or begin P16-D. C5 visual remediation is complete, but independent clinical review, native-device verification and final approval remain required before any promotion.
