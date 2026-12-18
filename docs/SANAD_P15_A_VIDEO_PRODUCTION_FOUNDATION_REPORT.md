# SANAD P15-A — Video Production Foundation and Quality-Gated Prototype Report

## Disposition

**Production foundation documented; the requested animated prototype was not produced.** The current environment has local encoding and playback utilities but no runnable professional illustration, character-rigging, animation, or editing application. Producing a procedural vector clip from the available material would repeat the exact low-quality approach rejected by this brief and would not meet the professional character, continuous-action, and visual-acceptance bar.

Accordingly, this report is the single P15-A deliverable. It records the tool assessment and blocker, a reusable style guide, source-bounded candidate objectives and storyboard, production and offline-delivery pipeline, subtitle plan, QA checklist, and the next gated production batch. **There is no finished video, video preview, animatic, rendered storyboard, subtitle demonstration, or visual acceptance evidence in this batch.** The storyboard below is a written production plan only.

P16 hand-hygiene, PPE, and exposure-response content remains under clinical review and unpublished. P15-A did not modify, publish, or integrate any of it. Programme I remains absent and was not reconstructed.

## Research and predecessor materials consulted

### Research and governance

- Master research synthesis and project reference.
- Approved scope candidate and implementation roadmap.
- Master requirements and decision register.
- Master evidence/source register and clinical-content/validation register.
- Repository-reality and architecture audit, research file inventory, and consolidation handover.
- SANAD Academy Complete Learning Engine Compendium and Programme IV Master Research Report.
- Programme II Batches 1–5, including both Batch 4 reports (Tunisia epidemiology and React Native/offline architecture) and the Batch 5 integrated specification.
- Programme III Batches 1–6, including Tunisian clinical validation, nursing needs, bilingual medical-content validation, privacy/ethics, and the integrated technical/product audit.
- Academy batches A1–A40 and the A40 v1.3.1 review package. Programme I's absence is recorded in the source inventory and was not filled by inference.

The corpus search found **no original P15 decision, P15-specific research brief, approved video script, or approved visual identity for video**. The current user brief supplies the explicit production direction for this stage. This is not evidence that the earlier research roadmap approved video: the Compendium and Programme IV generally caution against heavy video bundles and favour lightweight, offline visual learning. The P15 direction is therefore treated as a user-directed evaluation limited to this production foundation, not as a change to the broader Academy architecture or a resolution of package-size governance.

### Relevant implementation and acceptance reports

- P16-A animation foundation; P16-B hand hygiene; P16-C PPE; P16-C2, C3, C4 and C5 visual corrections; P16-D immediate exposure response; and P16-E integration/quality.
- P16-C3, P16-C5, P16-D and P16-E contact sheets and rendered scene evidence were inspected as **browser-raster component previews**, not as video evidence.
- P25 image-based quiz; P14 branching scenario; P17 PDF incident summary; and P24 local notifications.
- P03 theme system, P04 accessibility, P05 keyboard/input reliability and app-wide keyboard controller, P08 feedback, P09 Help/onboarding, and relevant P07/P18/P19/P21/P22/P23/P28 Academy reports.
- SANAD design system, Academy publication lifecycle and live Academy source/asset registry.

The implementation reports were treated as records of prior work, not as approval of P15 scripts or visual assets. P16's human-readable visuals and Reanimated scene transitions are not continuous, edited MP4 deliverables.

## Repository baseline and preservation

Before creating this report:

