# SANAD Accessibility Font-Scaling Remediation Report

**Run date:** 2026-11-27  
**Disposition:** **PASS WITH LIMITATIONS** — the D-1 role-card heading/identifier clipping was corrected and verified on the Android emulator at 1.0×, 1.3×, and 2.0× in French, English, and Arabic. This is focused remediation verification, not overall/final Android acceptance.

## Repository baseline and preservation

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch: `migration/aes-guardian`
- HEAD: `490a302c3263c04d686ac85d0c96cc59220884ba`
- Initial `git status --porcelain=v2 --untracked-files=all`: **763 records**, captured before remediation.
- Final status: **794 records** — the same 763 baseline records/statuses plus 31 new untracked paths (30 evidence artifacts and this report). No baseline path was removed or changed in status; no files were staged or committed.
- The workspace screen and its test file were already modified before this remediation. Their pre-existing worktree status remained unchanged. The six pre-existing Gradle-cache status changes and prior acceptance evidence were preserved.
- The Gradle output APK was restored byte-for-byte from its pre-build backup: SHA-256 `840DB12C2B044E6A275DEEB74BC4D5AAB0BDDE90EEB6FCBE287C8E279C146349`.
- No dependency, lockfile, database/schema, or unrelated application changes were made. No Android build output was left in place as a substitute for the prior APK.

## Root cause and correction

The active-role heading and ID pill shared a horizontal row that did not wrap. At large font scale, their combined intrinsic width exceeded the available card width. The flex content also lacked a zero minimum width, preventing it from shrinking to the card's actual available width.

`AesGuardianWorkspaceScreen.tsx` now lets the heading/identifier row wrap, allows the role information and pill/text to shrink within their available width, and constrains the pill to the content width. The avatar aligns to the top as the content grows. The card remains naturally sized with no fixed height. Existing theme typography and font scaling are retained; no essential label is hidden or reduced. Existing shared row-direction and text-alignment helpers preserve RTL behavior.

## Files changed

Application/test files edited:

- `src\features\aes-guardian\screens\AesGuardianWorkspaceScreen.tsx`
- `src\features\aes-guardian\__tests__\workspace-screen.test.tsx`

New build/evidence/report artifacts:

- `evidence\SANAD_font_scaling_remediation_20261127T0910_debug.apk`
- Screenshots listed in the verification matrix below and in the repository-preservation section.
- `docs\SANAD_ACCESSIBILITY_FONT_SCALING_REMEDIATION_REPORT.md` (this report)

The 66-key static `AppIcon` registry, navigation, domain logic, and dependencies were not changed.

## Automated checks

| Check | Result |
|---|---|
| `npm test -- --runInBand src/features/aes-guardian/__tests__/workspace-screen.test.tsx` | **PASS — 23/23 tests** |
| `npm run typecheck` | **PASS** |
| `npx eslint src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx src/features/aes-guardian/__tests__/workspace-screen.test.tsx` | **PASS** |
| `git diff --check` | **PASS**; Git printed an existing LF-to-CRLF notice for `src/features/aes-guardian/prevention-date-format.ts` |

Focused tests cover long English/French role labels and a long synthetic identifier, wrapping/no fixed card height, shared Arabic/RTL row direction, and role switching at normal sizing. Jest checks component/style behavior; it does not calculate native glyph wrapping or prove native card dimensions. Native screenshot and accessibility-bound observations are reported separately below.

## Android build and device

- Build command: `.\gradlew.bat :app:assembleDebug --console=plain` (from `android`)
- Result: **BUILD SUCCESSFUL in 1m 25s**.
- Installed with `adb -s emulator-5554 install -r -t <APK>`; install succeeded and the app opened.
- Installed package: `com.sanad`, version `0.1.0`, version code `1`, min SDK `24`, target SDK `35`.
- Device: Android emulator `sdk_gphone16k_x86_64` / `emu64xa16k`, Android 16, API 36, 1220 × 2712 pixels, 480 dpi.
- APK: `evidence\SANAD_font_scaling_remediation_20261127T0910_debug.apk`
- Size: **148,331,453 bytes**
- File modified: **2026-11-27 08:21:02.584 UTC**
- SHA-256: `B5004D93D8D474E0E8EAB2939DC4EB7E6A7AC1ABC7B7A47C87D91B4F340FF6A6`

The Android build log recorded 39 JavaScript bundle warning lines (mostly globals supplied by the runtime, plus Reanimated/eval warnings) and four configuration validation warnings. They did not prevent the build or install. No dependency or toolchain upgrade was performed.

## Native font-scale and locale verification

All checks used the installed remediation APK and the exposed-professional demo workspace. For each combination, a top-of-workspace screenshot and a post-scroll screenshot were captured. The “top” view may show only the beginning of the role card because the page header and demo notice occupy the viewport; the scrolled view is used to assess the complete card.

