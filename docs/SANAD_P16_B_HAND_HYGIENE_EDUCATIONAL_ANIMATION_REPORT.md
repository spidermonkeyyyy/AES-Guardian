# SANAD P16-B — Hand Hygiene Educational Animation

## Status and scope

**Disposition: implemented as an unpublished, clinically sensitive review candidate; not a learner-facing completed animation.** The visual and technical work is kept under `under_clinical_review`. No reviewer identity, approval date, publication evidence, local Tunisian procedure, or clinical sign-off is asserted. The production loader must continue to exclude it until all applicable review and asset gates pass.

The limited learning objective is to identify the six hand-rubbing movements numbered 2–7 in the WHO “How to handrub?” poster. This is not a complete hand-hygiene policy or a lesson about when to clean hands, choosing a product, product amount, handwashing, or duration. The WHO poster separately depicts product application and drying; those are outside this objective. The French National AES Guide includes hand hygiene among standard precautions but does not specify these movements. The WHO sequence is identified as WHO guidance, never as Tunisian institutional policy.

## Research materials consulted

Before source-code changes or content/artwork authoring, the P16-A report and current research authority were reviewed:

- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
- `docs/research/SANAD_Programme_IV_Master_Research_Report.md`
- Programme II batches 1–5, including the React Native/offline architecture and final integrated specification; Programme III batches 1–6, including clinical validation, bilingual content and privacy.
- Academy reports A1–A40, with particular attention to A8, A13, A17–A22, A24–A30, A32–A40 and the A40 frozen review package. Programme I remains absent and was not reconstructed.
- `docs/SANAD_P16_A_EDUCATIONAL_ANIMATION_FOUNDATION_REPORT.md` and the live P16-A types, validator, loader, renderer, asset registry, lesson reader, search index and tests.
- P03 theme, P04 accessibility, P05 keyboard, P07 glossary, P08 feedback, P18 progress, P19 search, P21 language, P22 Favorites, P23 visual glossary and P28 practice implementation reports.
- Existing Academy content/source registry, validation and publication lifecycle, visual registry and centralized FR/AR/EN localization.

The corpus contains no existing approved bilingual hand-hygiene sequence. P07 reports 28 glossary terms still in draft/under review and zero published glossary terms. P16-A likewise added no clinical animation content.

## Evidence and claim-to-scene mapping

| Source | Authority, date and locator | What it supports | Applicability and limitations |
|---|---|---|---|
| WHO, *How to handrub?*, technical poster | World Health Organization; poster dated 4 May 2009; one-page poster, numbered rubbing movements 2–7. Official record: <https://www.who.int/publications/m/item/how-to-handrub>. Poster PDF: <https://cdn.who.int/media/docs/default-source/patient-safety/how-to-handrub-poster.pdf?sfvrsn=9cb772e8_6&download=true>. Official record and poster image inspected 7 December 2026. | Supports the six visual actions described below. The poster separately states a 20–30 second overall procedure, applying a palmful, washing when visibly soiled, and drying. These additional claims are deliberately not taught in this animation. | Primary international WHO guidance for healthcare hand hygiene; it is not a Tunisian institutional protocol and does not establish local product availability, local indications, or facility procedure. No source disagreement about the six depicted movements was identified in the consulted SANAD material; local implementation and clinical suitability still require qualified review. |
| Ministère de la Santé Publique / DSSB / PNLS, *Guide National sur la Prévention et la Prise en Charge des Accidents d'Exposition au Sang* | Tunisia; 2025; p. 22, §8.3, “Précautions standards universelles”; local primary source record `source-guide-national-aes-2025`. | Supports only that hand hygiene is included among standard precautions. | Does not specify the hand-rubbing sequence, product, amount, indications, or duration in the cited section. It is not evidence for the WHO poster's detailed technique. |

| Scene | Exact point supported by WHO poster | Claim-to-scene mapping |
|---|---|---|
| `handrub-palms` | Poster movement 2: rub hands palm to palm. | French, English and Arabic text describe two contacting palms; all six scene records cite the WHO source ID `source-who-handrub-poster-2009`. |
| `handrub-dorsum` | Poster movement 3: right palm over left dorsum with interlaced fingers, then reverse. | The text describes palm-over-dorsum contact and changing hands. The vector shows one palm/dorsum pairing; the reciprocal pose is not yet a distinct visual state. |
| `handrub-interlaced` | Poster movement 4: palm to palm with fingers interlaced. | The text describes interlaced fingers; crossing vector strokes emphasize the contact area. Review must confirm the abstraction is unambiguous. |
| `handrub-backs` | Poster movement 5: backs of fingers to opposing palms with fingers interlocked. | The text describes bent/interlocked fingers; the vector adds a zig-zag contact cue. The precise hand posture remains a high-priority clinical/educational review item. |
| `handrub-thumbs` | Poster movement 6: rotational rubbing of each thumb clasped in the opposite palm. | The text describes enclosing and rotating each thumb; a circular cue highlights the target. Artwork does not yet present two separately verified reciprocal poses. |
| `handrub-fingertips` | Poster movement 7: rotational rubbing of clasped fingertips in the opposite palm, then reverse. | The text describes grouped fingertips and rotation; three contact markers and a circular cue emphasize the target. Artwork does not yet present two separately verified reciprocal poses. |

