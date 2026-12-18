# SANAD — A4: Academy Source Registry, Metadata & Schema Reconciliation Report

**Batch:** A4 (Academy Source Registry, Metadata & Schema Reconciliation)  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Audit / Execution Date:** 2026-12-11  
**Final Disposition:** **ACCEPTED (Source Level)** — Schema normalization, bibliographic discrepancy tracking, claim-to-source per-locator traceability, review-package reconciliation, reader-card URL hardening, and A4 regression tests are complete. Android APK builds, Gradle tasks, and native runtime checks remain deferred until the end of the SANAD programme.

---

## 1. Executive Summary and Disposition

Batch A4 audited and reconciled the live SANAD Academy source registry, claim-to-source mappings, lesson review packages, and supporting TypeScript validation without manufacturing bibliographic evidence, weakening security checks, editing clinical wording, or altering publication statuses.

### Key Outcomes

1. **Normalized Source Registry Schema (`src/features/academy/types.ts`):** Added explicit distinction between verified metadata, undated primary artifacts (`undated_primary_artifact`), unlinked reserve records (`unlinked_reserve`), retrieval provenance (`retrievalStatus`), structured bibliographic discrepancies (`bibliographicDiscrepancy`), per-source claim locators (`sourceLocators`), claim clinical sensitivity tags (`clinicalSensitivity`), and review-package alignment fields (`contentVersion`, `sourceIds`).
2. **Baraketi DOI Discrepancy Preserved as Explicitly Unresolved (`source-baraketi-2026`):** Investigated `10.1016/j.ajic.2025.09.020` versus `10.1016/j.ajic.2026.10.021` under `PMID 42962767` across repository docs, source code, tests, and web search. Neither search snippet nor secondary record sufficed to establish a canonical DOI, so canonical `doi` remains intentionally omitted and guarded by validation while both recorded variants are preserved inside `bibliographicDiscrepancy` (`status: 'unresolved_conflict'`) and `limitations`.
3. **Per-Source Claim Traceability & Review-Package Reconciliation (`src/features/academy/modules.ts`):** All 16 `claimSourceMappings` now carry explicit `clinicalSensitivity` and 1:1 `sourceLocators` identifying support per source (separating verified national Guide locators from secondary-record scope on `claim-aes-fluids-risk` and `claim-professional-follow-up-boundary`). All 16 `lessonReviewPackages` now carry verified `contentVersion` and `sourceIds` synchronized with their parent lessons.
4. **Structural Repairs Without Content Authoring (`src/features/academy/modules.ts`, `AcademyLessonReaderScreen.tsx`):** Added missing `curriculumScope: 'core'` to the 3 Module 1 core lessons (`lesson-aes-fluids-and-risk`, `lesson-aes-exposure-and-reporting`, `lesson-aes-routes-categories`), restored parent `review` metadata on `lesson-immediate-exposure-response` and `lesson-p14-reporting-and-prevention-scenario` matching their sections/objectives, tagged the 3 unreferenced historical study records (`source-braiki-2019`, `source-tlili-aouicha-2020`, `source-tlili-aouicha-2022`) as `unlinked_reserve`, and replaced the regex URL check in `AcademySourceCard` with A1's Hermes-safe `isValidHttpsUrl`.
5. **Strengthened Validation & Read-Only Registry Audit (`src/features/academy/validation.ts`):** Added DOI syntax/uniqueness rules, conflict guard prohibiting a canonical `doi` when `bibliographicDiscrepancy` marks `'doi'` as `'unresolved_conflict'`, PMID format validation, `sourceLocators` 1:1 checks, guard against marking pure secondary-record claims `'verified'`, duplicate review-package and `contentVersion` mismatch guards, case-insensitive SHA-256 comparison helpers (`normalizeArtifactSha256`, `doesArtifactSha256Match`), and pure read-only `getAcademySourceRegistryAudit(pack)`.
6. **Non-Publication & Governance Preserved:** Published Academy content remains strictly `lesson-active-retrieval` (`1` published, `10` `under_clinical_review`, `9` `draft`). All clinical approval statuses, wordings, and the 3 M1 `contentCategory: 'educational'` / `clinicalSensitivity: 'clinical_sensitive'` boundary items were preserved untouched and surfaced via `getAcademySourceRegistryAudit`.

---

## 2. Required Documents Consulted and Unavailable Documents

### Consulted Repository Materials