| Android font scale | French | English | Arabic / RTL |
|---|---|---|---|
| **1.0×** | `evidence\SANAD_font_scaling_remediation_after_fr_1p0_top.png` and `_fr_1p0_scrolled.png` — card content remained within the card. | `evidence\SANAD_font_scaling_remediation_after_en_1p0_top.png` and `_en_1p0_scrolled.png` — card content remained within the card. | `evidence\SANAD_font_scaling_remediation_after_ar_1p0_top.png` and `_ar_1p0_scrolled.png` — RTL layout/order retained; card content remained within the card. |
| **1.3×** | `evidence\SANAD_font_scaling_remediation_after_fr_1p3_top.png` and `_fr_1p3_scrolled.png` — card content remained within the card. | `evidence\SANAD_font_scaling_remediation_after_en_1p3_top.png` and `_en_1p3_scrolled.png` — card content remained within the card. | `evidence\SANAD_font_scaling_remediation_after_ar_1p3_top.png` and `_ar_1p3_scrolled.png` — RTL layout/order retained; card content remained within the card. |
| **2.0×** | `evidence\SANAD_font_scaling_remediation_after_fr_2p0_top_verified.png` and `_fr_2p0_scrolled_verified.png` — heading and ID wrap onto separate lines without clipping or overlap. | `evidence\SANAD_font_scaling_remediation_after_en_2p0_top_verified.png` and `_en_2p0_scrolled_verified.png` — heading and identifier remain within the card after scrolling. | `evidence\SANAD_font_scaling_remediation_after_ar_2p0_top_verified.png` and `evidence\SANAD_font_scaling_remediation_after_ar_2p0_scrolled_verified_v2.png` — heading and ID retain RTL ordering and remain within the card after scrolling. |

At 2.0×, the Arabic scrolled accessibility bounds were: card `[48,543]-[1172,1101]`, heading `[518,594]-[941,702]`, and ID `[337,597]-[494,705]`. The heading and ID were separate, non-overlapping, and contained by the card. For French, the scrolled card was `[48,1383]-[1172,2145]`; its heading `[279,1434]-[1037,1542]` and ID `[291,1557]-[448,1665]` were on separate lines, fully within the card. The screenshot and bounds are native Android evidence; Jest is not the source of those geometry claims.

The original D-1 comparison images remain unchanged:

- `evidence\SANAD_final_acceptance_20261127T0822_emulator_font20_workspace.png`
- `evidence\SANAD_final_acceptance_20261127T0822_emulator_font20_workspace_scrolled.png`

Some exploratory 2.0× captures were produced before the locale/scroll position was reliably confirmed. They were retained and are not cited as verification. Specifically, non-`verified` 2.0× captures and the first Arabic `..._ar_2p0_scrolled_verified.png` are not evidence for the final matrix; the final Arabic scrolled evidence is the `_v2.png` file above.

## Repository-preservation comparison

The final status comparison had **no removals or status changes among the initial 763 records**. The only status additions are the following 30 evidence artifacts and this report:

```text
evidence\SANAD_font_scaling_remediation_20261127T0910_debug.apk
evidence\SANAD_font_scaling_remediation_after_2p0_current.png
evidence\SANAD_font_scaling_remediation_after_ar_1p0_scrolled.png
evidence\SANAD_font_scaling_remediation_after_ar_1p0_top.png
evidence\SANAD_font_scaling_remediation_after_ar_1p3_scrolled.png
evidence\SANAD_font_scaling_remediation_after_ar_1p3_top.png
evidence\SANAD_font_scaling_remediation_after_ar_2p0_position_candidate.png
evidence\SANAD_font_scaling_remediation_after_ar_2p0_scrolled.png
evidence\SANAD_font_scaling_remediation_after_ar_2p0_scrolled_candidate.png
evidence\SANAD_font_scaling_remediation_after_ar_2p0_scrolled_verified.png
evidence\SANAD_font_scaling_remediation_after_ar_2p0_scrolled_verified_v2.png
evidence\SANAD_font_scaling_remediation_after_ar_2p0_top.png
evidence\SANAD_font_scaling_remediation_after_ar_2p0_top_verified.png
evidence\SANAD_font_scaling_remediation_after_en_1.0_top.png
evidence\SANAD_font_scaling_remediation_after_en_1p0_scrolled.png
evidence\SANAD_font_scaling_remediation_after_en_1p0_top.png
evidence\SANAD_font_scaling_remediation_after_en_1p3_scrolled.png
evidence\SANAD_font_scaling_remediation_after_en_1p3_top.png
evidence\SANAD_font_scaling_remediation_after_en_2p0_scrolled.png
evidence\SANAD_font_scaling_remediation_after_en_2p0_scrolled_verified.png
evidence\SANAD_font_scaling_remediation_after_en_2p0_top.png
evidence\SANAD_font_scaling_remediation_after_en_2p0_top_verified.png
evidence\SANAD_font_scaling_remediation_after_fr_1p0_scrolled.png
evidence\SANAD_font_scaling_remediation_after_fr_1p0_top.png
evidence\SANAD_font_scaling_remediation_after_fr_1p3_scrolled.png
evidence\SANAD_font_scaling_remediation_after_fr_1p3_top.png
evidence\SANAD_font_scaling_remediation_after_fr_2p0_scrolled.png
evidence\SANAD_font_scaling_remediation_after_fr_2p0_scrolled_verified.png
evidence\SANAD_font_scaling_remediation_after_fr_2p0_top.png
evidence\SANAD_font_scaling_remediation_after_fr_2p0_top_verified.png
docs\SANAD_ACCESSIBILITY_FONT_SCALING_REMEDIATION_REPORT.md
```

## Remaining limitations

- Verification covered the specified workspace defect on one Android 16 emulator, not a physical handset or every screen/role.
- The 1.0× and 1.3× combinations were visually inspected in their captured native screenshots; exhaustive accessibility, font-scale, or device-density coverage was not performed.
- Automated tests establish responsive style rules and state behavior, not native text layout. Native Android screenshots and bounds provide the evidence for the tested device/configuration.
- This remediation does not complete the outstanding items from the final Android acceptance report and must not be interpreted as overall application acceptance.
- The emulator was returned to English, 1.0× font scale, and the exposed-professional demo workspace.