No scene includes a dose, product selection, clinical indication, handwashing step, duration, institutional instruction, or first-aid instruction.

## Learning objective and complete storyboard

**Objective:** After exploring the sequence, the learner can identify the six hand-rubbing movements depicted in the cited WHO poster. Viewing or replaying is not evidence of competence, retention, or behavior change.

The storyboard was finalized before the original vector artwork was authored. All scenes use the same pair of hands, proportions, outline/fill palette, neutral background and contact-highlight convention. No instructional text is drawn into the artwork. Scene transitions occur only on learner navigation; movement is restrained and manually controlled. Clinical illustrations remain in the same orientation in Arabic RTL.

| Order / source no. / ID | Exact learning point | Implemented pose and change from prior scene | Motion | FR label / explanation | AR label / explanation (draft) | Alternative text | Review status and ambiguity risk |
|---|---|---|---|---|---|---|---|
| 1 / 2 / `handrub-palms` | Palms contact each other. | Same pair of outline hands angles inward around a central contact highlight; the scene uses palm-side lines. | A dashed contact-direction path and a small arrow marker glide back and forth while explicitly started. | **Paume contre paume** — « Frotter les paumes l’une contre l’autre. » | **راحة مقابل راحة** — « فرك راحتَي اليدين إحداهما بالأخرى. » | FR: « Deux paumes se font face et frottent l’une contre l’autre. » AR: « راحتا اليدين متقابلتان وتفرك إحداهما الأخرى. » | Clinical/Arabic approval pending. Confirm the palm surfaces are clear at phone size. |
| 2 / 3 / `handrub-dorsum` | Palm over the back of the other hand, fingers interlaced; change hands. | Two hands overlap at center; one uses dorsal knuckle marks and the other palm lines. This pose follows the two inward-facing hands in scene 1. | A curved contact path and moving arrow marker. The reciprocal hand orientation is described in text but not shown as a second state. | **Paume sur le dos de l’autre main** — « Frotter une paume sur le dos de l’autre main, doigts entrelacés, puis changer de main. » | **راحة اليد على ظهر اليد الأخرى** — « فرك راحة يد على ظهر اليد الأخرى مع تشابك الأصابع، ثم تبديل اليدين. » | FR: « Une paume frotte le dos de l’autre main avec les doigts entrelacés. » AR: « راحة يد تفرك ظهر اليد الأخرى مع تشابك الأصابع. » | Clinical/Arabic approval pending. Reciprocal orientation and finger interlacing need review. |
| 3 / 4 / `handrub-interlaced` | Rub palm to palm with fingers interlaced. | Opposed hand outlines overlap; crossing strokes mark the central interlaced contact. | Dashed horizontal path and a manually controlled arrow marker. | **Paumes jointes, doigts entrelacés** — « Frotter les paumes l’une contre l’autre avec les doigts entrelacés. » | **الراحتان متقابلتان مع تشابك الأصابع** — « فرك راحتَي اليدين إحداهما بالأخرى مع تشابك الأصابع. » | FR: « Les paumes se font face; les doigts des deux mains sont entrelacés. » AR: « الراحتان متقابلتان وأصابع اليدين متشابكة. » | Clinical/Arabic approval pending. The crossing-stroke abstraction may not clearly depict true interlacing. |
| 4 / 5 / `handrub-backs` | Backs of fingers against the opposite palm, fingers interlocked. | Angled hands use one dorsal-marked outline and one palm-marked outline; paired zig-zag strokes indicate flexed finger contact. | Short back-and-forth directional cue; manual navigation controls pacing. | **Dos des doigts contre la paume opposée** — « Frotter le dos des doigts contre la paume opposée, doigts emboîtés. » | **ظهر الأصابع على راحة اليد المقابلة** — « فرك ظهور الأصابع على راحة اليد المقابلة مع تداخل الأصابع. » | FR: « Le dos des doigts pliés frotte contre la paume opposée. » AR: « ظهر الأصابع المثنية يفرك راحة اليد المقابلة. » | Highest visual ambiguity risk. The simplified vector does not yet prove the finger joints/locking are interpreted correctly. |
| 5 / 6 / `handrub-thumbs` | Rotational rubbing of each thumb, enclosed by the opposite palm. | The paired hand outlines rotate toward a central thumb-target ring. | Circular arrow cue and a small rotating arrow marker; no scene auto-advance. | **Friction rotative de chaque pouce** — « Entourer chaque pouce avec la paume opposée et le frotter par rotation. » | **فرك كل إبهام بحركة دورانية** — « إحاطة كل إبهام براحة اليد المقابلة وفركه بحركة دورانية. » | FR: « Une main entoure le pouce opposé et le frotte par rotation. » AR: « إحدى اليدين تحيط بإبهام اليد الأخرى وتفركه بحركة دورانية. » | Clinical/Arabic approval pending. The thumb target and reciprocal pose require reviewer confirmation. |
| 6 / 7 / `handrub-fingertips` | Rotational rubbing of grouped fingertips in the opposite palm. | Oblique hand outlines sit above a palm-target area; three contact dots identify fingertips. | Curved rotation cue and small moving marker; manual pacing remains available. | **Friction rotative des bouts des doigts** — « Frotter les bouts des doigts réunis dans la paume opposée, par rotation. » | **فرك أطراف الأصابع بحركة دورانية** — « فرك أطراف الأصابع مجتمعة في راحة اليد المقابلة بحركة دورانية. » | FR: « Les bouts des doigts réunis frottent par rotation dans la paume opposée. » AR: « أطراف الأصابع مجتمعة تفرك راحة اليد المقابلة بحركة دورانية. » | Clinical/Arabic approval pending. Validate dot placement, fingertip grouping and reciprocal side. |

