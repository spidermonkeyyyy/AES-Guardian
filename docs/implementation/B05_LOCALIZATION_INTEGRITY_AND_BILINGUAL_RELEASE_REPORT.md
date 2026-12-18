# SANAD B05 — Localization Integrity and Bilingual Release Implementation Report

**Programme:** SANAD Complete Implementation Programme  
**Batch:** B05  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Date:** 2026-12-14

## 1. Initial repository state

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Staged files: 0
- The worktree was already heavily modified and untracked.
- B03 deletions and B04/B13/B03 reports remained part of the live worktree.
- No branch switch, commit, reset, clean, stash or staging occurred during B05.

## 2. Research inspected

Inspected:

- SANAD master synthesis and approved scope.
- Owner decision register, P6-OQ-026 and CR-Q07 terminology records.
- B02 localization, RTL and Android audit.
- B02 repository architecture and route audit.
- B04 shared design-system report.
- B13 Academy locale enforcement and publication report.
- B03 route retirement and deletion-impact report.
- Evidence and validation registers.
- Academy compendium and available Programme II, III and IV material.

Programme I is absent and was not reconstructed.

## 3. Translation inventory

The live localization source is `src/localization/index.ts`.

Inventory:

- 1,338 French keys
- 1,338 English keys
- 1,338 Arabic keys
- French/Arabic key parity: 0 missing French keys and 0 missing Arabic keys
- No duplicate key declarations were detected in the three dictionaries
- English remains in the internal translation model for historical compatibility but is deferred from the release UI

The release locale model is now:

- French
- Arabic

English remains in `SUPPORTED_LOCALES` and translation data for deferred reuse, but is excluded from:

- Splash language controls
- Language-selection controls
- Profile release-language controls

## 4. Fallback architecture

Before B05:

- `t()` silently fell back to French.
- Unknown keys could return raw key strings.
- Notifications silently returned French or raw unknown keys.
- Clinical Arabic missing strings could become French clinical text.

After B05:

- `resolveTranslation()` distinguishes translation outcomes:
  - no fallback;
  - explicit French fallback for navigation;
  - neutral unavailable content.
- `tNavigation()` is reserved for navigation labels.
- `tInterface()` is reserved for ordinary interface text.
- `tClinical()` fails to neutral Arabic/French unavailable text.
- `tSafety()` fails to neutral unavailable text.
- `formatNotificationText()` never returns raw keys and uses neutral unavailable text for missing translations.
- Dynamic interpolation is handled by `t()` and notification formatting.

Navigation labels may use the approved explicit French fallback. Clinical, Academy, safety and ordinary missing content do not silently use French.

## 5. Clinical Arabic corrections

Three live defects were corrected without clinical publication approval:

### Wound squeezing

- Key: `nurse.urgent.doNotSqueeze`
- Arabic before: `تنبيه: لا تجعل الجرح ينزف.`
- Arabic after: `تنبيه: لا تعصر الجرح ولا تحاول إحداث النزف.`
- Status: `draft_pending_bilingual_clinical_review`

### Percutaneous exposure

- Key: `incident.exposure.percutaneous`
- Arabic after: `عن طريق الجلد`
- Legacy incorrect form `حادث جلدي` remains only as a disputed term in the terminology registry, not as live UI copy.
- Status: `draft_pending_bilingual_clinical_review`

### Serological examination

- Key: `glossary.term8.term`
- Arabic after: `الفحص المصلي (Sérologie)`
- Live Arabic guidance now consistently uses `الفحص المصلي` where the examination meaning is intended.
- Status: `draft_pending_bilingual_clinical_review`

No corrected string is marked approved or published. No reviewer or publication evidence was invented.

## 6. Canonical terminology registry

Added `src/localization/terminology.ts` with a small reviewable terminology mechanism.

CR-Q07:

- Disputed terms: `التصريح`, `البلاغ`
- Canonical form: unresolved / `null`
- Status: pending owner bilingual/clinical/institutional review

B05 does not choose one term because no owner decision established an approved canonical choice.

Additional draft clinical terminology records:

- Percutaneous: canonical draft form `عن طريق الجلد`
- Serology: canonical draft form `الفحص المصلي`

Both remain review-gated and are not publication approvals.

## 7. French and Arabic coverage

Confirmed:

- 1,338 keys in each locale dictionary
- French/Arabic parity
- Placeholder mismatch test added and passed
- English deferred from release UI
- Academy remains controlled by B13 `ACADEMY_RELEASE_LOCALES = ['fr', 'ar']`
- English Academy requests remain deferred by the existing loader

