# SANAD P16-C3 — PPE Rendered Visual Verification Report

## Disposition

**Partially verified; not visually accepted.** All ten existing PPE scene components were raster-rendered as part of their actual Academy renderer composition and inspected in the generated phone-width previews. The render exposed a scene-layer layout defect, corrected by making the backdrop and artwork SVG layers fill and overlay their frame. After correcting the preview adapter to preserve SVG transforms, the contact sheet was regenerated and inspected. Several action/contact relationships remain ambiguous at ordinary phone size; those limitations are described below and reflected in the current localized explanations and alternative text. Do not begin P16-D.

The candidate animation, lesson and sections remain `under_clinical_review`; all ten scenes remain `pending`. It is excluded from published-only Academy loading and is not approved for clinical use or learner-facing publication. Visual inspection does not replace clinical, nursing-educational, editorial, or bilingual review. Arabic remains an unapproved draft.

## Scope, evidence and method

The live scene model, SVG components, renderer, local registry, alternative text, tests and worktree were inspected. The review used the existing P16-C research boundary and prior P16-A, P16-B, P16-C and P16-C2 reports, together with the SANAD master requirements/decision register, research synthesis, approved scope, source/evidence and clinical-validation registers, repository-reality audit, Academy learning-engine compendium, A40 review package and Programme II/III/IV material. A1–A40 were not each individually reread. Programme I remains absent and was not reconstructed.

The candidate remains limited to the selected CDC donning order and removal Example 1. CDC is international guidance, not Tunisian institutional policy. The 2025 Tunisian National AES Guide remains contextual evidence only; it does not prescribe or validate the CDC sequence. No alternate removal example, respirator removal, reprocessing, or disposal was introduced.

**Rendering method:** the existing React Native renderer and registered PPE SVG components were rendered into component trees with the installed Jest/React test-renderer setup. A local adapter serialized those trees and their SVG artwork into browser markup; the already-installed Chrome rasterized the actual scene compositions. No dependency was installed and no APK or native build was made. This is a browser-based component preview, not a React Native Web runtime or a device screenshot: text/font metrics and some platform styling are approximated, and static previews do not establish animation-motion clarity, native performance, or device acceptance.

The contact sheet contains the ten scenes in authored order, each shown in four variants: French/light at 360 logical-pixel content width, French/light at 393, French/dark at 393, and Arabic/RTL at 393. Thus both requested widths are represented; the 393-width French/light variant is also available as ten individual crops. The final contact sheet is **1680 × 8940 raster pixels**; individual crops are **410 pixels wide** and between 748 and 844 pixels tall, including card framing. These are browser-raster output dimensions, not device screenshot dimensions.

- Contact sheet: `docs/SANAD_P16_C3_PPE_RENDERED_VISUAL_CONTACT_SHEET.png`
- Individual French/light 393-width renders: `docs/SANAD_P16_C3_PPE_RENDERED_SCENES/scene-01-fr-393px.png` through `scene-10-fr-393px.png`

The four sheet columns and all ten rows were visually inspected. Individual phone-width crops were also inspected. The dark and Arabic columns preserve scene orientation and composition; Arabic text flows RTL without mirroring the clinical artwork. The sheet does not establish clinical or linguistic approval.

## Scene-by-scene findings

| # / scene ID | Rendered finding at phone width | Alternative-text alignment and unresolved ambiguity |
|---|---|---|
| 1 — `ppe-donning-gown` | The front/rear gown states, long coverage, and rear ties are visible in the composed scene. Small coverage landmarks and the exact fastening action are not demonstrated. | FR/EN/AR now describe the visible front/rear states and ties and explicitly say that fastening movement and knee landmarks are not shown. The rear fastening remains a static state, not a demonstrated tying action. |
| 2 — `ppe-donning-mask` | Profile states distinguish an unfastened arrangement from a mask-on face; mask coverage is visible. The exact rear attachment and fastening movement are not reliably legible. | All three alternatives limit the claim to visible coverage and ties directed toward the rear, and state that no fastening action is shown. Do not treat the profile as proof of a fastening method. |
| 3 — `ppe-donning-eye-protection` | Goggles are recognizable in held and worn states. Hand-to-side-arm contact/adjustment remains difficult to distinguish at the displayed scale. | FR/EN/AR explicitly state that hand-to-arm contact is not clear. The image does not establish the fitting action. |
| 4 — `ppe-donning-gloves` | Close views show a glove cuff and gown sleeve, but their boundary and the pulling hand are not sufficiently distinct to make the contact unambiguous. | Localized text describes the close-up and says the boundary does not confirm contact. Do not infer a clearly demonstrated glove-over-cuff pulling movement. |
| 5 — `ppe-doffing-first-glove` | The two glove/hand states and a meeting near the palm are visible, but the grasp, peel direction, and inversion do not read reliably as one action. | FR/EN/AR report that the grasp and peeling movement are unclear and that inversion is not established by the next state. No confident visual confirmation of palm contact. |
| 6 — `ppe-doffing-second-glove` | Bare fingers are drawn below the remaining cuff, but at phone scale the under-cuff relationship and resulting two-glove bundle/overlap are still difficult to parse. | Localized alternatives state that fingers appear below the cuff and that inversion/order in the next view is unclear. They do not claim that contaminated outer-surface contact is avoided successfully. |
| 7 — `ppe-doffing-eye-protection` | Goggles, side/rear arms, and a distinct patterned lens are recognizable. The rear grasp and clearance from the lens are not unmistakable. | All three alternatives say the rear grasp and no-front-contact relationship cannot be clearly verified. The illustration does not yet prove the removal technique. |
| 8 — `ppe-doffing-gown` | Three states show the rear ties, gown in front of the figure, and compacted garment. The hand contact, separation from the body, inside-only handling, and inward turning do not read clearly. | FR/EN/AR explicitly state those actions cannot be verified from the drawing. This is a material unresolved action-clarity issue. |
| 9 — `ppe-doffing-mask` | Sequential profile states and a mask-free endpoint are visible, but the lower-then-upper band order and hand-to-tie contact are not clear at phone scale. | All three alternatives explicitly say order/contact is not clearly legible. The scene does not establish the requested removal action. It depicts a non-respirator mask only. |
| 10 — `ppe-doffing-hand-hygiene` | The person without the depicted PPE is visible; no hand-hygiene movement or equipment is shown. | FR/EN/AR accurately describe an endpoint only and state that no method is demonstrated. It does not imply a method or replace separate hand-hygiene instruction. |