- [sanad-prompt-standard SKILL.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/.agents/skills/sanad-prompt-standard/SKILL.md)
- [SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md)
- [SANAD_A1_ACADEMY_RUNTIME_UNBLOCK_IMPLEMENTATION_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A1_ACADEMY_RUNTIME_UNBLOCK_IMPLEMENTATION_REPORT.md)
- [SANAD_A2_ACADEMY_UX_HIERARCHY_NAVIGATION_IMPLEMENTATION_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A2_ACADEMY_UX_HIERARCHY_NAVIGATION_IMPLEMENTATION_REPORT.md)
- Master synthesis and decision registers (`docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`, `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`, `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`, `docs/SANAD_BATCH_01_PRODUCT_DECISION_AND_ARCHITECTURE_REGISTER.md`)
- [SANAD_Academy_Complete_Learning_Engine_Compendium.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md)
- Evidence and clinical batch records (`docs/evidence/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`, `docs/research/programme-iii/SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md`, Programme III Batch 4 DOI notes)
- Academy batch reports (`SANAD_ACADEMY_BATCH_5_SCHEMA_VALIDATION_REPORT.md`, `SANAD_ACADEMY_BATCH_11_REFERENCES_REPORT.md`, `SANAD_ACADEMY_BATCH_A8_...md`, `A12`, `A14`, `A18`, `A19`, `A20`, `A21`, `A31`, `A40`)
- Live Academy source & tests (`src/features/academy/types.ts`, `validation.ts`, `modules.ts`, `screens/AcademyLessonReaderScreen.tsx`, `screens/AcademyGlossaryScreen.tsx`, `screens/AcademyPracticeScreen.tsx`, `screens/AcademySearchScreen.tsx`, `search-index.ts`, `preview.ts`, `activities/FeedbackDetails.tsx`, `components/AcademyEducationalAnimationRenderer.tsx`, `index.ts`, `__tests__/academy-content.test.ts`)

### Unavailable Documents (Not Reconstructed)

- **Research Programme I (`programme-i`)** remains absent from `docs/`, consistent with A0, A1, and A2 findings. No contents were invented or reconstructed.
- Full-text primary artifacts for journal articles (`source-roediger-butler-2011`, `source-braiki-2019`, `source-tlili-aouicha-2020`, `source-tlili-aouicha-2022`, `source-baraketi-2026`) and WHO/CDC external posters are not locally archived in `docs/evidence/sources/` (only the 3 local PDFs under `docs/evidence/sources/a8/` and `docs/evidence/sources/a20/` are archived on disk).

---

## 3. Repository Baseline and Final Status

All counts below were observed directly from `git status --porcelain=v1 -uall` on `migration/aes-guardian` at `HEAD` `6613859de9978f0de6ad048cfd758fcd26a70a35`.

| Metric | Pre-A4 Baseline | Post-A4 Final | Delta Explained |
| --- | --- | --- | --- |
| Active Branch | `migration/aes-guardian` | `migration/aes-guardian` | Unchanged |
| `HEAD` Commit | `6613859de9978f0de6ad048cfd758fcd26a70a35` | `6613859de9978f0de6ad048cfd758fcd26a70a35` | Unchanged (no commits/resets) |
| Total Porcelain Entries | `1,017` | `1,018` | `+1` untracked A4 report file |
| Staged Entries | `0` | `0` | Nothing staged |
| Unstaged Tracked Modified (` M`) | `154` | `154` | All 5 A4 code/test files were already ` M` pre-A4 |
| Unstaged Tracked Deleted (` D`) | `1` | `1` | Pre-existing `sanad-welcome-illustration.png` deletion preserved |
| Untracked (`??`) | `862` | `863` | `+1` (`docs/SANAD_A4_ACADEMY_SOURCE_REGISTRY_METADATA_SCHEMA_RECONCILIATION_REPORT.md`) |

All 5 source/test files edited in A4 were already dirty (` M`) before A4 began:
- ` M src/features/academy/types.ts` (cumulative vs `HEAD`: `164 ins, 1 del`; A4-owned: `+44 / -0` lines)
- ` M src/features/academy/validation.ts` (cumulative vs `HEAD`: `1,052 ins, 14 del`; A4-owned: `+464 / -46` lines)
- ` M src/features/academy/modules.ts` (cumulative vs `HEAD`: `6,386 ins, 25 del`; A4-owned: `+262 / -12` lines)
- ` M src/features/academy/screens/AcademyLessonReaderScreen.tsx` (cumulative vs `HEAD`: `352 ins, 46 del`; A4-owned: `+2 / -1` lines)
- ` M src/features/academy/__tests__/academy-content.test.ts` (cumulative vs `HEAD`: `1,658 ins, 34 del`; A4-owned: `+171 / -2` lines)

---

## 4. Preservation Confirmation