| Item | Observed value |
|---|---|
| Repository | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` (ahead of `origin/migration/aes-guardian` by 2) |
| HEAD | `6613859de9978f0de6ad048cfd758fcd26a70a35` |
| Worktree | 325 pre-existing status entries: 108 modified and 217 untracked |
| Existing P15 report | Not present |
| Existing video/subtitle assets | No `.mp4`, `.mov`, `.mkv`, `.webm`, `.srt`, or `.vtt` files found |

The worktree already contained extensive user changes, including Android/Gradle state, Academy source/tests, P16/P17 reports/assets, and other feature work. All were preserved. No dependencies were installed; no Android/Gradle files, application source, P16/P25 assets, or Academy publication state were changed. No branch or Git history operation, native build, device operation, or Academy integration was performed.

## Production tool and pipeline assessment

### Available in the environment

| Tool | Finding | Appropriate use |
|---|---|---|
| FFmpeg/ffprobe | Local FFmpeg 9.0 full build is executable. It includes `libx264`, `libass`, FreeType, FriBidi and HarfBuzz; ASS/subtitle filters expose complex shaping. | Offline encoding, stream inspection, subtitle rendering experiments, frame extraction and technical QA **after** animation has been authored. It does not create characters, rigs, acting, scenes or editorial structure. |
| OBS Studio | `obs64.exe` is present. | Screen capture/recording. It is not a character-design, animation, or finishing tool; recording P16 screens would be contrary to the brief. |
| MPC-HC | Local player executable is present. | Playback of an actual clip once one exists; no clip was available to inspect. |
| Fonts | The repository bundles IBM Plex Sans and IBM Plex Sans Arabic regular/medium/semibold/bold files with license notices under `android/app/src/main/assets/fonts`. | A potential licensed local font source for future subtitle production after packaging and rendering validation. No subtitle track was created or visually verified. |

### Not available as runnable production tools

- No Blender, Inkscape, Krita, GIMP, OpenShot, Shotcut, Kdenlive, Natron, or equivalent authoring executable was found on PATH or in the inspected application directories.
- Windows uninstall metadata lists Adobe Animate 2024, Character Animator 2024, Premiere Pro 2024, and Illustrator 2024, but the registered `C:\Program Files\Adobe` location and the corresponding executable paths do not exist. These registry records do not establish usable installations.
- `C:\Program Files\Blackmagic Design` exists but contains no Resolve executable or application files.
- No local sample puppet, rig, animation project, storyboard package, or editable healthcare-character asset was found in the inspected Adobe/document locations.

**Conclusion:** FFmpeg can finish and inspect a video but cannot supply the missing production capability. OBS can record a screen but cannot transform app illustrations into professional educational animation. Neither is an acceptable substitute for professional illustration/character rigging, continuous performance animation, motion-graphics composition, and editorial finishing. No prototype was generated merely to claim progress.

### Existing SANAD assets are references, not a production substitute

The P16 system is a valuable offline content and review foundation: local `bundled://` assets, a registered React Native SVG scene renderer, FR/EN/AR text, reduced-motion handling, and fail-closed publication gates. The reviewed P16-B art uses simplified hand outlines and an animated directional marker while the hand poses remain static; reciprocal hand positions are not shown as continuous movement. P16-C's reports document repeated phone-scale contact-clarity remediation, including static states. P16-D likewise has five locally registered scenes rather than a finished video. P16-E's contact sheet is a browser-raster component preview, not an MP4.

P16 art may inform source mapping, scene intent, palette, and early blocking. It must not be stretched, screen-recorded, or lightly embellished and presented as the P15 professional prototype.

## SANAD Academy video style guide

This is a **production specification**, not an approved illustration package or completed style-frame set. It gives future production batches a consistent target while retaining clinical review gates.

### Format and composition

- **Canvas:** 16:9 landscape master, 1920 × 1080, progressive, 25 fps. Compose critical hands, props, labels, and demonstrations inside a centered mobile-safe region so the clip remains legible when fitted to a narrow phone screen.
- **Visual language:** polished, original 2D/2.5D editorial animation with layered depth, carefully controlled contour/detail, subtle material texture, coherent perspective, and directional light. Do not use flat placeholder people, app-icon-scale vectors, slide transitions, stock clips, or decorative motion without an instructional purpose.
- **Depth and lighting:** maintain a consistent key/fill relationship and soft contact shadows; use a restrained background depth treatment to separate the performer and instructional plane. Avoid dramatic lighting that obscures hand surfaces or changes clinical color interpretation.
- **Palette:** use SANAD green as the restrained instructional accent, supported by warm neutral surfaces, deep readable text, and source-appropriate equipment colors. Obtain exact values from the live SANAD semantic palette at production time; do not invent brand hex values or use color as the only instruction.
- **Environment:** one coherent, generic healthcare workplace, with no identifiable hospital, institution, patient, staff member, logo, or legible personal data. Set dressing must not imply a local protocol or distract from the action.

