# SANAD P25 — Image-Based Interactive Academy Quiz

## 1. Research and predecessor review

P25 implementation reconciled the approved P1/P25 hotspot decision with the live Academy architecture.

Consulted:

- Master synthesis, approved scope, roadmap and decision register.
- Master evidence, clinical-validation and publication-governance registers.
- Academy A1-A40 and A40 review package.
- Programmes II/III/IV.
- P07, P18, P19, P21, P22, P23, P28 and P03/P04/P05/P08/P09 reports.
- P16-A through P16-E and the P16-E integrated report.
- Overnight integration hardening report.

Programme I remains absent and was not reconstructed.

The P25 decision in the research programme establishes image hotspots as a high-value P1 visual activity. It requires source-bounded, accessible, mobile-friendly interaction and does not authorize clinical certification or PEP logic.

## 2. Live architecture findings

P25 uses the existing:

- Discriminated `AcademyActivity` union.
- `AcademyActivityRenderer` type switch.
- `ActivityShell` feedback and retry flow.
- Existing published-content and source-reference validation.
- P18 lesson/activity progress callbacks.
- P28 published-only practice filtering.
- Existing theme and localization infrastructure.
- React Native 48dp touch controls and accessible fallback.

No second learning engine or progress store was introduced.

## 3. P25 model

Added `image_hotspot` activity support with:

- Stable activity ID.
- Local bundled illustration URI.
- Localized prompt and instructions.
- Localized scene alternative text.
- Localized target labels.
- Circle and polygon normalized geometry.
- One or more correct targets.
- Correct and incorrect target feedback.
- Lifecycle status and review metadata.
- Source references.

Geometry uses normalized `0–1` coordinates. The renderer maps normalized positions to the local display dimensions.

Circle geometry includes center and radius. Polygon geometry includes at least three normalized points.

## 4. Validation rules

The model and validator enforce:

- Asset URI begins with `bundled://`.
- Alternative text exists in FR/EN/AR.
- At least one target exists.
- At least one correct target exists.
- Target IDs are unique and non-empty.
- Correct target IDs resolve to real targets.
- Correct/incorrect flags are consistent with `correctTargetIds`.
- Circle coordinates and radius are normalized.
- Polygon points are normalized and polygons have at least three points.
- Target labels and feedback are localized.
- Clinical status/review evidence follows normal Academy gates.

Invalid geometry fails validation and no arbitrary fallback target is inferred.

## 5. Asset and interaction implementation

P25 adds local hotspots for three under-review draft activities:

1. Palm-to-palm hand-rubbing zone.
2. Glove cuff-over-gown-sleeve relation.
3. Running-water-and-soap exposure cleaning zone.

Asset references:

- `bundled://academy/education/activities/image-hotspot/hand-rub-palm@v1`
- `bundled://academy/education/activities/image-hotspot/ppe-cuff@v1`
- `bundled://academy/education/activities/image-hotspot/exposure-wash@v1`

The illustration renderer uses the existing React Native SVG/theme stack. Hotspot overlays support selected and correct/incorrect outline states. Each question also provides an accessible radio-style target list as the no-gesture fallback.

The interaction includes:

- Tap selection.
- Immediate selection feedback.
- Submit/retry flow.
- Accessible target labels.
- 48dp fallback controls.
- Zoom/pan state guarded so selection is not dispatched during gesture movement.
- Hotspot hit testing with a 24dp practical touch fallback for small circles and polygon edges.

## 6. Publication and practice boundary

All three P25 activities remain `under_clinical_review`.

They are not linked to a published lesson and are excluded from:

- Published-only Academy loading.
- Published practice pools.
- Ordinary completed lesson progress.

No P25 activity creates scores, mastery, persistent history, streaks or XP.

No clinical fact is invented by P25. The P25 cases remain source-bounded by the existing WHO, CDC and Tunisian evidence records.

## 7. FR/EN/AR and RTL behavior

P25 prompt, instructions, target labels, scene descriptions and feedback are complete in FR/EN/AR.

RTL uses existing layout text direction. Clinical artwork remains anatomically unmirrored.

No P25 screen was translated or represented as clinically approved.

## 8. Actual render evidence

Browser-raster component previews were generated through the temporary P25 Academy Activity renderer export.

The browser adapter successfully captured the P25 Activity shell, prompt, instructions, localized fallback target list and 48dp controls.

Nested React Native SVG props were not reliably serialized by the Jest mock/HTML adapter, so the browser contact sheet cannot be claimed as a full native-svg hotspot overlay capture.

Artifacts:

- `docs/SANAD_P25_IMAGE_HOTSPOT_CONTACT_SHEET.png`
- `docs/SANAD_P25_RENDERED_ACTIVITIES/p25-activity-01-*.png`
- `docs/SANAD_P25_RENDERED_ACTIVITIES/p25-activity-02-*.png`
- `docs/SANAD_P25_RENDERED_ACTIVITIES/p25-activity-03-*.png`

Rendered variants include French 360, French 393, French dark 393 and Arabic RTL 393.

These are browser-raster previews, not native-device visual acceptance.

The P25 SVG hotspot overlay and touch hit-testing are implemented in React Native source and covered by normalized geometry tests; native pinch/zoom and physical-touch behavior remain pending device verification.

## 9. Tests added

P25 tests cover:

- Three draft hotspot activities.
- Under-review lifecycle.
- Local asset resolution.
- Normalized circle and polygon geometry.
- Invalid/missing target handling.
- 48dp practical hit fallback.
- Correct fallback target submission.
- Educational feedback callback.
- Published practice exclusion.
- P25 source/lifecycle validation.

Temporary P25 render-export code was removed after artifact generation.

## 10. Test results

| Check | P25 result |
|---|---:|
| P25 and neighboring Academy suites | 5 suites / 97 tests passed |
| Full Jest | 102 suites / 1,858 tests passed |
| TypeScript | Passed |
| ESLint | 0 errors / 375 warnings |
| `git diff --check` | Passed |

No tests were removed or excluded. The full-suite increase is from P25 hotspot, geometry and integration coverage plus the three P25 activities.

## 11. Repository preservation

Branch: `migration/aes-guardian`.

HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`.

Existing worktree changes, P16 predecessor artifacts, P25/P16 report files and Android/Gradle work were preserved.

No staging, commit, push, fetch, pull, reset, clean, stash, checkout, branch switch, dependency installation, native regeneration, APK build or APK installation was performed.

## 12. Remaining defects and limitations

1. **Clinical publication approval**
   - All P25 questions remain under clinical review.
   - Qualified source, clinical and bilingual review is required before publication.

2. **Native gesture verification**
   - Pinch, pan, touch selection and accidental-selection prevention require physical-device verification.

3. **Browser SVG serialization**
   - Jest mock serialization did not prove nested React Native SVG hotspot rendering in a browser.
   - Browser artifacts show the Activity shell and fallback controls, not a native-SVG hotspot overlay acceptance result.

4. **Zoom and pan**
   - Source-level scale/pan guards are implemented, but native gesture timing and coordinate behavior are not device-verified.

## 13. Recommended next step

P25 is implemented as a draft, unpublished interactive hotspot model with an accessible fallback and regression coverage.

The next step should be qualified clinical/editorial review of the three candidate questions and native-device hotspot gesture verification. Do not publish P25 or start P24 without separate approval.