Verified intact after A4 completion:
- **10 tracked `android/.gradle/` cache files:** Preserved untouched (`GRADLE_COUNT=10` matching baseline; zero Gradle builds or cleanup run).
- **Pre-existing deletion (` D src/assets/images/welcome/sanad-welcome-illustration.png`):** Preserved intact.
- **`package.json` and `package-lock.json`:** Pre-existing ` M` states preserved without dependency changes or installs.
- **No Git state mutations:** Zero staging, committing, pushing, fetching, pulling, stashing, resetting, or branch switching performed.
- **No Android execution:** Zero Gradle commands, APK builds, ADB runs, emulator boots, or device checks executed.
- **A1 & A2 protections preserved:** Hermes-safe `isValidHttpsUrl` implementation in `validation.ts`, safe async Academy wrappers, `supplementaryLessonIds` filtering, `academyRevision` public route access, landing hierarchy gating, glossary disambiguation, Arabic hamza header layout, and `AcademyFavoritesScreen` header parity all remain intact.

---

## 5. Before-State Source Registry Inventory and Counts

Live inspection of `src/features/academy/modules.ts` verified the following exact live pack counts (contrasted with historical notes):

| Collection | Live Count | Notes / Status Breakdown |
| --- | --- | --- |
| `modules` | `5` | `0` published, `5` under_clinical_review |
| `lessons` | `20` | `1` published (`lesson-active-retrieval`), `10` under_clinical_review, `9` draft; `12` core (`9` implemented + `3` M1 core lessons that lacked `curriculumScope`), `8` supplementary |
| `objectives` | `20` | `1` published (`objective-active-retrieval`), `19` non-published |
| `activities` | `27` | Includes `3` orphaned P25 `image_hotspot` activities kept untouched |
| `glossaryTerms` | `28` | `14` clinical (`under_clinical_review`), `14` educational (`draft`) |
| `educationalAnimations` | `3` | All `3` remain non-published (`under_clinical_review` / `draft`) |
| `sourceReferences` | `11` | `0` duplicate IDs, `0` dangling references across pack; `3` unreferenced by live curriculum (`braiki-2019`, `tlili-2020`, `tlili-2022`) |
| `claimSourceMappings` | `16` | `15` marked `'verified'`, `1` marked `'secondary_record'` (`claim-aes-fluids-risk`); pre-A4 lacked per-source `sourceLocators` and `clinicalSensitivity` |
| `lessonReviewPackages` | `16` | `12` core + `4` clinical supplementary; pre-A4 lacked `contentVersion` and `sourceIds` |
| `supplementaryLessonIds` | `5` | `lesson-active-retrieval` (only published one), `lesson-p14-reporting-and-prevention-scenario`, `lesson-immediate-exposure-response`, `lesson-hand-hygiene-rubbing-movements`, `lesson-ppe-donning-doffing-cdc-example-1` |
| Archived Local PDFs | `3` | All 3 SHA-256 hashes verified byte-for-byte against files under `docs/evidence/sources/a8/` and `a20/` |

---

## 6. Source Metadata Schema Before / After

### Before A4 (`types.ts`)
- `SourceReference` lacked explicit distinction between an undated primary document (`publicationDate?: string` omitted on CDC PPE poster) and an unverified date, lacked explicit retrieval classification (`archived_local_artifact` vs `verified_metadata_online` vs `reported_url_only`), lacked `publisherOrJournal`, `editionOrVersion`, `language`, `doi`, `pmid`, `registryUsageStatus`, and structured `bibliographicDiscrepancy` conflict records.
- `ClaimSourceMapping` carried only a single aggregate `locator` string and single aggregate `status`, hiding mixed evidence quality on multi-source claims (e.g., Tunisian National Guide + Baraketi).
- `AcademyLessonReviewPackage` lacked `contentVersion` and `sourceIds`, preventing automated drift detection against `lesson.review.version` and lesson source citations.

### After A4 (`types.ts`)
- Added union types:
  - `SourcePublicationDateStatus`: `'verified' | 'undated_primary_artifact' | 'unknown'`
  - `SourceRetrievalStatus`: `'archived_local_artifact' | 'verified_metadata_online' | 'reported_url_only' | 'unverified'`
  - `SourceRegistryUsageStatus`: `'active_lesson_evidence' | 'unlinked_reserve'`
- Added `SourceBibliographicDiscrepancy` (`field`, `status`, `recordedValues`, `summary`, `requiredEvidence`).
- Extended `SourceReference` with optional normalized metadata fields (`publisherOrJournal`, `editionOrVersion`, `language`, `publicationDateStatus`, `doi`, `pmid`, `retrievalStatus`, `registryUsageStatus`, `bibliographicDiscrepancy`).
- Added `ClaimSourceLocator` and extended `ClaimSourceMapping` with optional `sourceLocators`, `clinicalSensitivity`, and `unresolvedReason`.
- Extended `AcademyLessonReviewPackage` with optional `contentVersion` and `sourceIds`.

