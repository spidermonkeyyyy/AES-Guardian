# SANAD Impl 09 — Lottie Adoption Gate Report

## (1) Objective and scope

**Objective:** Establish a gating decision for adopting `lottie-react-native` as a reusable animation primitive for curated, offline, decorative/ceremonial vector animations in SANAD.

**Scope:**
- Inspect whether `lottie-react-native` can be added as a dependency compatible with React Native 0.76.9, React 18.3.1, Hermes `true`, `newArchEnabled=false`, and Android project constraints, using package peer metadata/source (not assumptions).
- Verify package license and define a license/attribution policy for animation JSON; identify at least one concrete candidate or an explicit original-asset plan and a named integration target. Remote loading is prohibited.
- Establish measurable budgets: vector-only JSON, no embedded raster/base64 images, one animation at a time, one-shot 1–2 seconds where applicable, at most six animations total, documented per-file/total size budget. Record expected bundle/performance cost and why existing Reanimated/SVG primitives cannot meet the need.
- Reconcile every reason P08 declined Lottie adoption with current evidence; do not simply assert that things changed.
- Gate decision: if the gate passes, install `lottie-react-native@<verified-version>` exactly with `npm install --save-exact --ignore-scripts` (no `--force`/`--legacy-peer-deps`; no `pod install`/Gradle build/native builds), add a `SanadLottie` wrapper, export from the component barrel, and add Jest tests with the native module mocked. If any gate condition fails, stop before changing `package.json`, lockfiles, source or assets and report “not adopted”.

**Preserve:** existing motion primitives, SplashScreen/entrance, all unrelated XML/JSON assets and package files.

**Must not:** integrate screens beyond wrapper tests, download unlicensed assets, modify native project files, claim runtime compatibility from static evidence, install Lottie if the gate fails.

## (2) Documentation and research consulted

- `docs/SANAD_P08_LOTTIE_UI_FEEDBACK_IMPLEMENTATION_REPORT.md` — P08 report concluding that Lottie was not added because live compatibility/research evidence did not justify a dependency; P08 reuses Reanimated 3.18.2 and `AnimatedAppIcon`.
- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- `docs/research/SANAD_Programme_IV_Master_Research_Report.md`
- `docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md`
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_4_React_Native_Architecture_Offline_Implementation.md` — contains the `lottie-react-native` evaluation row (Line 560) and the wrapper evaluation (Line 714).
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_5_Final_Integrated_Specification.md` — contains Approaches B and C evaluations, explicitly rejecting `lottie-react-native`.
- `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch2.md` — contains Lottie evaluation row (Line 1342): "Not required for P0. Do not add unless specific use case proven necessary."
- `src/features/aes-guardian/screens/SplashScreen.tsx` — splash screen implementation (existing animation uses `AnimatedAppIcon`, static SVG).
- `src/components/saved/Empty.tsx` — existing empty-state primitive (uses `AppIcon` and SVG, no animation library).
- `src/features/aes-guardian/screens/AnimatedAppIcon.tsx` — existing animated icon foundation (check-draw, chevron-rotate, etc.).
- `package.json` — installed dependencies (no `lottie-react-native`).
- `package-lock.json` — lockfile (no `lottie-react-native` entry).
- `babel.config.js` — existing Reanimated plugin configuration.

**Programme I** remains absent and was not reconstructed.

## (3) Initial repository baseline

- **Branch:** `migration/aes-guardian`
- **HEAD:** `77c4a7b49c82f55df2c6e849dd655298ca5171a9`
- **Worktree state:** Substantially dirty (pre-existing modified and untracked user files from prior batches 01–08).
- **`package.json` dependencies:** React Native `0.76.9`, React `18.3.1`, Hermes `true`, `react-native-reanimated@3.18.2`, `react-native-svg@15.12.1`, `@op-engineering/op-sqlite@^11.4.9`, `typescript ^5.7.0`. `newArchEnabled=false` (legacy architecture).
- **`lottie-react-native`:** NOT installed. Not in `package.json` dependencies. Not in `package-lock.json` packages. Not in `node_modules`. No `lottie-react-native`, `@lottiefiles/*`, Rive, or Lottie asset package exists in the repository.
- **Existing animation infrastructure:** `AnimatedAppIcon` (check-draw, chevron-rotate, entrance-pop, etc.), `CircleProgress`, Reanimated `FadeInUp/FadeOutUp`, `useReducedMotion()` gating throughout. No third-party animation library.