Across the renders, PPE components and the consistent character/art style are recognizable. No material clipping, overlap artifact, or Arabic mirroring was observed in the inspected sheet. The sheet's small thumbnails are not sufficient for fine action assessment by themselves; individual 393-width crops were used for closer inspection. Small text/font fidelity and actual-device legibility remain unverified due to the browser adapter.

## Corrections and verification boundary

- Corrected the scene frame composition so the backdrop and artwork SVG layers occupy and overlay the same frame; earlier browser previews stacked these layers and did not reflect the intended renderer composition.
- Corrected the local preview adapter to preserve SVG transform matrices, then regenerated and re-inspected the final contact sheet and individual 393-width crops. This was a preview-pipeline correction; the adapter is not application runtime code.
- The existing second-glove artwork includes explicit bare-finger-under-cuff geometry. The corresponding localized explanation and alternative text honestly note that inversion and overlap remain unclear.
- The current FR/EN/AR scene copy describes the visible states and names uncertain contact/action details rather than asserting that they are demonstrated. No claim of qualified translation or clinical review is made.
- The preview represents static authored scene states; it does not visually validate temporal movement, control response, or animation smoothness.

The existing renderer and regression tests remain the verification source for learner-controlled start/pause/resume/replay/previous/next behavior, reduced-motion handling, cleanup on pause/background/scene changes/unmount, no automatic advancement, published-only exclusion, local asset resolution, and absence of learning-progress/Favorites/practice-history mutation. Automated tests do not establish that the contact-sensitive actions are visually understood. P16-B remains covered by the existing Academy regression suite and was not modified for this batch.

## Publication and repository preservation

The animation, lesson, sections and scenes retain their existing review states; the published-only loader excludes the candidate. Strict publication validation and deterministic local registration were not weakened. No source/review evidence, reviewer identity, approval date, or approval status was invented. No external reviewer or institution was contacted.

The branch remains `migration/aes-guardian` at `6613859de9978f0de6ad048cfd758fcd26a70a35`. The worktree already contained extensive unrelated modified and untracked application, documentation, evidence, and Android/Gradle work. Those changes were preserved. Only two incidental preview artifacts created during this work (`docs/scene-test.png` and `docs/scene-small-test.png`) were removed. No staging, commit, push, fetch, pull, reset, clean, stash, checkout, branch switch, dependency installation, APK build/install, or native regeneration was performed.

## Tests and checks

| Check | Pre-C3 baseline recorded before C3 edits | Final |
|---|---:|---:|
| Focused Academy animation/content/progress tests | 3 suites / 140 tests passed | 3 suites / 84 tests passed |
| Full Jest | 101 suites / 1,847 tests passed | 101 suites / 1,847 tests passed |
| TypeScript (`npm run typecheck`) | Passed | Passed |
| ESLint (`npm run lint -- --quiet`) | Passed; quiet mode suppresses warning counts | Passed; quiet mode suppresses warning counts |
| `git diff --check` | Passed | Passed; existing line-ending notices only |

The focused final run emitted existing React `act(...)` console warnings, but all 84 tests passed. No APK, Android build/install, physical-device review, device performance check, or clinical/bilingual acceptance was performed.

## Remaining ambiguities and recommended next step

The glove cuff boundary/pulling action (scene 4), first-glove grasp/peel (5), second-glove under-cuff and bundle relationship (6), rear-arm eye-protection grasp (7), gown inside-only removal and clearance (8), and lower-then-upper mask-band contact (9) remain visually ambiguous. Mask fastening in scene 2 and goggles adjustment in scene 3 are also not reliably demonstrated. Their current descriptions narrow or disclose these limitations, but this does not meet the requirement that the action itself be visually understandable.

**Keep P16-C unpublished and under clinical review.** Before acceptance, improve the actual poses/contact relationships for the unresolved scenes, re-render at both phone widths and inspect the corrected output, then seek the required qualified clinical, nursing-educational, editorial, and FR/AR reviews. This report's disposition is **partially verified**, not visually accepted. Do not begin P16-D until P16-C3 is reviewed.
