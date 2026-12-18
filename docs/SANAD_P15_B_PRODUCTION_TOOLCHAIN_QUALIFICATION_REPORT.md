# SANAD P15-B — Professional Animation Toolchain Qualification Report

**Assessment date:** 8 December 2026

**Disposition:** Production path identified; workstation and pilot are not production-ready.

## Executive decision

The current Windows workstation has a working offline encoding/inspection tool (FFmpeg), but no runnable illustration, character-animation, compositing, or editing application. It therefore cannot produce the requested professional pilot as configured. No software was installed, licensed, activated, or run except existing FFmpeg/ffprobe. No animation, subtitle sample, or video was created.

**Recommended primary pipeline:** a qualified 2D character animator using **Toon Boom Harmony Advanced** for the editable character performance and scene composition; **Krita** and **Inkscape** for original raster/vector artwork as needed; **Kdenlive** for the silent final edit and subtitle-track preparation; and the existing **FFmpeg/ffprobe** for local rendering/encoding checks, subtitle-render tests, frame extraction, and technical QA. Harmony Premium is an upgrade only if the approved design actually requires its advanced deformers or node-based compositing.

**Fallback:** **Blender Grease Pencil** for authored 2D/2.5D animation, with Krita/Inkscape, Kdenlive, and FFmpeg in the same supporting roles. Blender is a capable, no-purchase-cost option, but the workstation's reported integrated graphics do not meet Blender's published recommended GPU memory and no Blender workflow was installed or tested here.

Tool features are not proof of professional output. The minimum indispensable production input is an experienced character animator/animation director who can design, rig, animate, correct, and review articulated hands in continuous contact. A qualified clinical reviewer and independent French and Arabic reviewers must approve the action and language before final animation of actionable content. Neither software nor a coding agent substitutes for those people.

This is a desk qualification and planning recommendation, not an installed-software acceptance test, clinical approval, finished animation, or authorization to begin the full library.

## Research and governance consulted

### SANAD materials

The complete P15-A report was read first. Its source inventory and findings were rechecked against the research and implementation materials below. Programme I remains absent and has not been reconstructed.

- Research programme and product-reality material: `docs/SANAD_ACADEMY_RESEARCH_TO_PRODUCT_MASTER_AUDIT.md`; `docs/research/SANAD_Programme_IV_Master_Research_Report.md`; master requirements/decision, evidence/source, and clinical-content/validation registers in `docs/research/master-synthesis/`.
- The Academy compendium, Academy A1–A40 and A40 review package; Programmes II, III, and IV; the repository-reality findings and P15-A's reconciliation of their recommendations. Relevant detailed research documents include Programme II's integrated specification, Programme III's clinical, bilingual-validation, privacy, and technical audits, and Programme IV's master research report.
- `docs/SANAD_P15_A_VIDEO_PRODUCTION_FOUNDATION_REPORT.md` — P15 tool and bundle assessment, style specification, written pilot storyboard, candidate source mapping, and outstanding gates.
- P16-A through P16-E reports and their visual-verification materials; P25; P14; P17; P24; P07, P18–P19, P21–P23, and P28; the design-system and live Academy asset/publication conventions.

The repository's research record does not establish an original approved P15 decision, an approved script, or an approved P15 video identity. The current P15 direction is user-directed. The Academy research compendium and Programme IV raise package-size/offline concerns; this toolchain assessment does not resolve or override them. P16 components and contact sheets remain references and review artifacts, not animation footage. Existing clinical-review and Academy publication gates remain in force:

`draft → under_clinical_review → approved → published`

`withdrawn` remains terminal.

The exact local governance and content boundaries are those recorded in the P15-A report and the cited registers; no content or publication approval is inferred here.

### External tool sources

Capabilities, license models, and stated requirements were researched from official vendor/project documentation and storefronts. Links below point to those references; they are not claims of local installation or hands-on qualification.

## Workstation inspection

### Verified current state