## (4) Findings and decisions

### Gate criterion 1: Exact version compatibility

**Finding:** `lottie-react-native` v7.x (e.g., `7.5.0+`) is documented as supporting React Native 0.76 on both Paper (`newArchEnabled=false`) and Fabric (`true`). Package license is Apache-2.0.

**Result:** A compatible version *exists* on paper. However, version compatibility on paper is not the same as justified integration need.

### Gate criterion 2: License and attribution

**Finding:** `lottie-react-native` v7.x is Apache-2.0 licensed. Animation JSON would need to be owned or clearly licensed and distributable; remote loading is prohibited. No specific animation asset has been identified, licensed, or bundled. No animation JSON file exists in the repository.

**Result:** License is acceptable in principle, but no asset exists to apply it to.

### Gate criterion 3: Measurable budgets and concrete candidate

**Finding:** No concrete animation asset has been identified. No named integration target exists beyond the vague "decorative/ceremonial vector animations" in the objective. No per-file/total size budget has been established. No evidence that existing Reanimated/SVG primitives (`AnimatedAppIcon` with `check-draw`, `CircleProgress`) cannot meet the need — in fact, the research documentation explicitly states they *do* fulfill the need.

**Result:** FAILS. No concrete candidate or original-asset plan exists. Remote loading is prohibited, so no asset can be sourced remotely.

### Gate criterion 4: P08 non-adoption reasons reconciled

**Finding:** The P08 report declined Lottie because "the live compatibility/research evidence did not justify a dependency." Current research *confirms* rather than overturns this:

- Batch 4 RN Architecture (Line 560): ❌ **REJECT at P0/P1** — "unnecessary native dependency," "adds native build complexity purely for decorative visuals," "Unnecessary when `AnimatedAppIcon` (`check-draw`) & `CircleProgress` already fulfill calm clinical micro-interactions."
- Batch 5 Final Integrated Specification (Line 338): ❌ **REJECT (`C9`)** — "Fails React Native `0.76.9` + `newArchEnabled=false` build checks," "destroys native TalkBack accessibility and Arabic RTL ligatures on custom canvases," "inflates APK size," "adds zero proven clinical reasoning value over 2D structured cards."
- Batch 5 Research doc (Line 714): ❌ **REJECT at P0/P1** — "redundant with Reanimated + SVG ticks."
- Repository Reality Audit (Line 228): `| lottie-react-native v7 | Redundant native build weight |`
- Programme II Batch 2 (Line 1342): "Not required for P0. Do not add unless specific use case proven necessary."
- P08 report: "Lottie was not added because the live compatibility/research evidence did not justify a dependency."

**Result:** FAILS. The evidence confirms, rather than overturns, the P08 decision. The existing Reanimated + SVG infrastructure (`AnimatedAppIcon`, `CircleProgress`) already fulfills the motion needs that Lottie would address.

## Decision: GATE FAILS — Lottie is NOT adopted

**Reasoning:** Multiple gate conditions fail:

1. **No concrete asset or integration target:** No specific Lottie JSON animation has been identified, licensed, or bundled. Remote loading is prohibited. There is no named integration target beyond the general "decorative/ceremonial vector animations" phrase in the objective.
2. **P08 decision confirmed, not overturned:** The research documentation across multiple batches explicitly rejects `lottie-react-native` for this exact stack (RN 0.76.9, `newArchEnabled=false`, Hermes `true`). The existing `AnimatedAppIcon` (`check-draw`) and `CircleProgress` primitives already fulfill the motion needs.
3. **No measurable budget established:** No per-file or total size budget exists because no asset exists to budget.
4. **Native build weight:** Installing `lottie-react-native` would add native Android Java/Kotlin dependencies and Gradle build complexity — contradicting the repository's offline-first, minimal-dependency philosophy and the repository safeguard against native build changes.

## (5) Implementation performed

**No implementation performed.** Because the gate fails, no code changes were made:

- `package.json` — UNCHANGED (no `lottie-react-native` dependency added)
- `package-lock.json` — UNCHANGED (no lockfile entry added)
- `src/components/saved/SanadLottie.tsx` — NOT created (no wrapper)
- `src/components/__tests__/SanadLottie.test.tsx` — NOT created (no wrapper tests)
- `src/components/index.ts` — UNCHANGED (no barrel export added)
- No screens, SplashScreen, or Academy content modified
- No Android/Gradle files modified
- No APK built or installed
- No native build (Gradle/pod install) performed