---

## 7. Complete Source ID Inventory

| Source ID | Title & Publisher/Body | Classification / Provenance | Pub Date / Status | DOI / PMID & Local Archive | Usage Status | Verification & Discrepancy |
| --- | --- | --- | --- | --- | --- | --- |
| `source-who-handrub-poster-2009` | *How to handrub?* (WHO) | `guideline` / `international_official_guidance` | `2009-05-04` (`verified`) | None / Online URL | `active_lesson_evidence` | `verified_primary_artifact` (`verified_metadata_online`) |
| `source-cdc-ppe-sequence` | *Sequence for Putting On and Removing PPE* (CDC, `CS250672-E`) | `guideline` / `international_official_guidance` | Omitted (`undated_primary_artifact`) | None / Online PDF URL | `active_lesson_evidence` | `verified_primary_artifact` (`verified_metadata_online`); PDF metadata dates cited in `sectionOrPage` |
| `source-roediger-butler-2011` | *The critical role of retrieval practice in long-term retention* (*Trends in Cognitive Sciences*, 15(1)) | `primary_study` / `peer_reviewed_research` | `2011` (`verified`) | DOI `10.1016/j.tics.2010.09.003` / No local PDF | `active_lesson_evidence` | `verified_secondary_record`; **`metadata_tension`** recorded (`primary_study` vs secondary verification) |
| `source-guide-national-aes-2025` | *Guide National sur la Prévention et la Prise en Charge des AES* (MSP / DSSB / PNLS) | `guideline` / `tunisian_official_guidance` | `2025` (`verified`) | Local PDF `guide-national-aes-tunisie-2025.pdf` (SHA-256 verified) | `active_lesson_evidence` | `verified_primary_artifact` (`archived_local_artifact`) |
| `source-who-post-exposure-prophylaxis-2024` | *Guidelines for HIV post-exposure prophylaxis* (WHO, ISBN `978-92-4-009513-7`) | `guideline` / `international_official_guidance` | `2024-07-22` (`verified`) | None / Online URL | `active_lesson_evidence` | `verified_primary_artifact` (`verified_metadata_online`) |
| `source-dssb-arv-2022` | *Recommandations d’utilisation des antirétroviraux...* (DSSB / PNLS, 2020 ed. / 2022 PDF) | `guideline` / `tunisian_official_guidance` | `2020` (`verified`) | Local PDF `dssb-pnls-arv-tunisie-2020-server-2022.pdf` (SHA-256 verified) | `active_lesson_evidence` | `verified_primary_artifact` (`archived_local_artifact`) |
| `source-tunisia-privacy-law-2004-63` | *Loi organique n° 2004-63 du 27 juillet 2004...* (République tunisienne / INS copy) | `policy` / `tunisian_law` | `2004-07-27` (`verified`) | Local PDF `tunisia-organic-law-2004-63-ins-official-copy.pdf` (SHA-256 verified) | `active_lesson_evidence` | `verified_primary_artifact` (`archived_local_artifact`); non-JORT caveat kept |
| `source-braiki-2019` | *Factors of reporting adverse events in a Tunisian hospital* (*Santé publique*, 31(4)) | `primary_study` / `peer_reviewed_research` | `2019` (`verified`) | DOI `10.3917/spub.194.0553` / No local PDF | `unlinked_reserve` | `verified_secondary_record` (`verified_metadata_online`); `0` lesson refs |
| `source-tlili-aouicha-2020` | *Assessment of nurses’ patient safety culture...* (*EMHJ*, 26(11)) | `primary_study` / `peer_reviewed_research` | `2020` (`verified`) | DOI `10.26719/emhj.20.026` / No local PDF | `unlinked_reserve` | `verified_secondary_record` (`verified_metadata_online`); `0` lesson refs |
| `source-tlili-aouicha-2022` | *An Intervention to Optimize Attitudes Toward Adverse Events Reporting...* (*J Patient Saf*, 18(5)) | `primary_study` / `peer_reviewed_research` | `2022` (`verified`) | DOI `10.1097/PTS.0000000000000961` / No local PDF | `unlinked_reserve` | `verified_secondary_record` (`verified_metadata_online`); `0` lesson refs |
| `source-baraketi-2026` | *Discontinuation of postexposure follow-up...* (*AJIC*, 30 Oct 2026) | `primary_study` / `peer_reviewed_research` | `2026` (`verified`) | `doi` **omitted**; `pmid: '42962767'` | `active_lesson_evidence` | `verified_secondary_record` (`reported_url_only`); **`unresolved_conflict`** on DOI |

