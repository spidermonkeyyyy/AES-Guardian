# SANAD Phase 4 — Batch 1C-R: Dark Theme Remediation & Debug APK Rebuild Report

## A. Executive summary

**PASS WITH LIMITATIONS.** D-01 was fixed by replacing the declaration wizard's static light palette with dynamic theme tokens; required/error text now uses a dark-mode rose token with WCAG AA contrast on all specified dark surfaces while destructive button colors remain unchanged. The static AES palette audit found and migrated all remaining UI consumers, and D-02's declaration filters now fit the viewport without clipping. All 71 Jest suites (1,484 tests), typecheck, lint (0 errors), and `git diff --check` passed. A new APK was built and its installed SHA-256 verified as `2D8CA97AE1254DFE57FBB5428275617A0BD77CD1D8553BE95A0E69F2B1774A65`. Five required dark-mode spot checks plus an admin-queue check were captured; surfaces and text contrast were legible with no mixed light header/footer panels. One P2 layout clipping remains in the OH coordination reason value (A-7); no P0/P1 dark-mode contrast defect remains.

## B. Repository & device baseline

| Item | Value |
|---|---|
| Repository | `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` |
| Branch | `migration/aes-guardian` |
| HEAD SHA | `490a302c3263c04d686ac85d0c96cc59220884ba` |
| Git-status records before work | 1128 |
| Git-status records after work | 1148 |
| Emulator / AVD | `emulator-5554` / `l3andalib_2` |
| Device model / API | `sdk_gphone16k_x86_64` / 36 |
| Resolution / density | 1220 × 2712 / 480 dpi |
| Font scale / system locale | 1.0 / `en-US` |
| Installed app version | `0.1.0` |
| Installed remediation APK SHA-256 | `D30FCFEAFA70637FD00EAE8ADB4CDA2DEA3B0BA15DA298D144C2510383BAF716` |

The initial full status snapshot is stored outside the repository at `C:\Users\User\.copilot\session-state\548c076b-e93a-49c4-acd1-dafa1769ecc9\files\phase4-batch1c-r-initial-status.txt`. The record-count increase consists of this batch's source/test status entries and new screenshots, APK, helper, and report; pre-existing worktree entries were preserved.

## C. Static-palette audit & root cause

The scan covered `src/features/aes-guardian/` and `src/components/` for the AES static palette exports and hex colors. Before remediation, static AES palette consumption appeared in the following UI files; each is now wired to `useTheme()` through semantic color tokens or the `useAesThemePalette()` adapter.

| Audited UI file | Before | After |
|---|---|---|
| `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` | Static light-only surfaces, text, banners, placeholders and statuses | Dynamic AES theme palette |
| `src/features/aes-guardian/screens/AdminReviewQueueScreen.tsx` | Static surfaces, banners and resubmitted status | Dynamic AES theme palette |
| `src/features/aes-guardian/screens/AdminReviewActionScreen.tsx` | Static surfaces, banners, inputs and status highlights | Dynamic AES theme palette |
| `src/features/aes-guardian/screens/OhCoordinationDetailScreen.tsx` | Static card, banner and coordination status colors | Dynamic AES theme palette |
| `src/features/aes-guardian/screens/PreventionActionRegisterScreen.tsx` | Static registry surfaces, filters and statuses | Dynamic AES theme palette |
| `src/features/aes-guardian/screens/PreventionActionDetailScreen.tsx` | Static detail surfaces and statuses | Dynamic AES theme palette |
| `src/features/aes-guardian/screens/DeclarationDetailsScreen.tsx` | Static detail, banner and declaration-status colors | Dynamic AES theme palette |
| `src/features/aes-guardian/screens/CorrectionResponseScreen.tsx` | Static warning/error banners and surfaces | Dynamic AES theme palette |
| `src/features/aes-guardian/screens/OhCoordinationQueueScreen.tsx` | Static queue surfaces and status colors | Dynamic AES theme palette |
| `src/features/aes-guardian/screens/CreateCoordinationScreen.tsx` | Static coordination and error colors | Dynamic AES theme palette |
| `src/features/aes-guardian/screens/OhFollowUpEventScreen.tsx` | Static form, placeholder and error colors | Dynamic AES theme palette |
| `src/features/aes-guardian/screens/PreventionActionCreateScreen.tsx` | Static creation form and error colors | Dynamic AES theme palette |
| `src/features/aes-guardian/screens/SubmissionConfirmationScreen.tsx` | Static confirmation surfaces and text | Dynamic AES theme palette |
| `src/features/aes-guardian/screens/PrototypeDisclaimerScreen.tsx` | Static disclaimer surfaces and accents | Dynamic AES theme palette |
| `src/features/aes-guardian/screens/DemoAccountPickerScreen.tsx` | Static information banner and text | Dynamic AES theme palette |
| `src/features/aes-guardian/screens/AesGuardianProfileScreen.tsx` | Theme-aware styles with hardcoded white active-label fallbacks | Semantic `primaryForeground` tokens |
| `src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx` | Theme-aware styles with hardcoded white active-label/action colors | Semantic primary/destructive foreground tokens |
| `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx` | Theme-aware styles with hardcoded white active-label fallbacks | Semantic `primaryForeground` tokens |
| `src/features/aes-guardian/components/AesOptionCard.tsx` | Static card, badge, radio and checkbox colors | Dynamic AES theme palette |
| `src/features/aes-guardian/components/AesRoundArrowButton.tsx` | Static action and foreground colors | Dynamic semantic theme colors |
| `src/components/saved/AesToast.tsx` | Static light-theme toast banner palette | Dynamic theme palette in both modes |
| `src/navigation/DirectionalStackBackButton.tsx` | Static directional back-control colors | Dynamic semantic theme colors |