| Area | Observed | Assessment |
|---|---|---|
| OS | Windows 11 Pro, 64-bit | Compatible at the OS level with the candidate Windows tools reviewed. |
| CPU | Windows reports AMD Ryzen 7 7730U; CIM reports 5 cores / 10 logical processors | The reported core count is inconsistent with the model's commonly published configuration. Verify the actual host/firmware report before sizing a render workload; do not assume workstation-class throughput. |
| Memory | 39.4 GiB total visible RAM | Meets Blender's published 32 GB recommended system memory, but does not establish adequate GPU/render performance. |
| Graphics | AMD Radeon integrated graphics; Windows reports 512 MiB adapter memory | Shared-memory behavior and effective GPU capability were not benchmarked. It is below Blender's published 8 GB recommended GPU memory; do not assume complex Grease Pencil/2.5D scenes will be smooth. |
| Storage | Lexar NM620 2 TB SSD; approximately 297 GiB free on C: at inspection | Adequate for a short pilot's working files in principle, subject to project/cache growth and user storage needs. Keep working files off the application package. |
| FFmpeg/ffprobe | FFmpeg 9.0 full build executes. `libx264`, `libx265`, `libass`, FreeType, FriBidi, HarfBuzz, and `subtitles`/`ass` filters are present. | Suitable for local encode/probe, subtitle preview/render experiments, and frame extraction after animation exists. It cannot author characters, performance, scenes, or an edit. |
| OBS Studio | Version 32.0.4 uninstall entry and executable path exist | Capture utility only; not a production substitute. It was not launched. Screen-recording P16 is explicitly not an acceptable pilot. |
| MPC-HC | Version 1.7.13 executable exists | Potential local player for later output inspection; not launched and no P15 clip exists to test. |
| Fonts | IBM Plex Sans and IBM Plex Sans Arabic families and license files are in the repository's Android font assets | Their SIL Open Font License notices are present. This does not prove a desktop editor embeds or shapes them correctly; verify rendering in the selected pipeline. |
| Authoring/editing applications | No Blender, Krita, Inkscape, Kdenlive, Shotcut, OpenToonz, DaVinci Resolve, or other relevant authoring executable found in the inspected PATH, expected install folders, or package folders | No on-workstation creative toolchain is qualified. |
| Adobe entries | Adobe Animate 2024, Character Animator 2024, Illustrator 2024, Premiere Pro 2024, and Premiere Rush appear in uninstall metadata | Registered executable paths and application directories are absent. They are stale registry evidence, not usable installations. |
| Blackmagic | `C:\Program Files\Blackmagic Design` exists | No Resolve executable/application files were found. |

FFmpeg's successful version/feature queries are the only creative-pipeline execution actually smoke-tested. The existence of OBS/MPC-HC paths was verified, but their interactive launch/playback behavior was not tested. No creative application could be launched or used because none was present. No system configuration, registry, font, or application data was changed.

## Tool comparison