---

## 8. DOI Discrepancy Investigation and Outcome

- **Investigated Pair:** `10.1016/j.ajic.2025.09.020` vs `10.1016/j.ajic.2026.10.021` on `source-baraketi-2026` (`PMID 42962767`).
- **Repository Occurrences Checked:**
  - `src/features/academy/modules.ts`: `source-baraketi-2026` (`limitations`), `claim-professional-follow-up-boundary`, and `lessonReviewPackages` (`lesson-professional-follow-up-boundary`).
  - `src/features/academy/__tests__/academy-content.test.ts`: explicit assertions checking that `source-baraketi-2026.url` is `https://pubmed.ncbi.nlm.nih.gov/42962767/` and that `limitations` retains both DOIs with `'discrepancy is unresolved'`.
  - Research docs: `Programme III Batch 1` listed `10.1016/j.ajic.2025.09.020`; `Batch A14` shifted to `10.1016/j.ajic.2026.10.021`; `Programme III Batch 4`, `Master Evidence Register (BIB-14)`, `A20`, `A21`, and `Learning Engine Compendium` documented both strings and marked the pair unresolved.
- **External Lookup Check (2026-12-11, Search-Snippet Caution Observed):** Web searches returned *Keating JA et al.* (*Universal Gloving Intervention to Prevent Clostridioides difficile Infection*) for `10.1016/j.ajic.2025.09.020`, returned a ResearchGate reference to *Baraketi et al.* for `10.1016/j.ajic.2026.10.021`, and did not locate an active PubMed page confirming `PMID 42962767`.
- **Outcome & Technical Guard:** Per A4 governance ("Do not present a search-result snippet as conclusive evidence. If the discrepancy cannot be resolved confidently, leave the affected record explicitly unresolved"), A4 did **not** assert either DOI as canonical. Instead:
  - Preserved `url: 'https://pubmed.ncbi.nlm.nih.gov/42962767/'`, `pmid: '42962767'`, and `retrievalStatus: 'reported_url_only'`.
  - Kept `doi` omitted (`undefined`) and encoded structured `bibliographicDiscrepancy` (`field: 'doi'`, `status: 'unresolved_conflict'`, `recordedValues: ['10.1016/j.ajic.2025.09.020', '10.1016/j.ajic.2026.10.021']`).
  - Added validator enforcement rejecting any attempt to populate `source.doi` while `bibliographicDiscrepancy` marks `'doi'` as `'unresolved_conflict'`.

---

## 9. Claim-to-Source Relationship Analysis

All 16 `claimSourceMappings` were inventoried and upgraded with `clinicalSensitivity` and per-source `sourceLocators`:
- `14` claims map cleanly to verified local primary artifacts (`source-guide-national-aes-2025`, `source-tunisia-privacy-law-2004-63`) or verified online WHO/CDC guidelines (`source-who-handrub-poster-2009`, `source-cdc-ppe-sequence`, `source-who-post-exposure-prophylaxis-2024`).
- `claim-aes-fluids-risk` (`lesson-aes-fluids-and-risk`): Top-level `status: 'secondary_record'` preserved; per-source locators record `secondary_record` + caveats on both `source-dssb-arv-2022` (Chapter VI.2, p. 35) and `source-guide-national-aes-2025` (pp. 10–11).
- `claim-professional-follow-up-boundary` (`lesson-professional-follow-up-boundary`): Preserves top-level `status: 'verified'` (backed by `source-guide-national-aes-2025`, printed p. 17 §7.4 & p. 19 §7.6 with `supportStatus: 'verified'`), while isolating `source-baraketi-2026` as `supportStatus: 'secondary_record'` with explicit `unresolvedReason` for the AJIC DOI conflict.
- Validator now rejects empty `sourceIds`, duplicate `sourceIds`, mismatched `objective.lessonId`, mismatched `clinicalSensitivity`, missing 1:1 `sourceLocators`, and marking `status === 'verified'` when all sources lack `verified_primary_artifact` or no `sourceLocator` has `supportStatus: 'verified'`.

---

## 10. Lesson and Review-Package Relationship Analysis