### Character and continuity

- Create a model sheet before animation: front, three-quarter, profile, hand close-up, facial expression range, wardrobe, and lighting reference.
- Use believable adult proportions and anatomy, natural wrist/finger articulation, stable skin tone, facial features, hair, scrub design, and accessories across every shot. Cast an inclusive, professional healthcare character without caricature or stereotyped role cues.
- Use generic, unbranded clinical clothing. Add only equipment required by the source-supported scene; no invented PPE or institutional badge details.
- Lock the character design and prop geometry before animation. Maintain screen direction and hand laterality; do not mirror clinical artwork for Arabic layouts.
- Contact and object interactions must show clear approach, contact, action, and release/result. A floating arrow or a cut between static poses is not a substitute for the demonstrated movement.

### Camera, animation, and motion graphics

- Use deliberate establishing, medium, close-up, and diagrammatic views. Camera moves should follow the learner's attention or reveal a meaningful action; no arbitrary zooms or repetitive push-ins.
- Animate the relevant body joints and objects continuously, with readable anticipation and follow-through. Preserve spatial continuity and visible contact throughout the key action. Use a slow-enough demonstration pace for observation without inventing a clinical duration.
- Transition from demonstration to explanatory graphic through a motivated match cut, focus shift, or controlled shape/diagram transition. Avoid generic wipes, template transitions, or motion that competes with the action.
- Motion graphics use a small set of consistent label, callout, directional-arrow, and highlight treatments. Place them adjacent to—not over—the hands, equipment, or anatomical detail. Each graphic must explain an evidence-supported distinction.
- Keep diagrams geometrically clear and accessible in grayscale or without color; use labels and shape/position as well as color.

### Typography, subtitles, and silent comprehension

- Use SANAD's locally bundled IBM Plex Sans for Latin and IBM Plex Sans Arabic for Arabic, subject to the source license notices and final renderer verification.
- Reserve a stable lower subtitle-safe area, typically two lines maximum, with sufficient contrast/outline or an opaque restrained backing. Never cover the action or required labels.
- Subtitle cues must be concise, accurately translated, synchronized to the visual demonstration, and displayed long enough for comfortable reading. Line-break French and Arabic independently rather than mechanically matching strings.
- French and Arabic are separate language tracks. Keep subtitle source files editable and versioned separately from the video master. Arabic must be shaped and ordered by an Arabic-capable renderer, then visually checked at the intended phone width; string presence is not proof of RTL correctness.
- No narration, TTS, music, or sound effect is required. The visual action, brief labels, and subtitles must communicate the complete learning point in silent playback.

### Transition and export rules

- A scene change must preserve the learner's understanding of who is acting, which object is being handled, and what changed.
- Preserve an editable production master and clean intermediate, plus a locally distributable MP4. Proposed delivery target: H.264/AVC video-only MP4 at 1280 × 720, 25 fps, with a quality-tested variable bitrate; retain the 1080p master for future edits.
- Keep subtitles as separate UTF-8 source tracks; decide whether to embed selectable soft tracks only after checking Arabic rendering in the selected Android player. Do not burn subtitles into the only master.
- No remote assets, remote fonts, web calls, external streaming, or cloud rendering. Keep the final track silent (no audio stream).

## Source-bounded video candidates and learning objectives

These are **proposed review objectives**, not approved scripts or publication decisions. Each candidate remains subject to source verification and qualified clinical, nursing-educational, FR/AR, and editorial review.