| Tool | Appropriate job and useful capabilities | Licensing/cost | Limitations and qualification notes |
|---|---|---|---|
| **Toon Boom Harmony** | Specialist 2D character animation. Official docs describe cut-out hierarchies, inverse kinematics/deformers, and paperless frame-by-frame keys, breakdowns, and in-betweens. A single character can combine rigged body motion with hand-drawn corrective poses. | Proprietary subscription. Official US storefront checked 8 Dec 2026: Essentials $31/month or $259/year; Advanced $79/month or $606/year; Premium $143/month or $1,161/year. Region, tax, offer, and checkout price can differ. Harmony activation requires internet; licensing/activation behavior must be settled for the production workstation before any offline production arrangement. | Strongest specialist candidate for this short sustained 2D performance. Advanced is the primary recommendation for standard cut-out plus hand-drawn correction; Premium only if advanced deformers or node-compositing needs are demonstrated. Subscription and artist-learning costs apply. No edition was installed or tested here. |
| **Blender / Grease Pencil** | 2D drawing and cut-out/keyframed animation in a 3D scene, with camera, lighting, 2.5D staging, general rigging, compositing, and broad rendering tools. Editable `.blend` scene/project. | GPL application; no purchase fee. Blender distinguishes the GPL application from artwork created with it. | Flexible fallback where camera/depth are central. General-purpose complexity and Grease Pencil rig/art workflow need an experienced artist. Official Blender guidance recommends Windows 11, 32 GB RAM, and 8 GB GPU memory; the current integrated GPU's reported 512 MiB is below that recommendation. |
| **Krita** | Original raster illustration, model-sheet painting, hand-drawn animation, and corrections; can render image sequences for later assembly. Editable `.kra` source. | GPLv3; no purchase fee for the official download; commercial artwork remains the creator's. | Useful art/animation companion, not a full nonlinear editor or the selected primary rig/finishing environment. Hand-drawn full animation can be labor-intensive. |
| **Inkscape** | Editable SVG props, diagrams, title graphics, and selected character components. | GPL; no purchase fee. | SVG interchange can change appearance in a receiving app; test paths, masks, gradients, typography, and colors after import. It is not a character animator. |
| **Kdenlive** | Nonlinear edit of rendered shots, transitions, titles, and subtitle tracks. Supports subtitle import/export formats including ASS/SRT/VTT and proxies. | GPL; no purchase fee. | Windows support exists, but project-specific behavior and Arabic shaping/RTL need verification on the chosen version. Subtitle-track support is not proof of correct bidi display or target-player compatibility. |
| **Shotcut** | Alternate lightweight nonlinear editor with multitrack editing and a documented subtitle workflow. | Free/open source. | Viable editor fallback, but no demonstrated advantage over Kdenlive for this pipeline. Verify subtitle export and playback. |
| **OpenToonz** | Open-source 2D animation option; official manual describes cut-out rigs and a Plastic mesh/deformation tool, plus frame-based workflows. | Source under New BSD; review the installer/distribution's separate terms. | Credible specialist alternative for an experienced OpenToonz animator, but workflow/rig qualification and hand-contact performance still need proof. It is not installed here and isn't selected over Harmony without a qualified artist's preference and sample. |
| **FFmpeg/ffprobe** | Local silent MP4 encode, container/stream inspection, subtitle shaping/render tests via libass/FriBidi/HarfBuzz, frame extraction and size measurement. | FFmpeg default licensing is LGPL; enabled build components may change obligations. Existing build identifies itself as a full build with GPL-related encoders. | A media finishing/inspection tool, never a drawing, rigging, animation, or editing replacement. Preserve license provenance for the exact build and codecs used in commercial work. |

### Primary and fallback decision

1. **Primary, subject to procurement and artist qualification:** Harmony Advanced + Krita + Inkscape + Kdenlive + local FFmpeg/ffprobe. Harmony provides a dedicated 2D character workflow; Krita/Inkscape keep original artwork editable; the NLE assembles shots and subtitle tracks; FFmpeg handles deterministic offline media checks. A qualified animator may choose Harmony Premium only after a technical sample proves the need.
2. **Fallback:** Blender Grease Pencil + Krita + Inkscape + Kdenlive + FFmpeg, if the artist is proficient and the actual workstation passes a representative performance/render test. Prefer a workstation with a discrete GPU meeting Blender's recommended 8 GB VRAM over this laptop for complex 2.5D work.

OpenToonz is a valid alternate animation application if a qualified artist can demonstrate the required result and hand off editable files; it is not an additional simultaneous toolchain recommendation. Mixing several animation packages in the first pilot would add interchange and support risk without demonstrated benefit.

## Recommended end-to-end production workflow

