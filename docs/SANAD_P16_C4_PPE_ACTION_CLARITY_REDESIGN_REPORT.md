# SANAD P16-C4 — PPE Action-Clarity Redesign Report

## Disposition

**Partially verified; not visually accepted. P16-C remains under clinical review and P16-D remains blocked.** Actual Academy-renderer compositions for all ten PPE scenes were rasterized and inspected at phone widths, in light and dark themes and in Arabic RTL. The revised illustrations make the goggles side-arm contact in scene 3 and the glove-over-sleeve relationship in scene 4 more legible. The mask attachment states (2), glove-removal transitions (5–6), rear eye-protection grasp (7), gown removal (8), and mask-band contact (9) still have material visual ambiguity. Scene 10 is deliberately an endpoint, not a depiction of a hand-hygiene technique.

The static browser previews do not demonstrate temporal movement, clinical acceptance, translation quality, or native-device rendering. Do not publish this candidate or begin P16-D.

## Research and source review

Consulted the current SANAD master requirements/decision register, research synthesis, approved scope, implementation roadmap, source/evidence registers, clinical-validation and publication-governance registers, and repository-reality audit; the Academy learning-engine compendium, A40 review package and Programmes II, III and IV; P16-A, P16-B, P16-C, P16-C2 and P16-C3; and the relevant P03, P04, P07, P08, P18, P19, P21, P22, P23 and P28 implementation reports. Programme I remains absent and was not reconstructed.