The artwork currently animates the directional marker, not a fully articulated hand skeleton. Reciprocal hand orientations are not separately animated. This is an explicit review limitation, not a claim that the vector already teaches every contact detail.

## Clinical and language review status

- Animation and lesson lifecycle: `under_clinical_review`.
- Scene review status: pending for every scene; no clinical reviewer reference or approval evidence is recorded.
- FR/AR copy is an authored translation draft, not approved bilingual clinical text. English is included to satisfy the existing content model, not to imply review.
- Existing SANAD terminology supports “hygiène des mains” / “نظافة اليدين” and “lavage des mains” / “غسيل اليدين”; the exact Arabic rendering of “handrub” and the six instructions remains for reviewer confirmation.
- No local Tunisian procedure was found or invented. The animation identifies the external WHO source and must retain that boundary in any future published integration.
- Publication remains blocked pending a named Tunisian occupational-health physician or infectious-disease specialist; a qualified bilingual Arabic clinical reviewer; nursing-educational review/cognitive debrief; editorial review; and matching, version-specific publication evidence. No approval dates or identities are fabricated.

## Repository baseline and preservation

- Branch: `migration/aes-guardian`; HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`.
- Before edits, full Jest baseline: 101 suites / 1,840 tests passed.
- Baseline TypeScript: passed. ESLint: 0 errors / 375 warnings. `git diff --check`: passed.
- The worktree was already extensively modified, including Android/Gradle paths and generated/untracked work. Those paths and changes are preserved. No APK, Android build, dependency install, stage, commit, fetch, pull, reset, clean, stash, checkout, or branch switch was performed.

## P16-A implementation audit and P16-B technical changes

### Findings that required correction

1. P16-A’s timer advanced scene labels and images after a fixed interval; the learner could pause, but the display still imposed timed pacing. It did not animate the instructional movement within a scene.
2. The validator accepted any URI matching the bundle naming pattern; it did not confirm the component was actually registered. A published definition could therefore reach the missing-asset fallback.
3. Clinical approval was checked only at animation-level metadata. Scene-specific review state was not represented, and a published parent lesson did not require its animation definition version to match the lesson review version.
4. The fallback was appropriate for unavailable draft content but was not a sufficient publication control for a published clinical sequence.

### Changes made

- Replaced the fixed interval that advanced scene labels with explicit learner-controlled motion. The renderer now offers start, pause, resume, replay-from-first-scene, and previous/next navigation; there is no timed scene advance or autoplay. Replay restarts the motion cue, not the lesson.
- The scene’s bundled vector component animates only a short directional/contact marker with Reanimated; the hand pose remains static. Changing scenes stops/unmounts the prior scene, pause cancels its loop, app background pauses playback, and unmount cleanup cancels active animation work. Reduced motion removes the moving marker and leaves manual navigation available.
- Added six stable scene IDs and local asset references, all registered to one reusable, original `react-native-svg` component. It renders a consistent outlined pair of hands, theme-aware contact accents, interlacing/flexion/rotation cues and no localized text inside the artwork. Arabic changes UI/text direction only; the art is not mirrored.
- Added the sequence as `animation-hand-hygiene-rubbing-movements` and an associated supplementary lesson/objective under the draft prevention module, all at content version `0.1.0` and `under_clinical_review`. The supplementary lesson is listed separately from the module’s core lesson IDs, preserving the original 19-slot curriculum. Every scene carries the WHO source ID and an explicit pending clinical-review status. FR, EN and AR strings are present, with Arabic explicitly unapproved.
- Strengthened publication validation: all published scene assets must resolve from the local registry; approved clinical sequences require per-scene approval and evidence IDs, matching qualified clinical/Arabic reviewer references and version-specific publication evidence. Published parent module, lesson, animation section and animation versions must align. The published loader exposes only registered animations referenced by eligible published lessons.
- No P08 feedback component was reused. No dependency was added; the existing React Native, Reanimated and `react-native-svg` stack is used. Animation interaction does not call Academy progress or Favorites APIs and does not create an activity/completion event.

## Offline, artwork provenance, assets and performance

All artwork is original source-authored vector code in `src/features/academy/HandHygieneAnimationAssets.tsx`; the WHO poster informed the claims only and its artwork was not copied. The deterministic identifiers are in `hand-hygiene-asset-references.ts`. Each URI is registered in `educational-animation-assets.tsx` and selects a pose using the stable scene ID.

| Asset reference | Scene | Format and dimensions | Source size |
|---|---|---|---:|
| `bundled://academy/education/animations/hand-hygiene/handrub-palms@v1` | `handrub-palms` | Inline `react-native-svg`, `viewBox 0 0 320 210` | Shared source |
| `bundled://academy/education/animations/hand-hygiene/handrub-dorsum@v1` | `handrub-dorsum` | Inline `react-native-svg`, `viewBox 0 0 320 210` | Shared source |
| `bundled://academy/education/animations/hand-hygiene/handrub-interlaced@v1` | `handrub-interlaced` | Inline `react-native-svg`, `viewBox 0 0 320 210` | Shared source |
| `bundled://academy/education/animations/hand-hygiene/handrub-backs@v1` | `handrub-backs` | Inline `react-native-svg`, `viewBox 0 0 320 210` | Shared source |
| `bundled://academy/education/animations/hand-hygiene/handrub-thumbs@v1` | `handrub-thumbs` | Inline `react-native-svg`, `viewBox 0 0 320 210` | Shared source |
| `bundled://academy/education/animations/hand-hygiene/handrub-fingertips@v1` | `handrub-fingertips` | Inline `react-native-svg`, `viewBox 0 0 320 210` | Shared source |