| Proposed topic | Candidate learning objective | Existing source boundary and unresolved review work |
|---|---|---|
| **Hygiène des mains / Hand-rubbing movements** | Identify and visually distinguish the six rubbing movements numbered 2–7 in the WHO “How to handrub?” poster. | P16-B records WHO, *How to handrub?*, 4 May 2009, movements 2–7. The Tunisian Guide National AES 2025, p. 22 §8.3, mentions hand hygiene among standard precautions but does not specify these movements. Do not add product, quantity, indication, handwashing, or duration. Resolve the P16-B hand-contact and reciprocal-pose ambiguities with a clinical/educational reviewer; FR/AR copy is draft. |
| **Équipements de protection individuelle / PPE** | Recognize one explicitly identified source-specific donning sequence and one clearly bounded removal example, without treating either as a universal Tunisian procedure. | P16-C records the CDC poster CS250672-E, donning steps 1–4 and removal Example 1. The Tunisian guide gives activity-matched PPE context but does not validate the CDC order. Reviewer must confirm the selected scope, every depicted contact/action, and whether removal is appropriate to include; do not imply universal equipment or local policy. |
| **Réagir face à une exposition / Exposure response** | Recognize an exposure context, distinguish the source-supported immediate-response concepts already represented in P16-D, and end with professional evaluation rather than self-directed treatment. | P16-D maps concepts to the 2025 Tunisian guide and WHO 2024 PEP guidance, while remaining under review. Do not add risk calculation, antiseptic product/duration, PEP eligibility/regimen, testing schedule, or Tunisian institutional procedure. Clinical reviewers must resolve all actionable wording and imagery. |

The existence of a source reference or P16 draft does not mean that clinical content has passed approval. No topic is promoted by this report.

## Written prototype storyboard (not produced)

**Candidate segment:** one short, approximately 25-second demonstration of WHO poster movement 2, “palm to palm,” as a quality test for character continuity, readable hand contact, a close-up/diagram transition, and silent French/Arabic subtitle handling. The duration is a production estimate only, not a clinical instruction. The planned copy is based on the existing P16-B draft and remains unapproved.

| Planned time | Shot and visual intent | Draft on-screen text/subtitle intent | Review boundary |
|---|---|---|---|
| 0–3 s | Establish the same generic healthcare character in a clean, softly lit workplace. Brief title treatment; hands remain visible as the visual anchor. | French title and learning objective; Arabic track carries the separately reviewed equivalent. | Do not imply this is a complete hand-hygiene policy or local protocol. |
| 3–7 s | Camera moves to a medium close-up as both hands enter a clear, uncluttered demonstration plane. Maintain anatomy, skin detail, and screen direction. | Minimal localized label: “Paume contre paume” / the Arabic draft label from P16-B. | Reviewer confirms that the depicted orientation matches the source. |
| 7–15 s | Continuous close-up: palms meet, maintain contact, and move against each other. Show natural wrist/finger motion and actual surface contact; no arrow-only animation or pose swapping. | Subtitle describes only the source-bounded movement; no duration or product is displayed. | Clinical reviewer verifies contact and that no unsupported step is added. |
| 15–20 s | A motivated transition reveals a restrained contact-area diagram alongside the live hand action, then returns to the character's hands. | One concise callout highlights the palm surfaces; it does not cover contact. | Diagram must not introduce extra technique claims. |
| 20–25 s | Return to a composed medium shot; hold the completed visual idea, then show source attribution and a concise scope boundary. | Source card: WHO, “How to handrub?”, movement 2. Draft limitation: this segment shows one movement only and is not a local protocol. | No skill/competence claim. FR/AR content must receive qualified review before rendering. |

The segment remains **unmade**: there are no character designs, environment illustrations, animated frames, timed subtitle files, rendered frames, MP4, or playback inspection from this storyboard.

## Proposed reusable production pipeline