## 8. RTL and mixed text

Retained:

- `I18nManager.allowRTL`
- `resolveLayoutDirection`
- `getLayoutRowDirection`
- `getLayoutTextAlign`
- Arabic font and typography conventions
- Arabic form/input and status-badge behavior

The Splash and profile language controls now expose only the two release locales.

Component tests continue to verify:

- Arabic `row-reverse`
- Arabic `textAlign: right`
- Arabic `writingDirection: rtl`
- mixed Latin/Arabic text uses appropriate font and bidi handling

Native Android visual/bidi verification remains outside component-level Jest evidence.

## 9. Files modified

Production/localization files:

- `src/localization/index.ts`
- `src/localization/terminology.ts`
- `src/localization/demoNarratives.ts`
- `src/features/aes-guardian/screens/LanguageSelectionScreen.tsx`
- `src/features/aes-guardian/screens/AesGuardianProfileScreen.tsx`
- `src/features/aes-guardian/screens/SplashScreen.tsx`
- `src/features/aes-guardian/components/AesStatusBadge.tsx`
- `src/features/academy/modules.ts`

Tests:

- `src/localization/__tests__/b05-localization-integrity.test.ts`
- `src/features/aes-guardian/__tests__/notification-localization.test.ts`
- `src/features/aes-guardian/__tests__/onboarding-demo-entry.test.tsx`
- `src/features/academy/__tests__/readiness-audit.test.ts`

No database migration, Android native, package manifest or lockfile change was made by B05.

## 10. Tests added or updated

Added B05 integrity coverage for:

- release locale set;
- FR/AR key parity;
- missing clinical and safety Arabic fail-close;
- navigation-only French fallback;
- raw key/notification key prevention;
- clinical Arabic review flags;
- unresolved CR-Q07 registry;
- interpolation placeholder parity.

Updated:

- notification unknown/missing translation expectations;
- release-language UI expectations;
- readiness/audit serology and clinical terminology expectations;
- status-badge fallback behavior for unknown status values.

## 11. Test results

### Targeted

- B05 localization integrity
- notification localization
- bilingual typography
- onboarding/RTL
- Academy readiness

The focused localization suites passed, including 1640-test full-suite coverage after final correction.

### Complete Jest

`npm test -- --watchAll=false`

- **99 suites passed**
- **99 suites total**
- **1,640 tests passed**
- **1,640 tests total**
- **0 snapshots**
- **59.026 seconds**

### TypeScript

`npm run typecheck`

- Passed
- `tsc --noEmit` exited successfully

### ESLint

`npm run lint`

- **0 errors**
- **326 warnings**
- Exit succeeded

Warnings are existing repository-wide warnings; no lint error was introduced.

## 12. Remaining gaps

- English remains defined for historical and developer compatibility, but no release UI option exposes it.
- CR-Q07 canonical Arabic declaration terminology remains unresolved.
- Clinical Arabic correction publication remains blocked pending bilingual and clinical review.
- Native Android RTL/device testing remains unresolved.
- Obsolete translated strings should be removed only after a future complete retained-consumer audit.
- Placeholder interpolation is now tested, but some runtime templates may still need component-level interpolation coverage.

## 13. Clinical publication boundary

Preserved:

- no clinical lesson or protocol was published;
- no Arabic correction became approved release content;
- no reviewer, approval record or publication evidence was invented;
- Academy loader remains published-only;
- draft/under-review clinical content remains excluded.

## 14. B03 backlog preserved

No attempt was made to solve:

- exposed-professional coordination status integration;
- approved A-to-B care handoff;
- retained OH coordination/care-plan test restoration;
- institutional Admin/CAPA workflow restoration.

The deleted Admin/CAPA surfaces remain retired.

Pillar A lifecycle and institutional-submission findings remain deferred to their appropriate batches.

## 15. Repository preservation

Final state:

- Branch: `migration/aes-guardian`
- HEAD: `6613859de9978f0de6ad048cfd758fcd26a70a35`
- Staged: 0
- Modified tracked: 146
- Deleted tracked: 30
- Tracked changes: 176
- Untracked: 904

No migration 1–13 file was changed by B05.

No dependency, package, Android, APK, Gradle or emulator operation was performed.

Existing owner modifications were preserved.

## 16. Acceptance status

**B05 localization implementation:** **Accepted for component-level and repository regression evidence**.

**Release readiness:** **Not fully accepted for clinical Arabic publication** until the required bilingual and clinical review approvals exist.