| Stage | Application and handoff | Required control |
|---|---|---|
| 1. Evidence and brief | Existing SANAD evidence/clinical-validation register → versioned script and storyboard brief | Identify exact source, claim, excluded inference, objective, and reviewer. Confirm the selected WHO hand-rubbing source/version and movement 2; P16-B is a reference, not approval. |
| 2. Character/environment development | Krita for painted model sheets and environment keyframes; Inkscape for scalable diagram/prop elements; preserve `.kra`/`.svg` masters | Approve a consistent original model sheet: front/three-quarter/profile, face, wardrobe, both hand orientations, finger anatomy, prop geometry, palette, key light, and environment. Avoid real facilities/identities and invented protocol cues. |
| 3. Storyboard and timed animatic | Storyboard panels in editable Krita files; assemble/timestamp in Kdenlive | Clinical and bilingual script/storyboard review before final animation of actionable movement. Animatic is a review artifact only, not a video prototype. |
| 4. Rig/model preparation | Harmony Advanced: layered character/hand rigs with explicit joint and deformation controls; keep separate source drawings and project file | Expert artist defines hand/wrist/finger controls and corrective drawings. Do not rely on a coarse puppet mesh for anatomically important contact. Keep both palms and contact plane visible. |
| 5. Continuous performance | Harmony cut-out animation plus frame-by-frame hand/pose correction where needed | Animate approach, palm contact, readable relative movement, and natural follow-through continuously. Review contact throughout frames, not only endpoints. Never use P16 static poses or screen captures as footage. |
| 6. Camera, light, diagrams, and comp | Harmony scene/camera/compositing features; optional approved Inkscape diagram elements imported and checked | Move camera only to clarify action. Use one motivated close-up/diagram transition and return to the same character/environment. Check transferred SVG appearance and avoid text/graphics over the action. |
| 7. Edit and localization | Kdenlive edit; independent editable French and Arabic subtitle sources (SRT/ASS as suitable) retained beside the project | No audio track, narration, TTS, or music. Preserve timing per language, subtitle-safe area, legibility, and a switchable/replaceable language asset. Do not bake one language into the sole master. |
| 8. Arabic rendering and bidi check | Use local FFmpeg/libass for controlled preview/render experiments with local licensed fonts; inspect in the exact intended playback/export route | Verify joining/shaping, RTL reading order, punctuation, numerals and mixed Latin text. A subtitle filter's feature support or Arabic string presence is not accepted as visual evidence. |
| 9. Render and offline encode | Harmony export → Kdenlive picture master → local FFmpeg H.264 MP4; retain high-quality editable projects and mezzanine | Master target remains 1920×1080/25 fps per P15-A; proposed delivery 1280×720/25 fps, silent, H.264. Choose quality after viewing motion and fine hand detail; no fixed tiny bitrate. Keep FR/AR files separate unless the eventual player test supports selectable embedded tracks. |
| 10. Inspection and sign-off | ffprobe metadata/stream checks; FFmpeg frame extraction; full clip playback in a verified player; phone-width scaled review | Watch the actual encoded MP4 start-to-finish, inspect representative frame sequence and subtitle tracks, compare to approved storyboard/source, measure bytes, and record reviewer findings. Technical pass does not equal clinical approval. |

Retain an editable animation master, layered artwork, fonts/license notices, subtitle sources, versioned exports, and a short provenance/readme in the production workspace. Do not upload to cloud services or depend on remote fonts, media, or rendering. Harmony's activation requirement is a **production-workstation licensing dependency**, not a runtime dependency of the eventual offline SANAD video.

## Minimum team and responsibilities

| Role | Minimum responsibility | Can a coding agent replace it? |
|---|---|---|
| 2D character animator / animation director | Own visual style, character acting, rig plan, hand/finger contact, timing, corrections, camera, continuity, editable project, and final animation quality. Must show a relevant prior portfolio and produce a representative test. | **No.** A code agent can organize assets, automate repeatable FFmpeg checks, generate metadata/QA sheets, and document handoff; it cannot establish professional acting or anatomy by tool selection alone. |
| Illustrator / visual designer | Original consistent character, wardrobe, environment, hand model, props, diagram, and style frames. One person may combine this with animation only if their portfolio demonstrates both skills. | **No substitute** for original art direction and visual consistency; agents can assist with file preparation and mechanical checks. |
| Clinical reviewer (hand hygiene / occupational health as appropriate) | Confirm source currency, the exact depicted action/contact, clinical boundaries, omissions, and wording before final animation and again on rendered frames. | **No.** The agent can map claims to cited sources and flag drift, but cannot provide clinical authorization. |
| French and Arabic reviewers | Independent professional language/editorial review; Arabic reviewer verifies RTL typography, shaping, line breaks, and meaning in rendered output. Clinical expertise is required for medically meaningful language in each language or must be paired with the clinical reviewer. | **No.** Automated checks can detect missing cues/overflow; human bilingual review remains required. |
| Technical media QA (can be a developer/coding agent under human direction) | Reproducible local render/encode, silent stream verification, track timing, frame-rate/dimension/file-size report, offline asset audit, and documented playback findings. | **Partly.** Repeatable metadata/frame checks can be automated; visual, comprehension, and final human playback sign-off cannot. |