1. **Governance brief:** lock the exact learning objective, source artifact/page/claim mapping, clinical exclusions, and publication status before scriptwriting.
2. **Clinical script gate:** draft short, silent-first narration-free action and captions; obtain qualified clinical review of all spoken-equivalent visual claims and the storyboard before production.
3. **Bilingual editorial gate:** prepare FR and AR source text, terminology notes, and line-break alternatives; obtain independent Arabic clinical and French editorial review. Translation must preserve meaning and exclusions, not just fit timing.
4. **Art direction package:** approve character sheets, prop sheets, environment keyframes, palette, lighting, typography, and one representative style frame before scene animation.
5. **Animatic and action gate:** build a timed rough cut with camera and subtitles, then review action/contact against the source. Do not proceed to final animation while a clinical gesture is ambiguous.
6. **Animation and motion graphics:** create continuous, articulated performances and explanatory diagrams in an actual animation-authoring application; retain editable sources and versioned assets.
7. **Edit and localization:** maintain one clean silent picture master and independently synchronized FR/AR subtitle tracks. Check Arabic shaping, bidi order, punctuation, mixed Latin terms, safe areas, and mobile readability in the intended renderer.
8. **Offline encode and package:** render locally to a silent H.264 MP4; probe frame size/rate, duration, stream count, and file size with ffprobe. Bundle static local assets only after the player/Metro/native integration route is validated.
9. **Quality and approval gates:** inspect the actual encoded MP4, all scenes and representative frames, then complete clinical, nursing-educational, bilingual, editorial, accessibility, and technical sign-offs. Keep under-review media out of production Academy loading.

### Practical production blocker and next-batch prerequisites

For the next production batch, use a workstation with verified, licensed, launchable illustration/animation and editing software and an experienced 2D/2.5D character animator/editor. Recheck the apparent Adobe installation records or provide a dedicated authoring environment; do not assume the current stale registry entries are usable. The authorized production team must create a new character and style frame rather than reuse the P16 hand drawings as a finished look. No software installation or license activation was attempted in P15-A.

## Subtitle and localization plan

- Maintain separate synchronized French and Arabic tracks plus the editable subtitle source; do not burn the only localization into the video.
- Use UTF-8 and the locally licensed IBM Plex Sans / IBM Plex Sans Arabic files already present in the repository as candidate faces. Verify font embedding or font availability for the chosen production/export/player chain.
- For Arabic, validate joining/shaping, RTL order, punctuation, numerals, mixed-script abbreviations, and line breaks in the exported subtitle renderer—not just in a source text editor. Keep clinical illustrations and hand laterality unmirrored.
- FFmpeg's local build advertises libass, FriBidi, HarfBuzz, FreeType, and complex subtitle shaping support, making it a possible offline subtitle-rendering/inspection tool. This is a capability finding only: no Arabic cue, rendered subtitle frame, sidecar track, or video was produced or visually verified.
- The target React Native project currently has no video playback dependency or MP4 asset convention identified in the inspected runtime. Select and compatibility-test an offline player and sidecar/soft-track approach before Academy integration. Do not add a package as part of this foundation report.

**Status:** French subtitle production not demonstrated. Arabic subtitle layout/shaping not demonstrated. The style and workflow above specify acceptance requirements but do not claim FR/AR rendering verification.

## Offline delivery and package-size assessment

The intended delivery is a locally bundled, silent H.264 MP4 with local language tracks, no streaming, no remote conversion, no cloud storage, and no runtime network dependency. Static asset registration and packaging behavior must be validated against the actual Metro/native project before delivery; P16's SVG URI registry does not establish an MP4 packaging contract.

No prototype file exists, so there is no measured duration, encoded size, visual quality, compression artifact, or total Academy footprint. A planning calculation only: at a **2.5 Mbit/s average video bitrate**, a 60-second clip is about **18.75 MB** and a 120-second clip about **37.5 MB** (decimal MB, video payload estimate only). Three 1–2 minute clips would therefore be approximately **56–113 MB**, before container overhead and any extra language assets. This is an estimate, not an encoding result or approved package budget. Final bitrate must be chosen by viewing actual motion and detail at phone size; do not force an arbitrary tiny file.

## Visual QA checklist

No P15 animation was available to inspect, so every item below is **not yet verified**. Future reviewers should record pass/fail and a timestamp/frame reference for each:

- Character identity, proportions, hands, wardrobe, props, screen direction, and lighting remain consistent across the full sequence.
- The clinically relevant action is continuously animated and physically legible; approach/contact/release and object interactions are visible.
- The depicted movement matches the reviewed source and contains no invented clinical action, timing, product, equipment, or local procedure.
- Camera movement, transitions, diagrams, labels, and highlighting help understanding and do not obscure the action.
- The opening context, learning objective, demonstration, explanatory close-up, reinforcement, and conclusion form a concise causal story without filler.
- French and Arabic subtitle cues are synchronized, readable, correctly shaped/ordered, and non-overlapping at full-screen and narrow-phone presentation.
- Silent playback communicates the intended objective without sound.
- Actual exported MP4 is watched start-to-finish; representative frames are extracted and reviewed in sequence, not merely inspected as artwork or source code.
- Frame rate, dimensions, aspect ratio, playback continuity, compression artifacts, and file size meet the approved delivery target.
- Correct offline behavior, local asset resolution, player failure handling, and subtitle-track selection are verified in the final app only after a later authorized integration batch.

## Validation and tests

| Check | Result |
|---|---|
| Academy animation/content regression | `npm test -- --runInBand --silent src/features/academy/__tests__/educational-animation.test.tsx src/features/academy/__tests__/academy-content.test.ts` — **2 suites / 75 tests passed** |
| TypeScript / ESLint / full Jest | Not run: this batch changes documentation only; no application source, dependency, or test code changed. |
| Actual MP4 render, frame inspection, and playback | Not run; no professional authoring application or P15 video asset was available. |
| FR/AR subtitle rendering | Not run; shaping libraries are available in FFmpeg but no production cue or video exists. |
| Android build/device playback | Not run; not authorized or required for this report-only foundation batch. |
| Repository whitespace check | `git diff --check` completed without whitespace errors; it emitted only pre-existing LF-to-CRLF notices for `src/components/AppText.tsx` and `src/features/aes-guardian/__tests__/prevention-overview-ui.test.tsx`. The untracked report was separately checked and has no trailing whitespace. |

The focused tests are regression evidence for the existing Academy animation/content model only. They are not video-rendering, clinical-content, visual-quality, subtitle, or device acceptance.

## Limitations, unresolved risks, and handoff

- No professional-grade prototype, visual frames, animatic, subtitle demo, or sample MP4 was created. P15-A therefore does not meet the “prototype produced and inspected” path; it meets the explicitly permitted alternative of documenting the production blocker without pretending output exists.
- The original P15 decision/research package was not present in the repository search. The user-directed video requirements and the research corpus's caution against heavy MP4 bundles must be reconciled in a future product decision record before Academy integration.
- No clinical, nursing-educational, editorial, French, or Arabic reviewer approved a P15 script or visual sequence. P16 candidates remain unpublished and under review.
- Subtitle shaping support was found in FFmpeg, but actual Arabic text rendering and the final Android player's shaping are unverified.
- No video package-size measurement exists. The calculated footprint is an estimate only and may affect app distribution.
- No physical-device acceptance, offline playback acceptance, player interoperability, media lifecycle, or text-track selection has been performed.
- Adobe registry entries may reflect stale installation metadata; executable paths are absent. The usable FFmpeg/OBS/MPC tools cannot meet the creative production requirements alone.

**Recommended next production batch:** secure an accessible, licensed professional animation workstation and a qualified character animator/editor; select the P16-B palm-to-palm movement as a source-bounded 20–30 second pilot only after clinical and bilingual reviewers approve its script/gesture; create and review character/environment style frames and a timed animatic; then produce a genuine silent MP4 with independent FR/AR tracks, inspect the encoded sequence at phone scale, and measure its file size. Do not begin the three-video library, publish the prototype, or integrate media into Academy until these gates pass.

## Final repository state

The only P15-A repository addition is this consolidated report. P15 source, media, subtitles, dependencies, app screens, Android/Gradle files, and Academy publication state were not changed. The original dirty worktree and branch/HEAD were preserved. No commit was created.