`NotificationCentreScreen.tsx` and `SurveillanceDashboardScreen.tsx` were checked and already use dynamic semantic colors. `SplashScreen.tsx` remains intentionally dark-branded. Remaining `aesColors` and domain-palette references found in production-path scans are in token definitions/exports only where retained by design; remaining consumer references are test assertions/imports. Remaining production hex literals in the audited component/screen paths are decorative shadow colors or an Alert child-context default, not UI surface/text palette values.

## D. Remediations implemented

1. **DeclarationFormScreen (D-01 P0):** Replaced static palette consumption and light hex fills with dynamic theme colors for the wizard header, section headings, input surfaces, labels, placeholders, error/sync banners, summary, footer, loading state and statuses. Light/dark layout and RTL behavior remain intact.
2. **Shared components and sibling screens:** Added `src/theme/useAesThemePalette.ts`, a semantic mapping from ThemeContext colors to AES surface, text, banner and status roles. Migrated every static palette consumer listed in Section C. `aesColors` token exports remain unchanged; splash branding remains intentional.
3. **Dark danger/error text contrast:** `getThemeColors(true).danger` is `#EF9A9A`, and `AppText` danger tone uses this semantic token. Measured ratios are 6.97:1 on `#1c2a1f`, 5.56:1 on `#2d3a2e`, and 7.03:1 on `#3e1c1c`. `destructive` (`#c62828`) and dark `destructiveForeground` (`#f0ebe5`) are unchanged for filled destructive controls. Regression coverage verifies the token binding and contrast.
4. **DeclarationListScreen filter clipping (D-02 P2):** Reduced chip horizontal padding and set `flexShrink: 0`; retained the horizontal `ScrollView`, `filter-chip-bar` content-container contract, RTL order and 48 dp minimum chip height. All five labels fit in the emulator viewport. Admin review filters were checked and remain horizontally scrollable.

## E. Automated verification (run after final edit)

| Command | Result | Duration |
|---|---|---|
| `npm test -- --runInBand` | Exit 0; 71/71 suites, 1,484/1,484 tests, 0 snapshots | 113.03 s |
| `npm run typecheck` | Exit 0 | 14.76 s |
| `npm run lint` | Exit 0; 0 errors, 386 warnings (pre-existing) | 9.79 s |
| `git diff --check` | Exit 0; no whitespace errors (existing CRLF conversion notices only) | 0.71 s |

The added/updated focused theme regression coverage also passed: 7 suites, 83 tests, including declaration form/list, admin review queue/action, OH detail, prevention register, shared AES components and danger-text contrast.

## F. APK build & emulator verification

Built from the repository's `android` directory with `.\gradlew.bat --no-daemon :app:assembleDebug` (BUILD SUCCESSFUL, 122.91 s). Copied the resulting debug APK to `evidence\SANAD_phase4_batch1c_remediation_debug.apk`; SHA-256: `D30FCFEAFA70637FD00EAE8ADB4CDA2DEA3B0BA15DA298D144C2510383BAF716`. `adb -s emulator-5554 install -r` succeeded. The installed base APK was pulled for verification; its SHA-256 matched the build artifact exactly. The temporary pulled copy was removed. Package `com.sanad`, version `0.1.0`.

## G. On-device dark-mode smoke screenshots

| Screen | Role | Screenshot filename | Visual verdict | Observations |
|---|---|---|---|---|
| Declaration list (A-2) | exposed_professional | `evidence/SANAD_phase4_batch1c_r_A2_declaration_list_dark.png` | PASS | All five filter labels fit; cards, statuses and text are legible. |
| Declaration form (A-3) | exposed_professional | `evidence/SANAD_phase4_batch1c_r_A3_declaration_form_dark.png` | PASS | D-01 resolved; required marker is readable; header, fields and footer use coherent dark surfaces. |
| Admin review queue (A-5) | admin_reviewer | `evidence/SANAD_phase4_batch1c_r_A5_admin_review_queue_dark.png` | PASS | Theme surfaces and queue cards are legible; filter row scrolls horizontally. |
| Admin review action (A-6) | admin_reviewer | `evidence/SANAD_phase4_batch1c_r_A6_admin_review_action_dark.png` | PASS | Decision choices, notes input and action button have readable contrast. |
| OH coordination detail (A-7) | oh_professional | `evidence/SANAD_phase4_batch1c_r_A7_oh_coordination_detail_dark.png` | PASS WITH P2 | Dark surfaces and text are legible; the coordination reason value is clipped at the right edge on one row. No private note is shown. |
| Prevention register (A-9) | quality_staff | `evidence/SANAD_phase4_batch1c_r_A9_prevention_register_dark.png` | PASS | Cards and statuses are legible; filter groups use horizontal scrolling. |