### Pilot effort and cost planning

- **Software:** Harmony Advanced is the recommended paid license: official US list price was $79 monthly or $606 annually on the assessment date; verify current local-region pricing, tax, seats, and offline activation terms before procurement. Premium is $143 monthly or $1,161 annually if needed. Krita, Inkscape, Kdenlive, Blender, and OpenToonz have no standard purchase price under their open-source distributions. This excludes optional donations, hardware, tax, and training.
- **Labor (planning estimate, not a vendor quote or observed result):** Allow approximately **10–20 specialist person-days** for one 20–30-second pilot with one character, one environment, one close-up/diagram, bespoke hand correction, two subtitle tracks, revisions, and QA. This is a conservative planning band, not guaranteed schedule; final estimate depends on animator portfolio, asset detail, rig reuse, reviewer availability, and revision cycles. Clinical and FR/AR review is additional elapsed coordination and may cause rework. Obtain a written animator/illustrator quote after the script and scope gates.
- **Project/render storage:** No project exists, so project size is unmeasured. As a raw RGBA illustration-sequence upper-bound calculation, 625 uncompressed 1920×1080 frames (25 seconds at 25 fps) are about 5.2 decimal GB before caches and intermediates; actual compressed project/render size varies widely by tool and content. Keep a separate production workspace with ample scratch capacity and backups; don't bundle editable projects or image sequences in SANAD.
- **No measured MP4 exists.** Planning-only video-payload estimates using illustrative 4–8 Mbit/s H.264 average rates: a 20–30-second pilot is roughly **10–30 MB**; a 60–120-second clip roughly **30–120 MB**; a library of one to three such clips roughly **30–360 MB**. At a 6 Mbit/s midpoint, a 25-second pilot is about 18.75 MB, and three 1–2-minute videos about 135–270 MB. These exclude small container overhead and subtitle assets and are not quality recommendations or measured files. Select bitrate/CRF only after reviewing hand motion, edges, text, gradients, and artifacts at phone scale.
- **Offline-app implication:** the full projected media payload is additive to the application download/install footprint and future update size. It affects users with limited data/storage and the research corpus's concern about heavy bundles. Obtain a product/package-size decision and measure the actual release package before any integration. Do not solve this by degrading the visuals or quietly introducing streaming.

## Candidate pilot prerequisites and acceptance gates

The candidate is the P15-A proposed WHO *How to handrub?* movement 2 (“palm to palm”), not an approved script. The P16-B source mapping is a research starting point; it must not be copied as an authorization. The 25-second storyboard and duration are planning estimates, not clinical direction.

### Prerequisites before pilot production

1. **Workstation/tool qualification:** provision a Windows workstation with licensed/activated Harmony Advanced (or a qualified Blender/OpenToonz alternative), Krita/Inkscape, Kdenlive, FFmpeg/ffprobe, adequate local scratch/backup space, and a pen display/tablet as the artist requires. Confirm application versions, export codecs, editable project reopen/handoff, and local font availability. Run a small nonclinical pipeline test; no install or activation was performed in P15-B.
2. **Named production owner:** engage an experienced 2D character animator/animation director and identify the illustration/production support. Review a portfolio showing expressive character performance, stable model continuity, articulated hands, contact interaction, and clean commercial delivery.
3. **Clinical content gate:** a qualified reviewer verifies the current primary source and exact movement 2 interpretation, approved action and exclusions, source card, storyboard, and every clinically meaningful frame before final animation. Confirm no added product, amount, indication, timing, protocol, or claim.
4. **Bilingual gate:** approve French and Arabic subtitle copy independently; identify terminology decisions, layout, punctuation, mixed-script rules, and reading-time review. Use qualified bilingual/clinical review before final animation, then inspect synchronized exported tracks.
5. **Art-direction approval:** approve original character/environment model sheets, both hand orientations, prop/lighting/palette references, and a representative style frame. These remain review assets, not published content.
6. **Storyboard/animatic gate:** clinically and editorially review a timed animatic for shot intent, visibility, silent comprehension, and subtitle-safe placement. Resolve ambiguous contact before rigging/final animation.