The shared vector component source is 8,328 bytes; the URI registry is 583 bytes (8,911 source bytes total, before JavaScript bundling). There are no raster files, frame sequences, external images, sound files, remote URLs, network fetches or duplicate scene assets. These source sizes are not APK/bundle-size or runtime-memory measurements.

Each scene renders one SVG plus one optional animated arrow marker. Only the active scene is mounted; Reanimated’s repeated marker transition stops on pause, backgrounding, scene change or unmount. The missing-asset message remains a development fallback; publication validation rejects an unregistered reference rather than allowing a published sequence to look complete. Offline behavior is structural (bundled vector components and no network path) and covered by tests, not by device/network instrumentation.

Performance is not device-accepted. No APK, Android build, native profiling, low-end-device run, memory measurement or physical-device accessibility review was performed. Clinical/educational acceptance of the simplified hand shapes is also outstanding.

## Regression and final verification

Focused verification: **3 Academy suites / 80 tests passed**, including **20 P16-B animation/governance tests**. The wider regression protects published-only loading, Academy curriculum structure, lesson search/navigation, progress semantics and favorites/practice behavior.

| Check | Baseline before edits | Final |
|---|---:|---:|
| Full Jest | 101 suites / 1,840 tests passed | 101 suites / 1,845 tests passed |
| TypeScript (`npm run typecheck`) | Passed | Passed |
| ESLint (`npm run lint`) | 0 errors / 375 warnings | 0 errors / 375 warnings |
| `git diff --check` | Passed | Passed |

The five additional tests are the new P16-B test coverage. ESLint warning count is unchanged from baseline. Git reported existing LF/CRLF normalization notices for unrelated modified files; `git diff --check` returned success.

## Remaining blockers and exact P16-C next step

P16-B does not qualify as a finished learner-facing clinical animation until qualified reviewers approve the exact storyboard, vectors, FR/AR wording and lesson context. Next for P16-C: submit version `0.1.0` to a named Tunisian occupational-health/infectious-disease reviewer, a qualified Arabic/French clinical-language reviewer, and independent nursing-educational/editorial reviewers. Resolve the reciprocal-pose and interlacing ambiguities, record source-specific approval IDs for every scene, and update the content, vectors, review evidence and version together. Only after all clinical, Arabic, educational, editorial and technical gates align should the lesson be promoted and tested on target Android devices in FR/AR, RTL, reduced-motion, light/dark and offline conditions. Do not publish or describe this candidate as learner-ready before those gates pass.