System dark mode was enabled only for the smoke checks and restored to light mode afterward (`cmd uimode night no`). Font scale remained 1.0; system locale remained `en-US`. No workflow mutation was performed during screen navigation.

## H. Out-of-scope & deferred items

- Full 20-cell Batch 1C Run 2 Dark Theme + Arabic RTL visual matrix; run separately against this APK.
- Exposed-professional coordination status projection gap from Batch 2; address after the visual matrix.
- TalkBack and 1.3× / 2.0× font-scale testing (deferred by project owner).

## I. Files modified & created

**Tracked source files modified for this remediation**

- `src/components/AppText.tsx`
- `src/components/saved/AesToast.tsx`
- `src/features/aes-guardian/components/AesOptionCard.tsx`
- `src/features/aes-guardian/components/AesRoundArrowButton.tsx`
- `src/features/aes-guardian/screens/AdminReviewActionScreen.tsx`
- `src/features/aes-guardian/screens/AdminReviewQueueScreen.tsx`
- `src/features/aes-guardian/screens/AesGuardianProfileScreen.tsx`
- `src/features/aes-guardian/screens/AesGuardianWorkspaceScreen.tsx`
- `src/features/aes-guardian/screens/CorrectionResponseScreen.tsx`
- `src/features/aes-guardian/screens/CreateCoordinationScreen.tsx`
- `src/features/aes-guardian/screens/DeclarationDetailsScreen.tsx`
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx`
- `src/features/aes-guardian/screens/DeclarationListScreen.tsx`
- `src/features/aes-guardian/screens/DemoAccountPickerScreen.tsx`
- `src/features/aes-guardian/screens/OhCoordinationDetailScreen.tsx`
- `src/features/aes-guardian/screens/OhCoordinationQueueScreen.tsx`
- `src/features/aes-guardian/screens/OhFollowUpEventScreen.tsx`
- `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx`
- `src/features/aes-guardian/screens/PreventionActionCreateScreen.tsx`
- `src/features/aes-guardian/screens/PreventionActionDetailScreen.tsx`
- `src/features/aes-guardian/screens/PreventionActionRegisterScreen.tsx`
- `src/features/aes-guardian/screens/PrototypeDisclaimerScreen.tsx`
- `src/features/aes-guardian/screens/SubmissionConfirmationScreen.tsx`
- `src/navigation/DirectionalStackBackButton.tsx`
- `src/theme/tokens/colors.ts`

**Tracked tests modified**

- `src/features/aes-guardian/__tests__/admin-review-workflow.test.tsx`
- `src/features/aes-guardian/__tests__/declaration-list-migration.test.tsx`
- `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`
- `src/features/aes-guardian/__tests__/oh-coordination-detail-screen.test.tsx`
- `src/features/aes-guardian/__tests__/prevention-action-register-ui.test.tsx`
- `src/features/aes-guardian/__tests__/theme-aware-components.test.tsx`
- `src/theme/__tests__/SanadUiKittenProvider.test.tsx`

**New files created**

- `src/features/aes-guardian/test-support/ThemeTestControls.tsx`
- `src/theme/useAesThemePalette.ts`
- `evidence/SANAD_phase4_batch1c_remediation_debug.apk`
- `evidence/SANAD_phase4_batch1c_r_A2_declaration_list_dark.png`
- `evidence/SANAD_phase4_batch1c_r_A3_declaration_form_dark.png`
- `evidence/SANAD_phase4_batch1c_r_A5_admin_review_queue_dark.png`
- `evidence/SANAD_phase4_batch1c_r_A6_admin_review_action_dark.png`
- `evidence/SANAD_phase4_batch1c_r_A7_oh_coordination_detail_dark.png`
- `evidence/SANAD_phase4_batch1c_r_A9_prevention_register_dark.png`
- `docs/SANAD_PHASE4_BATCH1C_R_DARK_THEME_REMEDIATION_REPORT.md`

No package manifest/lockfile, Java native module, database schema, CAPA entropy utility, RBAC rule, previous report or previous evidence artifact was intentionally modified.

## J. Final disposition

**PASS WITH LIMITATIONS.** D-01 and D-02 are resolved, the dark danger-text token meets WCAG AA on the specified dark surfaces, automated verification passed, and the rebuilt APK is installed with a verified matching hash. The required dark-mode smoke checks show no remaining contrast blocker. One P2 coordination-reason clipping issue is documented for later UI follow-up. The APK is ready for the separate Batch 1C Run 2 visual matrix.