### Acceptance evidence required to call the pilot technically ready

- A real editable Harmony/alternative application project that reopens on the production machine, with source artwork, character controls, corrections, and render settings retained.
- A genuine locally encoded silent H.264 MP4 at agreed resolution/frame rate; `ffprobe` evidence records dimensions, duration, frame rate, audio-stream absence, subtitle arrangement, codec, and exact file size.
- Separate editable French and Arabic subtitle assets synchronized to the actual clip. Frame-level/phone-width evidence proves Arabic glyph joining, reading order, punctuation, numbers, mixed-script text, contrast, timing, and no overlap with hands/diagrams.
- Full encoded playback inspected from beginning to end and sampled frames inspected in sequence. Review confirms stable character/environment, continuous natural wrist/finger articulation, legible sustained palm contact, motivated transition, no clipping/artifacts, and silent comprehension.
- Signed clinical/source and French/Arabic editorial review records tied to the exact media/version; unresolved feedback blocks “approved” status. Technical production alone never publishes content.
- An offline test in the eventual target playback environment and package-size measurement are prerequisites to later delivery/integration, not demonstrated by this report. Do not add a player or catalogue asset in this batch.

## Subtitle and silent-delivery policy

Use independent subtitle source files rather than a single burned-in localization. Keep French and Arabic cue timing independently editable. Use UTF-8; test the locally licensed IBM Plex font files in Harmony/Kdenlive/FFmpeg and the intended player. The existing FFmpeg build exposes libass, FriBidi, HarfBuzz, and FreeType, making it a suitable local shaping/render-test tool, but it does not prove a particular editor or Android player displays Arabic correctly.

Prefer separate locally bundled track assets at eventual app delivery if the approved player can reliably select them offline. Embedding selectable soft tracks in MP4 is an option only after verified Arabic metadata, muxing, and target-player support. Do not make hard-burned text the only master. Verify final MP4 has no audio stream. No narration, TTS, music, or audio-dependent instruction is in scope.

## Risks, unresolved decisions, and precise blocker

- The workstation lacks runnable animation and editing software; therefore no local production test, editable project, real prototype, subtitle rendering, or visual quality evidence exists.
- Although memory/storage are substantial, the integrated Radeon report falls below Blender's published recommended VRAM and CPU core reporting is internally inconsistent. A hardware/driver check and representative scene benchmark are needed before selecting Blender for production.
- Harmony is proprietary, requires a purchased subscription, and its activation requirements must be reconciled with production availability. Pricing is regional and may change.
- No artist/animator, clinical reviewer, FR/AR reviewers, current script, or approved visual design has been secured in this batch. The review inputs are prerequisites, not inferred commitments.
- No approval in the current research corpus resolves the user-directed video-library request against the offline package-size concern. Before integration, decision owners must reconcile the estimated 30–360 MB library range with app distribution, update, and offline requirements.
- The final Android player, locally bundled video asset route, subtitle selection behavior, playback error handling, and offline package footprint remain unqualified. This assessment intentionally makes no application changes.

**What must be supplied before the pilot can begin:** a verified production workstation and commercial license (or artist-qualified, hardware-tested open-source alternative); an experienced 2D character animator with original-artwork capability or paired illustrator; an evidence-confirmed movement-2 brief; named clinical and independent French/Arabic reviewers; and agreement to the package-size/product review gate. Until then, producing any clip would be a quality-bar compromise.