The authoritative source was the CDC poster **“Sequence for Putting On and Removing Personal Protective Equipment (PPE),” identifier CS250672-E** ([official PDF](https://www.cdc.gov/healthcare-associated-infections/media/pdfs/ppe-sequence-p.pdf)). The poster was read directly, including page 1 donning steps 1–4 and page 2 removal Example 1, steps 1–5. It supports the selected order, mask ties/elastics at the head and neck, goggles/face-shield fit, gloves covering the gown wrist, palm grasp and peel for the first glove, bare fingers under the remaining cuff, rear removal of eye protection, gown removal touching only its inside and turning/bundling, lower-then-upper mask ties, and hand hygiene after all PPE is removed. It does not validate the exact hand poses or contact geometry added here. The selected sequence remains one CDC example, not Tunisian institutional policy. The 2025 Tunisian guide remains contextual evidence only. No alternate removal example, respirator removal, reprocessing, or disposal was introduced.

## Implementation and render method

The live ten-scene definition, SVG components, renderer, asset registry, FR/EN/AR descriptions and alternative text, tests, C3 artifacts and worktree were inspected before changes. A temporary test harness rendered the **complete ten-scene animation** through `AcademyEducationalAnimationRenderer` and the registered local assets, moving through the authored scenes in order. A local adapter serialized those React Native renderer trees and SVG geometry; the already-installed Chrome rasterized the resulting compositions. SVG text was included in the adapter. No dependency, renderer, native configuration, or APK was added or changed.

The contact sheet is `docs/SANAD_P16_C4_PPE_RENDERED_VISUAL_CONTACT_SHEET.png` (**1680 × 9088 raster pixels**). It contains all ten scenes in authored order and four variants per scene: French/light at 360 logical-pixel content width; French/light at 393; French/dark at 393; and Arabic/RTL at 393. Individual French/light scene captures are in `docs/SANAD_P16_C4_PPE_RENDERED_SCENES/scene-01.png` through `scene-10.png`; each is a 420 × 1200 browser crop containing a 360-logical-pixel phone card and framing. These are browser-raster dimensions, not device screenshot dimensions. The previews were opened and visually inspected individually as well as in the sheet.

This is a browser-based adapter preview, not a React Native Web runtime or device capture. It approximates some platform text/font metrics and styling and cannot verify native layout, physical-device legibility, animation timing, or performance. The four-column sheet preserves the same clinical-art orientation in the Arabic column; Arabic text flows RTL and the artwork is not mirrored. Dark-mode artwork remains distinguishable in the sheet, but clinical, editorial and accessibility review remains necessary.

## Scene-by-scene findings

| # / scene | C4 change and inspected result | Visual status and alternative-text alignment |
|---|---|---|
| 1 — gown donning | Checked front/rear coverage and rear ties at phone width; no unnecessary pose change. | **Static states legible; fastening is not demonstrated.** The localized alternative text describes front/back views and ties, and explicitly avoids claiming a fastening action or visible knee landmarks. |
| 2 — mask donning | Revised the visible mask/band states and checked nose/chin coverage and rear-facing bands. | **Unresolved.** Coverage is recognizable, but the two rear-attachment states remain too similar to establish attachment or a placement action. Copy and alt text correctly say that fastening is not shown. |
| 3 — eye-protection donning | Repositioned hands to visibly meet the outer ends of the side arms; retained the held-below-face and worn-over-eyes states. | **Improved, static fit only.** At phone width the contact is now visible in the second view; no adjustment movement is animated. FR/EN/AR copy and alt text describe that exact contact and limitation. |
| 4 — glove donning | Changed the gown sleeve to a light, seam-marked surface distinct from the glove; clarified the pinching hand and cuff crossing the sleeve edge. | **Improved and visually understandable as a static cuff-over-sleeve relationship.** The rendered hand meets the cuff edge. Copy and alt text describe the hand, cuff and sleeve rather than claiming a clinical review. |
| 5 — first glove removal | Clarified the gloved palm-grasp pose and the later bare-hand/removed-glove state. | **Partially clear; peel direction remains unresolved.** Palm grasp and result are recognizable, but the still states do not demonstrate the movement trajectory or conclusively establish inversion. Localized text distinguishes the grasp/result from the unanimated peel. |
| 6 — second glove removal | Retained and clarified the bare fingertips beneath the remaining cuff and the later bare-hand/two-glove state. | **Partially clear; final inversion/overlap remains unresolved.** The under-cuff relationship is visible; the final small glove bundle does not make the turning and overlap fully understandable. Alt text states this limitation. |
| 7 — eye-protection removal | Added a rear/side-arm grasp pose and a distinct patterned lens surface. | **Unresolved.** The hand is near the side arm and the protection is raised, but the exact rear grasp and absence of front-lens contact are not unmistakable. The revised FR/EN/AR text and alt text do not claim that they are verified. |
| 8 — gown removal | Expanded the artwork to ordered states for released rear ties, a separated garment with light inner surfaces, and a compact final garment. | **Unresolved.** Hands are not drawn. The illustration therefore does not show the grasp, inside-only contact, clearance from the body, or the inward-turning movement; the alternative text says so. |
| 9 — mask removal | Made lower-band, upper-band and mask-off states distinct and ordered. | **Partially clear; contact remains unresolved.** The lower-then-upper progression is visible, but hands sit near rather than clearly on each tie. Copy and alt text disclose that contact limitation. |
| 10 — hand-hygiene endpoint | Checked that the person is shown without the depicted PPE and that no method or equipment is implied. | **Endpoint only, intentionally not a technique.** The localized alternative text matches the visible no-method state. |

Across the renders, PPE components and the consistent illustration style are recognizable. No material clipping or overlap artifact was seen. The principal remaining issue is action/contact clarity, not object presence. Scene 2, scenes 5–9 and the static limits of scene 3 remain unsuitable for visual acceptance of the complete sequence. Text has not been used to treat unclear artwork as clear.

## Localized content and governance

FR/EN/AR explanation and alternative text were revised to match the changed artwork, especially scenes 3–9. They now distinguish visible static states from movements that are not drawn, identify unresolved hand/contact relationships, and avoid claiming that the artwork proves source compliance. Arabic RTL text was inspected without mirroring the clinical artwork. No claim of qualified translation, reviewer approval, or clinical correctness is made; bilingual and clinical reviews remain pending.

The candidate animation and lesson remain `under_clinical_review`; the scenes remain `pending`. Existing tests confirm the candidate remains excluded by published-only Academy loading and that review gates and strict publication validation remain intact. It is not approved for clinical use or learner-facing publication. No reviewer identity, approval date, or evidence was invented; no external reviewer or institution was contacted.

## C3 focused-test discrepancy

C3 recorded **3 suites / 140 tests** at its pre-edit baseline and **3 suites / 84 tests** at its final run, but its report does not record the exact commands or test-selection/discovery evidence for either count. Those historical commands cannot be reconstructed from the report, so the 56-test difference cannot be attributed confidently to changed selectors, discovery, or suite contents. It is not treated as harmless or silently reconciled.

For C4, the same three explicit suites were run before and after the C4 changes:

```text
npx jest src/features/academy/__tests__/educational-animation.test.tsx src/features/academy/__tests__/academy-content.test.ts src/features/academy/__tests__/learner-progress.test.ts --runInBand --silent --json --outputFile=<session-file>
```

The C4 baseline and final results were each **3 suites / 84 tests passed**, with **0 pending and 0 todo**. C4 did not edit or remove those regression tests; the temporary visual-export test was removed after rendering. This confirms comparable C4 selection and no C4 test loss, but does not explain the earlier C3 140-to-84 historical gap.

## Regression results and preservation

| Check | C4 baseline / prior recorded baseline | C4 final |
|---|---:|---:|
| Focused Academy animation/content/progress | 3 suites / 84 tests before C4 | 3 suites / 84 tests passed |
| Full Jest | C3 final recorded 101 suites / 1,847 tests | 101 suites / 1,847 tests passed |
| `npm run typecheck` | C3 recorded pass | Passed |
| `npm run lint` (warnings visible) | C3 used quiet lint; warning baseline unavailable | 0 errors, 375 repository-wide warnings |
| `git diff --check` | C3 recorded pass | Passed; Git reported existing LF-to-CRLF notices in unrelated files |

The full Jest run emitted React `act(...)` console warnings; it completed successfully. ESLint was not run quietly: the 375 warnings are reported rather than suppressed. The full worktree was already extensively dirty, including unrelated app, docs and Android/Gradle work. The starting branch and HEAD were `migration/aes-guardian` and `6613859de9978f0de6ad048cfd758fcd26a70a35`; those user changes were preserved. No staging, commit, push, fetch, pull, reset, clean, stash, checkout, branch switch, dependency installation, native regeneration, APK build, or APK install was performed. No P16-D work was started.

The focused renderer regression suite also exercises authored scene order, local asset resolution, start/pause/resume/replay/previous/next behavior, reduced-motion/manual navigation, cleanup and no automatic advancement. Academy content/progress coverage checks published-only exclusion and that viewing/navigation does not mutate learning progress, Favorites, or practice history. P16-B hand-hygiene scenes remain in the animation regression scope and were not changed.

## Recommendation

**Keep P16-C unpublished and under clinical review. Do not accept visual quality or start P16-D yet.** The corrected render provides useful evidence and resolves the side-arm placement and glove-cuff contrast issues, but scenes 2, 5–9 still contain action-critical ambiguity. Scene 3 also remains a pair of still states rather than a demonstrated adjustment. Further source-bounded pose work and rendered inspection are needed; if clarity requires an unsupported clinical detail, leave the scene unresolved. The historical C3 test-count discrepancy also remains unexplained because its exact commands were not recorded.