1. **Parent Review Metadata Restored on Supplementary Clinical Drafts:** `lesson-immediate-exposure-response` (`0.1.0`, `['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024']`) and `lesson-p14-reporting-and-prevention-scenario` (`0.1.0`, `['source-guide-national-aes-2025']`) previously had `review: undefined` on the parent lesson object despite all child sections and objectives specifying those exact review versions and source IDs. Restored cleanly without changing `status: 'under_clinical_review'`.
2. **Core `curriculumScope` Completed on M1 Core Lessons:** Assigned `curriculumScope: 'core'` to `lesson-aes-fluids-and-risk`, `lesson-aes-exposure-and-reporting`, and `lesson-aes-routes-categories` so all 12 core AES lessons carry consistent scope metadata while the 3 archival `lesson-active-retrieval-v1-1/2/3` drafts retain `curriculumScope: 'supplementary'`.
3. **All 16 `lessonReviewPackages` Reconciled:** Added `contentVersion` (`'1.0.0'` for 12 core lessons, `'0.1.0'` for 4 clinical supplementary lessons) and `sourceIds` aligned with parent lessons and validated against `sourceReferences` and `lesson.review.version`.
4. **Preserved Non-A4 Structural Audit Item (`contentCategory` vs `clinicalSensitivity`):** `lesson-aes-definition`, `lesson-aes-fluids-and-risk`, and `lesson-aes-routes-categories` retain `contentCategory: 'educational'` alongside `lessonReviewPackage.clinicalSensitivity: 'clinical_sensitive'` because `activity-aes-definition` and `activity-aes-fluids` lack `feedbackSpec.clinicalBoundary` (switching `contentCategory` to `'clinical'` fails `validateFeedback(..., true)`, and A4 forbids authoring clinical boundary copy). `getAcademySourceRegistryAudit` explicitly surfaces these 3 lessons for downstream clinical/content authoring batches.

---

## 11. Exact Schema and Validation Changes

### `src/features/academy/validation.ts`
- Added `DOI_PATTERN`, `HEX_SHA256_PATTERN`, `UPPERCASE_SHA256_PATTERN`, enum validation sets for `publicationDateStatus`, `retrievalStatus`, `registryUsageStatus`, `bibliographicDiscrepancy`, `normalizeArtifactSha256`, and `doesArtifactSha256Match`.
- Maintained strict uppercase check `'source artifactSha256 must be a 64-character uppercase SHA-256'` alongside case-insensitive verification helper support.
- Maintained A1 Hermes-safe `isValidHttpsUrl` implementation unchanged.
- Strengthened `validateAcademyContent` for:
  - Duplicate / invalid `doi`, non-numeric `pmid`, forbidding `doi` during `'unresolved_conflict'`, consistent `publicationDateStatus` (`verified` requires `publicationDate`; `undated_primary_artifact` forbids fabricated `publicationDate`), consistent `retrievalStatus` (`archived_local_artifact` requires `localArtifact`), valid `bibliographicDiscrepancy` structure (>=2 `recordedValues` for `'unresolved_conflict'`).
  - Unique `lessonReviewPackages` per lesson, linked `objectiveId`, `contentVersion === lesson.review.version`, and valid unique `sourceIds`.
  - Non-empty unique `claim.sourceIds`, linked `objective.lessonId`, matching `clinicalSensitivity`, 1:1 `sourceLocators`, and preventing `status === 'verified'` when only secondary/unverified evidence exists.
- Added exported read-only `getAcademySourceRegistryAudit(pack)` returning live structural metrics.

---

## 12. Exact Files Changed and Purpose

| File | Pre-A4 Git State | Purpose of A4 Changes |
| --- | --- | --- |
| [types.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/types.ts) | ` M` | Normalized `SourceReference`, `ClaimSourceMapping`, `AcademyLessonReviewPackage`, discrepancy & locator interfaces (`+44/-0`) |
| [validation.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts) | ` M` | SHA-256 helpers, `getAcademySourceRegistryAudit`, DOI/PMID/discrepancy/locator/review-package integrity checks (`+464/-46`) |
| [modules.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) | ` M` | Metadata enrichment across 11 sources, 16 claims, 16 review packages, 3 M1 `curriculumScope: 'core'`, 2 parent lesson `review` restorations (`+262/-12`) |
| [AcademyLessonReaderScreen.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyLessonReaderScreen.tsx) | ` M` | Consolidated `AcademySourceCard` URL validation onto A1 Hermes-safe `isValidHttpsUrl` (`+2/-1`) |
| [academy-content.test.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/academy-content.test.ts) | ` M` | Added A4 audit, SHA-256 helper parity, Baraketi conflict, duplicate DOI, locator, secondary-upgrade, and version-mismatch tests (`+171/-2`) |

---

## 13. Source Records Changed, Reasons, and Evidence