## Repository preservation and validation

| Check | Result |
|---|---|
| Repository / branch / HEAD before report | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`; `migration/aes-guardian`; `6613859de9978f0de6ad048cfd758fcd26a70a35` |
| Pre-existing worktree | 326 entries: 108 modified and 218 untracked. The worktree was already extensively dirty, including Android/Gradle state, application files, research/Academy reports, P16 assets, and the P15-A report. |
| P15-B report before work | Absent |
| Files changed by this batch | This single consolidated report only |
| Application, Academy, Android/Gradle, dependencies, media/subtitles | Not changed; no install, license activation, build, device operation, or publication |
| Existing FFmpeg/ffprobe | Version and available encoder/filter features queried successfully; no media generated |
| Candidate authoring applications | Not installed/runnable; no artistic production test possible |
| Automated tests | Not run; report-only batch with no source or test changes |
| Whitespace / Git preservation | `git diff --check` reported no whitespace defects and emitted two existing LF-to-CRLF notices for pre-existing source files. No staging, commit, fetch/pull, reset, clean, stash, checkout, or branch operation occurred. |

## External references

Official documentation/store pages consulted (accessed 8 December 2026):

- Toon Boom Harmony [plans and features](https://www.toonboom.com/products/harmony); [official US storefront and prices](https://shop.toonboom.com/en/products/harmony); [Harmony cut-out animation](https://docs.toonboom.com/help/harmony-22/premium/cut-out-animation/about-cut-out-animation.html); [paperless animation](https://docs.toonboom.com/help/harmony-25/advanced/paperless-animation/about-paperless-animation.html); [Harmony 25 system requirements](https://docs.toonboom.com/help/harmony-25/advanced/system-requirements/harmony-25.html).
- Blender [Grease Pencil animation manual](https://docs.blender.org/manual/en/latest/grease_pencil/animation/index.html); [armatures](https://docs.blender.org/manual/en/latest/animation/armatures/introduction.html); [hardware requirements](https://www.blender.org/download/requirements/); [license](https://www.blender.org/about/license/).
- Krita [animation manual](https://docs.krita.org/en/user_manual/animation.html); [render animation](https://docs.krita.org/en/reference_manual/render_animation.html); [download and requirements](https://krita.org/en/download/); [license](https://krita.org/en/about/license/).
- Inkscape [SVG capabilities](https://inkscape.org/develop/about-svg/); [artwork and license FAQ](https://inkscape.org/about/license/).
- Kdenlive [Windows installation](https://docs.kdenlive.org/en/getting_started/installation.html); [subtitle workflow](https://docs.kdenlive.org/en/effects_and_filters/subtitles.html); [proxy media](https://docs.kdenlive.org/en/project_and_asset_management/project_settings/proxy_settings.html); [license/introduction](https://docs.kdenlive.org/en/getting_started/introduction.html).
- Shotcut [features](https://www.shotcut.org/features/); [system FAQ](https://www.shotcut.org/FAQ/); [credits and component licenses](https://www.shotcut.org/credits/); [subtitle documentation](https://forum.shotcut.org/t/view-subtitles/45312).
- OpenToonz [project and licensing information](https://opentoonz.github.io/e/); [cut-out animation](https://opentoonz.readthedocs.io/en/latest/creating_cutout_animation.html); [Plastic tool](https://opentoonz.readthedocs.io/en/latest/create_animations_using_plastic_tool.html); [installer terms](https://opentoonz.github.io/e/download/opentoonz.html).
- FFmpeg [legal information](https://ffmpeg.org/legal.html).

## Handoff recommendation

P15-B supplies a practical toolchain choice and a testable pilot gate, but **does not clear the production blocker on this workstation**. Arrange the artist, review inputs, and a licensed/qualified production machine first. Then run one nonclinical pipeline/hand-off test, approve the clinical and bilingual brief and visual model sheets, and only then authorize the movement-2 pilot. Preserve the P15-A quality bar; do not begin P15-C, the three-video library, Academy integration, or publication under this report.