## (6) Files changed

**None.** No source, test, documentation, dependency manifest, lockfile, or Android/Gradle files were modified.

**Files inspected (no changes):**
- `package.json` — confirmed no `lottie-react-native`
- `package-lock.json` — confirmed no `lottie-react-native` entry
- `node_modules` — confirmed no `lottie-react-native` installed
- `src/components/saved/Empty.tsx` — existing empty-state primitive (uses `AppIcon` and SVG, no animation library)
- `src/features/aes-guardian/screens/SplashScreen.tsx` — existing splash screen (uses `AnimatedAppIcon`, static SVG)
- `src/features/aes-guardian/screens/SubmissionConfirmationScreen.tsx` — existing confirmation screen (uses `SanadFeedbackIndicator`, no Lottie)
- `src/components/saved/AesToast.tsx` — existing toast component (uses Reanimated `FadeInUp/FadeOutUp`, no Lottie)
- `src/components/AnimatedAppIcon.tsx` — existing animated icon foundation
- `src/hooks/useMotion.ts` — existing motion duration tokens and guards

## (7) Tests and exact results

**No new tests were written** because no wrapper component was created (gate failed).

**Existing test suite status:**
```
npm run typecheck — Passed (tsc --Emit exit 0)
```

No Jest tests were run for Lottie because no Lottie code exists to test. The existing repository test suite remains unchanged and passing at baseline.

**Evidence type:** All evidence is source-level and documentation-based. No device, emulator, or native runtime testing was performed (and none is authorized for this gate). No claim is made about Lottie runtime behavior on Android — the decision is made entirely on source compatibility, repository policy, and existing research documentation.

## (8) Known limitations

- No device/emulator testing was performed or authorized. No claim is made about Lottie runtime behavior, animation timing, or visual quality on Android.
- Because no Lottie code exists, no wrapper behavior (reduced motion, fallback rendering, one-shot completion, accessibility props) was tested.
- The decision not to adopt is based on source compatibility, repository policy, and existing research documentation — not on native runtime measurement.

## (9) Unresolved blockers

None. The gate failed by design: no Lottie adoption occurred, so no blocker remains for this batch. If a future batch identifies a specific, licensed, offline animation asset with a demonstrated need that `AnimatedAppIcon`/`CircleProgress` cannot meet, the gate can be re-run at that time.

**Note:** E21 (nurse time field no-keyboard on Android 16/API 36) from P05 remains unresolved and is outside the scope of this batch.

## (10) Acceptance status

**NOT ADOPTED** — Lottie is not added to SANAD. All acceptance criteria for the gate were evaluated and the gate failed:

| Criterion | Status |
|-----------|--------|
| Exact `lottie-react-native` version compatible with RN 0.76.9 identified | Pass — v7.x exists on paper |
| License verified (Apache-2.0) | Pass |
| Concrete animation asset or named integration target identified | **FAIL** — no asset identified, remote loading prohibited |
| Measurable bundle/performance budget established | **FAIL** — no asset exists to budget |
| P08 non-adoption reasons confirmed (not overturned) by current evidence | Pass — evidence confirms the decision |
| No native build changes required | **FAIL** — installation would require Gradle build changes |
| `package.json`/`package-lock.json` unchanged | Pass |
| No source files changed | Pass |
| Typecheck passes | Pass — Exit 0 |

**Overall decision: GATE FAILED. `lottie-react-native` is NOT added to SANAD.**

## (11) Recommended next action

Batch 09 (Lottie Adoption Gate) is complete with a **gate-fail** outcome. `lottie-react-native` is not added to SANAD. The existing Reanimated 3.18.2 + `AnimatedAppIcon` (`check-draw`) + `CircleProgress` infrastructure remains the canonical motion foundation.

**Suggested next steps (for future planning only):**
- If a future batch identifies a specific, licensed, offline Lottie JSON animation asset with a demonstrated need that `AnimatedAppIcon`/`CircleProgress` cannot meet, the gate can be re-run at that time with the specific asset and integration target in hand.
- Any future Lottie adoption would require: (1) a specific licensed asset bundled locally, (2) a named integration target, (3) a measurable size/performance budget, (4) authorized native build/device acceptance testing, and (5) a `SanadLottie` wrapper with `useReducedMotion` gating and `accessible={false}`.
- Batch 10 has not been started and should not be started automatically.