- All 11 `sourceReferences` retained their exact `id` and exact verified `url` strings (zero URLs modified; all pass Hermes-safe `isValidHttpsUrl`).
- Only verifiable facts already present in repository artifacts, inspected source PDFs, or existing verified bibliographic metadata were added (`publisherOrJournal`, `editionOrVersion`, `language`, `doi`, `pmid`, `publicationDateStatus`, `retrievalStatus`, `registryUsageStatus`, `bibliographicDiscrepancy`).
- `source-cdc-ppe-sequence`: explicitly marked `undated_primary_artifact` without synthesizing a publication date.
- `source-roediger-butler-2011`: explicitly recorded `metadata_tension` (`primary_study` vs `verified_secondary_record`) without inflating verification status or omitting DOI (`10.1016/j.tics.2010.09.003`).
- `source-braiki-2019`, `source-tlili-aouicha-2020`, `source-tlili-aouicha-2022`: retained in registry and tagged `registryUsageStatus: 'unlinked_reserve'` so their unused state is explicit and auditable.
- `source-baraketi-2026`: `doi` omitted intentionally, `pmid: '42962767'`, `retrievalStatus: 'reported_url_only'`, and `bibliographicDiscrepancy` set to `'unresolved_conflict'` citing both DOIs.

---

## 14. Unresolved Metadata and Bibliographic Questions

1. **Baraketi et al. (2026) Canonical DOI & Primary Record (`source-baraketi-2026`):** Requires direct verification against Elsevier ScienceDirect / AJIC primary landing page and an authoritative PubMed/Crossref record for `PMID 42962767`.
2. **Primary Full-Text Archival Gaps:** Five journal articles (`roediger-butler-2011`, `braiki-2019`, `tlili-aouicha-2020`, `tlili-aouicha-2022`, `baraketi-2026`) lack archived local PDFs in `docs/evidence/sources/`, preserving secondary bibliographic status.
3. **CDC PPE Poster Publication History (`source-cdc-ppe-sequence`):** Primary 3-page poster `CS250672-E` is undated on-page despite PDF XMP metadata timestamps (`2014-10-16` / `2024-02-22`).
4. **Reserve Tunisian Research Citations (`braiki-2019`, `tlili-aouicha-2020`, `tlili-aouicha-2022`):** Currently unlinked in lessons/claims; downstream curriculum batches (when authoring the 7 unresolved core lesson slots) should decide whether to cite or retire them explicitly.
5. **M1 `contentCategory` / `clinicalSensitivity` Alignment (`lesson-aes-definition`, `lesson-aes-fluids-and-risk`, `lesson-aes-routes-categories`):** Requires clinical boundary authoring (`feedbackSpec.clinicalBoundary`) in a clinical/editorial batch before updating `contentCategory`.

---

## 15. Clinical and Publication Safeguards Confirmation

- **Zero clinical wording edited** in lessons, sections, activities, glossary terms, feedback, or animations.
- **Zero publication or review statuses altered:** `lesson-active-retrieval` remains the sole `published` lesson; `10` lessons remain `under_clinical_review`; `9` remain `draft`; all 5 modules remain `under_clinical_review`.
- **Published-only filtering untouched:** `loadBundledAcademy({ locale: 'fr' }).pack.lessons` returns only `['lesson-active-retrieval']`.
- **No synthetic human reviewers, dates, signatures, or national protocols created.**

---

## 16. Tests Added or Changed

Added 3 dedicated test blocks in [academy-content.test.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/academy-content.test.ts) (`lines 2116–2282`):
1. `audits normalized source metadata, reserve sources, and unresolved discrepancies (A4)` — validates `getAcademySourceRegistryAudit(BUNDLED_ACADEMY_CONTENT)` counts, `declaredReserveSourceIds`, conflict/tension/undated tracking, 0 missing claim locators or review-package sources/versions, 0 core lessons missing `curriculumScope`, M1 mismatch visibility, CDC `undated_primary_artifact`, and `normalizeArtifactSha256` / `doesArtifactSha256Match`.
2. `preserves Baraketi DOI discrepancy as explicitly unresolved and rejects conflicting or duplicate DOIs (A4)` — verifies `doi === undefined`, `pmid === '42962767'`, `bibliographicDiscrepancy` contents, rejection if canonical `doi` is forced under conflict, and rejection of duplicate DOIs across sources.
3. `enforces claim-source locator integrity, parent review reconciliation, and non-publication guarantees (A4)` — verifies parent `review` restoration on `lesson-immediate-exposure-response` & `lesson-p14-reporting-and-prevention-scenario`, rejects 1:1 `sourceLocators` mismatch, rejects upgrading `claim-aes-fluids-risk` to `'verified'`, rejects `lessonReviewPackage.contentVersion` mismatch, and verifies unchanged lifecycle counts (`1` published, `10` `under_clinical_review`, `9` `draft`).

---

## 17. Exact Verification Commands and Results

All verification checks below ran **after the final A4 code and test edit**:

| Check | Exact Command | Exit Code | Result & Scope |
| --- | --- | --- | --- |
| Focused Academy Jest | `npx jest src/features/academy --runInBand` | `0` | **15/15 suites passed, 255/255 tests passed**, `0` skipped (43.855 s) |
| Full Repository Jest | `npx jest --runInBand` | `0` | **106/106 suites passed, 1,957/1,957 tests passed**, `0` skipped (195.883 s) |
| TypeScript Check | `npm run typecheck` (`tsc --noEmit`) | `0` | **0 errors** across project |
| Targeted ESLint (A4 files) | `npx eslint src/features/academy/types.ts src/features/academy/validation.ts src/features/academy/modules.ts src/features/academy/screens/AcademyLessonReaderScreen.tsx src/features/academy/__tests__/academy-content.test.ts` | `0` | **0 errors, 0 warnings** |
| Full Repository ESLint | `npm run lint` (`eslint .`) | `0` | **0 errors**, 379 pre-existing warnings in unrelated non-A4 files |
| Git Diff Whitespace Check | `git diff --check` | `0` | **0 diff errors** (pre-existing CRLF warnings on unrelated non-A4 files only) |

Note: Some legacy component tests emit pre-existing `console.error` React `act(...)` warnings in stderr; all assertions pass cleanly.

---

## 18. Known Limitations and Deferred Work

- **Android Native Build & Runtime Confirmation Deferred:** No Gradle tasks, native SVG diagnostics, emulator launches, or physical device runs were executed in A4 per SANAD staging rules.
- **Offline Source Verification Scope:** Source registry URLs validate syntactically via Hermes-safe `isValidHttpsUrl`; live HTTP reachability and publisher/PubMed API resolution for `source-baraketi-2026` require external verified retrieval outside Jest.
- **Unlinked Content Authoring Gaps Deferred:** The 7 unresolved core lesson slots and M1 clinical boundary authoring remain out of A4 scope.

---

## 19. A4 Source-Level Acceptance Checklist

1. Live source registry inventoried and exact live counts documented (`11` sources, `16` claims, `16` packages, `20` lessons) — **PASS**
2. Source metadata schema normalized (`types.ts`) distinguishing absent/undated from unknown — **PASS**
3. Missing metadata cleanly distinguished from invalid metadata without false rejections — **PASS**
4. Existing 11 source IDs and verified HTTPS URLs preserved untouched — **PASS**
5. Baraketi DOI discrepancy investigated and explicitly retained unresolved (`doi` omitted + conflict record) — **PASS**
6. Claim-to-source mappings upgraded with 1:1 `sourceLocators` without invented relationships — **PASS**
7. Lesson and review-package relationships reconciled (`contentVersion`, `sourceIds`, 2 parent `review` fields, 3 M1 `curriculumScope`) — **PASS**
8. Validation strengthened against duplicate/conflicting DOIs, bad PMIDs, mismatched `sourceLocators`, improper `'verified'` upgrades, duplicate packages, and version drift — **PASS**
9. A1 Hermes-safe `isValidHttpsUrl` and A1/A2 protections preserved (`AcademySourceCard` aligned onto `isValidHttpsUrl`) — **PASS**
10. Published-only filtering and all clinical/publication statuses untouched (`1` published, `10` review, `9` draft) — **PASS**
11. Zero clinical wording, approval, or publication decisions altered — **PASS**
12. Existing Academy source display screens remain functional — **PASS**
13. Focused Academy Jest (`15/15`, `255/255`), full Jest (`106/106`, `1,957/1,957`), `typecheck`, `lint`, and `git diff --check` all exit `0` — **PASS**
14. Zero excluded workstreams or unrelated repository files altered (`.gradle/*`, `package.json`, `package-lock.json`, deleted welcome illustration preserved) — **PASS**
15. Diff across the 5 dirty files is strictly justified A4 work — **PASS**

---

## 20. Recommended Next Batch and Handoff

- **Completed:** Batch **A4** (`source-level accepted`). Stop condition observed — **A5 has not started**, and **Android builds remain deferred**.
- **Recommended Next Batch:** **A5 — Academy Glossary & Bilingual Terminology Standardization**, building on A4's normalized source IDs and review packages while continuing to preserve clinical approval boundaries, unresolved clinical wording disputes, and A1/A2/A4 runtime guarantees.
