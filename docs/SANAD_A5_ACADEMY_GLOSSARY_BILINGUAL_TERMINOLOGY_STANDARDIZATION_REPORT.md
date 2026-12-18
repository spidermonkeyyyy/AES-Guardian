# SANAD — A5: Academy Glossary & Bilingual Terminology Standardization Report

**Batch:** A5 (Academy Glossary & Bilingual Terminology Standardization)  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `6613859de9978f0de6ad048cfd758fcd26a70a35`  
**Execution Date:** 2026-12-11  
**Final Disposition:** **ACCEPTED (Source Level)** — Complete 28-term audit, French/Arabic bilingual standardization, A4 evidence linkage, bidirectional script isolation, multilingual search normalization hardening, lesson/glossary cross-linking, glossary UX hierarchy/RTL refinements, validation enforcement, and A5 test verification are complete. Clinical approval, publication, A6–A9 curriculum authoring, and Android APK builds / device runtime confirmation remain deferred per SANAD staging governance.

---

## 1. Executive Summary and Disposition

Batch A5 audited and standardized the entire live SANAD Academy glossary (`28` `AcademyGlossaryTerm` entries in `src/features/academy/modules.ts`) alongside its schema, validator, multilingual FR/AR search normalizer, lesson cross-linking, glossary UI hierarchy, and regression suites — strictly respecting clinical governance boundaries and without approving or publishing any draft or clinical term.

### Key Outcomes

1. **Full 28-Term Audit & Bilingual Standardization (`src/features/academy/modules.ts`):** Audited all `28` bundled Academy glossary entries (`14` `clinical` / `under_clinical_review`, `14` `educational` / `draft`, `0` `published`). Corrected verified linguistic and semantic defects — including Arabic verb agreement (`term-percutaneous`), French `fluide` -> `liquide biologique` and Arabic damaged-skin harmonization (`term-mucocutaneous`), literal verb phrasing (`term-source-patient`), vague clinical phrasing (`term-consultation`), Arabic reagent mistranslation `الكواشف` -> `المؤشرات المصلية` (`term-serology`), curriculum/pathway phrasing (`term-scenario`), bidirectional Unicode isolation `\u2066...\u2069` around embedded Latin acronyms (`AES`, `EPI`, `PPE`, `OPCT`, `SANAD`), full FR/EN/AR `aliases` on all `28/28` entries (up from `1/28`), and structured `abbreviations` on acronym terms (`3` terms).
2. **Evidence Traceability Without Fabrication (`modules.ts`, `validation.ts`):** Reconciled `sourceReferenceIds` against A4 normalized sources: all `5` previously unsourced clinical terms (`term-biological-fluid`, `term-source-patient`, `term-consultation`, `term-medical-follow-up`, `term-declaration`) and `2` domain-supported educational terms (`term-hand-hygiene`, `term-retrieval`) now cite verified A4 source IDs (`16/28` sourced vs `9/28` pre-A5), while `12` general/platform-meta educational terms intentionally retain omitted sources (`0` fabricated citations).
3. **French & Arabic Search Hardening (`search-utils.ts`, `glossary.ts`, `search-index.ts`):** Extended normalization to strip Unicode bidi isolates (`\u200E`, `\u200F`, `\u202A`–`\u202E`, `\u2066`–`\u2069`, `\uFEFF`), fold French ligatures (`œ` -> `oe`, `æ` -> `ae`) and combining marks while preserving `normalizeAcademySearchText` `/` separation, normalize curly apostrophes/dashes and Arabic/Persian-Indic digits (`٠–٩`, `۰–۹`), strip Arabic harakat and tatweel (`\u0640`), add `normalizeAcademySearchComparable` and `matchesNormalizedAcademyQuery` for apostrophe/hyphen-tolerant and multi-token mixed-script queries, and keep displayed terminology intact without merging distinct clinical concepts (`Peau saine` vs `Peau lésée`).
4. **Lesson & Detail Discoverability (`glossary.ts`, `modules.ts`, `AcademyGlossaryScreen.tsx`, `AcademyLessonReaderScreen.tsx`):** Added `terminologyDomain`, `clinicalSensitivity`, `relatedLessonIds`, `relatedObjectiveIds`, `abbreviations`, and `terminologyReview` metadata across the glossary inventory; populated `lesson.glossaryTermIds` across all `19` non-published lessons while keeping the published `lesson-active-retrieval` at `glossaryTermIds: []`; updated `AcademyGlossaryScreen` detail view with labeled abbreviations, aliases, verified reference sources, clickable **published-only** related lessons, RTL clear-button alignment, and narrow-screen header wrapping; surfaced published lesson key-term chips (`academy-lesson-glossary-links`) on `AcademyLessonReaderScreen`.
5. **Preserved Safeguards & Passing Source Verification:** Zero publication statuses changed (`0` published glossary terms; `lesson-active-retrieval` remains sole published lesson), Help Glossary (`glossary.term1..14`) remained separated per A2, A1/A4 guarantees stayed intact, and all post-edit checks passed (`15/15` Academy suites / `260/260` tests, `106/106` repo suites / `1,962/1,962` tests, `npm run typecheck`, targeted ESLint, `npm run lint`, `git diff --check`).

---

## 2. Documents Consulted and Unavailable Materials

### Consulted Repository Materials

- [sanad-prompt-standard SKILL.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/.agents/skills/sanad-prompt-standard/SKILL.md)
- [SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md)
- [SANAD_A1_ACADEMY_RUNTIME_UNBLOCK_IMPLEMENTATION_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A1_ACADEMY_RUNTIME_UNBLOCK_IMPLEMENTATION_REPORT.md)
- [SANAD_A2_ACADEMY_UX_HIERARCHY_NAVIGATION_IMPLEMENTATION_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A2_ACADEMY_UX_HIERARCHY_NAVIGATION_IMPLEMENTATION_REPORT.md)
- [SANAD_A4_ACADEMY_SOURCE_REGISTRY_METADATA_SCHEMA_RECONCILIATION_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A4_ACADEMY_SOURCE_REGISTRY_METADATA_SCHEMA_RECONCILIATION_REPORT.md)
- Master synthesis and decision registers:
  - [SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md)
  - [SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md)
  - [SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md)
  - [SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md)
  - [SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md)
  - [SANAD_BATCH_01_PRODUCT_DECISION_AND_ARCHITECTURE_REGISTER.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_BATCH_01_PRODUCT_DECISION_AND_ARCHITECTURE_REGISTER.md)
- [SANAD_Academy_Complete_Learning_Engine_Compendium.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/SANAD_Academy_Complete_Learning_Engine_Compendium.md)
- Programme II, III & IV reports:
  - [SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md)
  - [SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md)
  - [SANAD_Programme_IV_Master_Research_Report.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/research/SANAD_Programme_IV_Master_Research_Report.md)
- Glossary, bilingual, and UI reports:
  - [SANAD_P07_GLOSSARY_FOUNDATION_IMPLEMENTATION_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_P07_GLOSSARY_FOUNDATION_IMPLEMENTATION_REPORT.md)
  - [SANAD_ACADEMY_BATCH_10_GLOSSARY_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_BATCH_10_GLOSSARY_REPORT.md)
  - [SANAD_P23_VISUAL_GLOSSARY_IMPLEMENTATION_REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_P23_VISUAL_GLOSSARY_IMPLEMENTATION_REPORT.md)
  - [SANAD_ACADEMY_W2_C_BILINGUAL_CONTENT_AUDIT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_ACADEMY_W2_C_BILINGUAL_CONTENT_AUDIT.md)
  - [SANAD_WHOLE_APP_RESEARCH_BATCH_03_CLINICAL_GOVERNANCE_AND_BILINGUAL_VALIDATION.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_WHOLE_APP_RESEARCH_BATCH_03_CLINICAL_GOVERNANCE_AND_BILINGUAL_VALIDATION.md)

### Unavailable Materials (Not Reconstructed)

- **Research Programme I (`programme-i`):** Remains absent from `docs/`, consistent with A0, A1, A2, and A4. No contents were invented or inferred.
- **External Human Bilingual / Tunisian Clinical Sign-Off Records:** No signed medical linguist, Tunisian nursing educator, or occupational-health physician adjudication exists on disk for `CR-Q07`, `C-1`, `CR-Q02`, `G-1`, `H-1`, or `M2` Arabic mismatch.

---

## 3. Repository Baseline and Final Status

All counts below were observed directly from `git status --porcelain=v1 -uall` on `migration/aes-guardian` at `HEAD` `6613859de9978f0de6ad048cfd758fcd26a70a35`.

| Metric | Pre-A5 Baseline (Post-A4) | Post-A5 Final (With A5 Report) | Delta Explained |
| --- | --- | --- | --- |
| Active Branch | `migration/aes-guardian` | `migration/aes-guardian` | Unchanged |
| `HEAD` Commit | `6613859de9978f0de6ad048cfd758fcd26a70a35` | `6613859de9978f0de6ad048cfd758fcd26a70a35` | Unchanged (zero commits/resets) |
| Total Porcelain Entries | `1,018` | `1,019` | `+1` untracked A5 report file |
| Staged Entries | `0` | `0` | Nothing staged |
| Unstaged Tracked Modified (` M`) | `154` | `154` | All 10 tracked A5 files were already ` M` pre-A5 |
| Unstaged Tracked Deleted (` D`) | `1` | `1` | Pre-existing `sanad-welcome-illustration.png` deletion preserved |
| Untracked (`??`) | `863` | `864` | `+1` (`docs/SANAD_A5_ACADEMY_GLOSSARY_BILINGUAL_TERMINOLOGY_STANDARDIZATION_REPORT.md`); `glossary.ts` & `glossary-foundation.test.ts` were already `??` pre-A5 |
| Tracked `android/.gradle/` Entries | `10` | `10` | Preserved untouched |

Pre-existing dirty/untracked states of all 12 A5 code/test targets were recorded prior to edits; all 10 tracked files (`types.ts`, `validation.ts`, `search-utils.ts`, `search-index.ts`, `modules.ts`, `src/localization/index.ts`, `AcademyGlossaryScreen.tsx`, `AcademyLessonReaderScreen.tsx`, `search-index.test.ts`, `academy-screens.test.tsx`) were already ` M`, and `glossary.ts` and `glossary-foundation.test.ts` were already `??`. No A5 edit touched any file outside Academy features, Academy tests, `src/localization/index.ts`, and this report.

---

## 4. Complete Glossary Baseline Inventory

Cross-checking [modules.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) and [SANAD_A0](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A0_ACADEMY_FORENSIC_INVENTORY_AND_CONTENT_READINESS_REPORT.md#L306-L335) established the exact before/after baseline for all `28` `glossaryTerms` entries:

| Metric | Pre-A5 Live Baseline | Post-A5 State | Notes |
| --- | --- | --- | --- |
| Total Glossary Terms | `28` | `28` | Preserved `14` clinical + `14` educational (no net addition/deletion in A5) |
| Lifecycle Statuses | `14` `under_clinical_review`, `14` `draft`, `0` `approved`, `0` `published`, `0` `withdrawn` | Identical (`14` / `14` / `0` / `0` / `0`) | Non-publication and status governance strictly preserved |
| `contentCategory` | `14` `clinical`, `14` `educational` | Identical (`14` / `14`) | Matches `clinicalSensitivity` (`clinical_sensitive` / `non_clinical`) |
| `terminologyDomain` | `0/28` populated (field absent) | `28/28` populated (`9` `exposure_clinical`, `7` `prevention_ipc`, `2` `occupational_reporting`, `10` `educational_meta`) | Structural domain classification added in A5 |
| Locale Completeness (`fr`/`en`/`ar`) | `28` / `28` / `28` non-empty strings | `28` / `28` / `28` | Zero missing locales (`termsMissingLocaleText: []`) |
| Aliases Coverage | `1/28` (`term-aes` only) | `28/28` (`termsMissingAliases: []`) | Localized synonyms/search variants in FR, EN, AR |
| Structured Abbreviations | `0/28` | `3/28` (`term-aes`, `term-ppe`, `term-sharps-container`) | Bidi-isolated `\u2066...\u2069` in Arabic |
| Source Reference Coverage | `9/28` (`19` unsourced: `5` clinical, `14` educational) | `16/28` (`14/14` clinical, `2/14` educational; `12` non-clinical/UI meta omitted) | Verified A4 source IDs attached without fabrication |
| Lesson Cross-Links | `0/28` (`glossaryTermIds` empty on all lessons) | `19/28` via `relatedLessonIds` (`14/14` clinical + `5/14` curriculum educational); `19` non-published lessons carry `glossaryTermIds` | `lesson-active-retrieval` (published) kept at `glossaryTermIds: []`; `9` platform-meta terms intentionally unlinked |
| Visual Assets Attached | `0/28` | `0/28` | Preserved (`P23` visuals remain unauthored/unpublished) |
| Duplicate Canonical Terms | `0` | `0` (`duplicateCanonicalTerms: []`) | Enforced per locale on active terms by validator |
| Terminology Review Coverage | Implicit / prose docs only | `28/28` tagged via `terminologyReview` (`16` unresolved: `12` `needs_expert_review` + `4` `disputed_regional_variant`; `12` `aligned`) | Explicitly surfaces unresolved items rather than guessing authority |

Separate glossary preserved untouched per A2: `HelpGlossaryScreen.tsx` + `src/localization/index.ts` (`glossary.term1`–`glossary.term14`, `nurseMode` workflow terms).

---

## 5. Term-by-Term Audit Disposition (All 28 Terms)

| ID | Canonical Terms (`FR` / `AR` / `EN`) | Pre-A5 Baseline Issue | A5 Changes & Evidence / Linguistic Justification | Status & Domain | External Review Needed? |
| --- | --- | --- | --- | --- | --- |
| `term-aes` | `Accident d’exposition au sang (AES)` / `حادث التعرض للدم (⁦AES⁩)` / `Blood and body-fluid occupational exposure (AES)` | Only term with aliases (`1/28`); un-isolated Latin `AES` in AR parenthetical; no structured `abbreviations`, `domain`, or lesson links. | Added `\u2066AES\u2069` bidi isolation, `abbreviations`, `relatedLessonIds` (`5`), `relatedObjectiveIds` (`5`), `terminologyDomain: 'exposure_clinical'`, `clinicalSensitivity: 'clinical_sensitive'`. Evidence: Guide 2025 p. 6. | `under_clinical_review` / `clinical` / `needs_expert_review` | Yes — confirm Tunisian nursing phrasing. |
| `term-percutaneous` | `Exposition percutanée` / `التعرض عبر الجلد` / `Percutaneous exposure` | AR definition used masculine verb agreement before feminine noun `أداة`; lacked aliases & lesson links; diverged from Help Glossary (`التعرض الجلدي النافذ`). | Corrected AR verb agreement (`تخترق أداة`); added aliases (`Piqûre`, `Coupure`, `Effraction cutanée`; `وخز إبرة`, `جرح بأداة حادة`, `التعرض الجلدي النافذ`) and `6` lesson/objective links. Evidence: Guide 2025 + A0 §8.3. | `under_clinical_review` / `clinical` / `needs_expert_review` | Yes — confirm `التعرض عبر الجلد` vs `الاختراق الجلدي` across modules/capture. |
| `term-mucocutaneous` | `Exposition muqueuse ou cutanée` / `تعرض الأغشية المخاطية أو الجلد` / `Mucous-membrane or skin exposure` | FR used `fluide biologique`; AR def used `جلد مجروح` conflicting with M1/M2 `جلد متضرر` and Help `الجلد غير السليم` (A0 §8.2–8.3); no aliases/links. | Aligned FR `liquide biologique` and AR `جلد متضرر (غير سليم)` (matching M1/M2 while bridging Help alias); added `Peau lésée` / `الجلد غير السليم` aliases & `4` lesson links. | `under_clinical_review` / `clinical` / `needs_expert_review` | Yes — intact vs micro-lesion scope & mucosal split decision. |
| `term-biological-fluid` | `Liquide biologique` / `سائل بيولوجي` / `Biological fluid` | `sourceReferenceIds: []` despite clinical category (A0 §8.2); no aliases or lesson links. | Attached `['source-guide-national-aes-2025', 'source-dssb-arv-2022']`, `aliases` (`Fluide biologique`, `سائل حيوي`), `2` lesson/objective links. | `under_clinical_review` / `clinical` / `needs_expert_review` | Yes — verify non-hematic excluded fluid list in M1 clinical review. |
| `term-source-patient` | `Personne source` / `الشخص المصدر` / `Source person` | `sourceReferenceIds: []` (A0 §8.2); literal AR verb `شارك` ("participated") implied active agency; no aliases/links. | Replaced `شارك` with neutral passive `ارتبط`; attached `['source-guide-national-aes-2025']`, `Patient source` / `المريض المصدر` aliases, `3` lesson/objective links. | `under_clinical_review` / `clinical` / `needs_expert_review` | Yes — confirm non-stigmatizing privacy phrasing (`الشخص المصدر` vs `المريض المصدر`). |
| `term-ppe` | `Équipement de protection individuelle (EPI)` / `معدات الحماية الشخصية (⁦EPI⁩)` / `Personal protective equipment (PPE)` | AR regional variance (`معدات الحماية الشخصية` vs `معدات الوقاية الشخصية`); un-isolated Latin acronym; lacked `abbreviations`, aliases, lesson links. | Harmonized canonical AR to match Academy visual localization key + `\u2066EPI\u2069`, indexed `معدات الوقاية الشخصية` as alias, added `abbreviations` (`EPI`, `PPE`), `2` lesson links. | `under_clinical_review` / `clinical` / `disputed_regional_variant` | Yes — Tunisian `الحماية` vs `الوقاية` adjudication. |
| `term-standard-precautions` | `Précautions standard` / `الاحتياطات القياسية` / `Standard precautions` | `CR-Q07` conflict (`الاحتياطات القياسية` vs `الاحتياطات المعيارية`); AR verb passive phrasing needed alignment with FR `appliquées`; no aliases/links. | Harmonized AR verb `تُطبّق`, indexed `الاحتياطات المعيارية` and `Précautions universelles` / `standards` as aliases, linked `3` M5/animation lessons, tagged `CR-Q07`. | `under_clinical_review` / `clinical` / `disputed_regional_variant` | Yes — `CR-Q07` institutional Arabic adjudication. |
| `term-sharps-container` | `Conteneur pour objets piquants et tranchants (OPCT)` / `حاوية الأدوات الحادة والواخزة (⁦OPCT⁩)` / `Sharps container` | No `abbreviations`, aliases (`Collecteur à aiguilles`, `Boîte à aiguilles`), or M5 lesson link; un-isolated `OPCT`. | Added `\u2066OPCT\u2069` isolation, `abbreviations`, FR/EN/AR aliases, `lesson-prevention-sharps-workspace` link, keeping definition free of unverified fill-line/color rules. | `under_clinical_review` / `clinical` / `needs_expert_review` | Yes — Tunisian terminology & container scope review. |
| `term-recap` | `Recapuchonnage` / `إعادة تغطية الإبرة` / `Needle recapping` | No aliases or M5 lesson links (A0 §8.2). | Added `Recapuchonnage des aiguilles`, `Resheathing`, `إعادة تغطية الإبر` aliases + M5-L3 link, preserving descriptive neutrality pending `CR-21` / `CR-Q08` scoop decision. | `under_clinical_review` / `clinical` / `needs_expert_review` | Yes — `CR-21` / `CR-Q08` policy decision. |
| `term-first-aid` | `Premiers soins après exposition` / `الإسعافات الأولية بعد التعرض` / `Post-exposure first aid` | No aliases or M2 lesson links; sensitive because `C-1` antiseptic and `CR-Q02` rinse duration are unresolved. | Preserved strictly protocol-neutral definition; added `Soins locaux immédiats`, `الرعاية المحلية الفورية` aliases + `5` M2/scenario links. | `under_clinical_review` / `clinical` / `needs_expert_review` | Yes — blocked by `C-1` antiseptic & `CR-Q02` rinse duration. |
| `term-consultation` | `Consultation médicale` / `استشارة طبية` / `Medical consultation` | `sourceReferenceIds: []` (A0 §8.2); vague AR wording (`تواصل` / `محترف صحي`); lacked `CR-Q07` / `H-1` tagging. | Upgraded AR def to `تقييم مباشر مع مهني صحي مؤهّل`; attached `source-guide-national-aes-2025` (Guide §§7.2–7.3), `3` M3/scenario links, flagged `CR-Q07` (`طبيب الشغل` vs `العمل`) & `H-1`. | `under_clinical_review` / `clinical` / `disputed_regional_variant` | Yes — `CR-Q07` occupational title + `H-1` urgency timing. |
| `term-medical-follow-up` | `Suivi médical` / `متابعة طبية` / `Medical follow-up` | `sourceReferenceIds: []` (A0 §8.2); no aliases or M4 lesson link. | Attached `source-guide-national-aes-2025` (Guide §§7.4, 7.6), `Suivi post-exposition` / `بيولوجي وسيرولوجي` aliases, M4 link, omitting unapproved `S6/S12/M6` dates. | `under_clinical_review` / `clinical` / `needs_expert_review` | Yes — blocked by `G-1`/`CR-10` & `G-2` timetable alignment. |
| `term-serology` | `Sérologie` / `الفحص المصلي` / `Serology` | Critical AR mistranslation `الكواشف` ("reagents") for FR `marqueurs` (Batch 4 audit); conflicted with Help Glossary `المتابعة المصلية` (A0 §8.3). | Replaced `الكواشف` with accurate `المؤشرات المصلية` ("serological markers"); kept `الفحص المصلي` distinct from `المتابعة الطبية` while adding `السيرولوجيا` / `التحليل المصلي` aliases + M4 link. | `under_clinical_review` / `clinical` / `needs_expert_review` | Yes — clinical lab / MSA confirmation. |
| `term-declaration` | `Déclaration` / `التصريح` / `Declaration` | `sourceReferenceIds: []` (A0 §8.2); AR clash across app/Academy (`التصريح` vs `البلاغ` vs `الإبلاغ`, A0 §8.3 / `CR-Q07`). | Attached `source-guide-national-aes-2025` (Guide §§7.2, 7.6); kept statutory `التصريح` canonical while indexing `البلاغ` & `الإبلاغ` as aliases; linked `3` M1/M3/P14 lessons; flagged `CR-Q07` + `H-1`. | `under_clinical_review` / `clinical` / `disputed_regional_variant` | Yes — `CR-Q07` statutory AR label + `H-1` 4h/48h split. |
| `term-reporting` | `Compte rendu` / `تقرير الواقعة` / `Incident report` | No aliases, no domain tag, no lesson links; needed distinction from formal statutory `Déclaration`. | Added `Compte rendu factuel`, `التقرير الوصفي` aliases + links to `lesson-aes-exposure-and-reporting` & `lesson-prevention-system-safety`; marked `non_clinical`. | `draft` / `educational` / `needs_expert_review` | Editorial bilingual check (distinction from `Déclaration`). |
| `term-hand-hygiene` | `Hygiène des mains` / `نظافة اليدين` / `Hand hygiene` | `sourceReferenceIds: []` despite citing hand hygiene guidelines across M5 & WHO animation (A0 §8.2); no aliases/links. | Attached `['source-guide-national-aes-2025', 'source-who-handrub-poster-2009']`, aliases (`Lavage des mains`, `Friction hydro-alcoolique`, `غسل اليدين`, `نظافة الأيدي`), `3` lesson links; kept product-neutral. | `draft` / `educational` / `needs_expert_review` | Nursing educator review of WHO terminology scope. |
| `term-housekeeping` | `Organisation de l’espace de soins` / `تنظيم مساحة الرعاية` / `Care-space organization` | No aliases, domain, or M5 lesson links. | Added `Aménagement de l’espace de soins` / `تهيئة مساحة الرعاية` aliases + `2` M5 links; marked `aligned`. | `draft` / `educational` / `aligned` | Standard editorial pass before publication. |
| `term-prevention` | `Prévention` / `الوقاية` / `Prevention` | No aliases or M5 lesson links. | Added `Mesures préventives` / `الإجراءات الوقائية` aliases + `3` M5 lesson links; marked `aligned`. | `draft` / `educational` / `aligned` | Standard editorial pass before publication. |
| `term-lesson` | `Leçon` / `الدرس` / `Lesson` | Platform-meta entry lacked aliases, `terminologyDomain: 'educational_meta'`, and `clinicalSensitivity`. | Added aliases, `educational_meta`, `non_clinical`, `aligned`. Kept unlinked & unsourced without inventing citations. | `draft` / `educational` / `aligned` | Editorial decision on retaining vs de-prioritizing meta-UI terms in A6+. |
| `term-quiz` | `Quiz` / `اختبار قصير` / `Quiz` | Lacked aliases & domain metadata; needed non-punitive AR wording check (`اختبار قصير` vs `امتحان`). | Retained non-punitive `اختبار قصير` matching SANAD formative principles; added `Évaluation courte` / `نشاط تقييمي` aliases, `educational_meta`, `aligned`. | `draft` / `educational` / `aligned` | Standard editorial pass. |
| `term-scenario` | `Scénario pédagogique` / `سيناريو تعليمي` / `Learning scenario` | AR definition ended with `منهج تعليمي` ("educational curriculum"), mistranslating FR `démarche éducative` / EN `educational approach`. | Corrected AR to `مسار تعليمي` ("educational pathway/approach"); added `Cas pédagogique` / `حالة تعليمية` aliases, `educational_meta`, `aligned`. | `draft` / `educational` / `aligned` | Standard editorial pass. |
| `term-retrieval` | `Rappel de connaissances` / `استدعاء المعرفة` / `Knowledge retrieval` | `sourceReferenceIds: []` despite Roediger & Butler (2011) existing in bundle; lacked `Active retrieval` / `الاسترجاع النشط` aliases & links. | Attached `['source-roediger-butler-2011']`, aliases, `4` retrieval lesson/objective links (published `lesson-active-retrieval` side left untouched at `glossaryTermIds: []`), `aligned`. | `draft` / `educational` / `aligned` | Ready for independent editorial review alongside A40 `v1.3.1`. |
| `term-feedback` | `Rétroaction` / `التغذية الراجعة` / `Feedback` | Lacked common FR anglicism alias (`Feedback`) and domain/review tags. | Added `Feedback` / `Explication pédagogique` / `التوضيح التربوي` aliases, `educational_meta`, `non_clinical`, `aligned`. | `draft` / `educational` / `aligned` | Standard editorial pass. |
| `term-glossary` | `Glossaire` / `المسرد` / `Glossary` | Mixed AR UI terminology between `المسرد` and `المعجم` (A0 §8.3). | Confirmed `المسرد` as canonical AR matching A2 navigation titles and added `المعجم` / `مسرد المصطلحات` as searchable aliases. | `draft` / `educational` / `aligned` | Standard editorial pass (`A2` alignment confirmed). |
| `term-academy` | `Académie` / `الأكاديمية` / `Academy` | Lacked aliases and bidi-isolated branded alias. | Added `أكاديمية ⁦SANAD⁩` (with `\u2066...\u2069` isolate), `Académie SANAD` aliases, `educational_meta`, `aligned`. | `draft` / `educational` / `aligned` | Standard editorial pass. |
| `term-module` | `Module` / `الوحدة` / `Module` | Lacked aliases & domain tags. | Added `Module d’apprentissage` / `الوحدة التعليمية` aliases, `educational_meta`, `aligned`. | `draft` / `educational` / `aligned` | Standard editorial pass. |
| `term-alias` | `Alias` / `الاسم البديل` / `Alias` | Lacked aliases (`Synonyme`, `مرادف`) & domain tags. | Added FR/EN/AR aliases, `educational_meta`, `aligned`. | `draft` / `educational` / `aligned` | Standard editorial pass. |
| `term-published` | `Contenu publié` / `محتوى منشور` / `Published content` | Lacked aliases & domain tags. | Added `Contenu accessible` / `محتوى متاح للمتعلمين` aliases, `educational_meta`, `aligned`. | `draft` / `educational` / `aligned` | Standard editorial pass. |

---

## 6. French Terminology Findings

1. **Terminology Alignment:** Unified `term-mucocutaneous` from mixed `fluide biologique` to canonical `liquide biologique` matching `term-biological-fluid`, `term-aes`, and `term-serology`.
2. **French Acronym & Synonym Search Coverage:** Added structured `abbreviations` (`AES`, `EPI`, `OPCT`) and standard clinical/workplace equivalents across FR aliases (`Piqûre`, `Coupure`, `Effraction cutanée`, `Peau lésée`, `Signalement`, `Lavage des mains`, `Friction hydro-alcoolique`, `Boîte à aiguilles`, `Collecteur à aiguilles`, `Consultation du médecin référent`, `Rappel actif`, `Feedback`, etc.) so nurses searching informal or workplace wording locate the standardized canonical entry.
3. **Typography & Ligature Normalization:** `search-utils.ts` folds French `œ`/`æ` (e.g., `œil` -> `oeil`, `l’œil` -> `l oeil`) and straightens curly apostrophes `’`/`‘`/`ʼ` so queries typed without ligatures or typographic apostrophes resolve reliably without changing display orthography (`Accident d’exposition au sang`).
4. **Protocol Neutrality Preserved:** French wording in `term-first-aid`, `term-consultation`, `term-medical-follow-up`, and `term-recap` intentionally refrains from introducing unapproved antiseptic agents, rinse durations (`5` vs `10–15` min), `S12`/`J0` schedules, or recapping exceptions.

---

## 7. Arabic Terminology Findings

1. **Clinical Mistranslation Repaired (`term-serology`):** Replaced **`الكواشف`** ("reagents") with **`المؤشرات المصلية`** ("serological markers"), aligning `term-serology` with French `marqueurs` and English `markers` and preserving clear separation from Help Glossary's broader `المتابعة المصلية (Sérologie)`.
2. **Grammar, Verb Choice & Clarity Corrections:**
   - `term-percutaneous`: Corrected masculine verb form before feminine subject (`أداة`) to **`تخترق أداة`**.
   - `term-source-patient`: Replaced literal **`شارك`** ("participated") with neutral **`ارتبط`** ("was associated/involved") to avoid implying patient fault.
   - `term-consultation`: Replaced vague `تواصل / محترف صحي` with clearer professional Arabic **`تقييم مباشر مع مهني صحي مؤهّل`**.
   - `term-standard-precautions`: Aligned verb phrasing (`تُطبّق`) with FR `appliquées`.
   - `term-scenario`: Replaced `منهج تعليمي` ("curriculum") with **`مسار تعليمي`** ("educational pathway").
3. **Damaged-Skin Alignment (`term-mucocutaneous`):** Replaced isolated `جلد مجروح` with **`جلد متضرر (غير سليم)`**, matching M1/M2 Academy lessons (`جلد متضرر`) while directly bridging `HelpGlossary` terminology (`الجلد غير السليم`) in both definition and aliases.
4. **Bidirectional Mixed-Script Isolation:** Embedded Latin tokens (`AES`, `EPI`, `PPE`, `OPCT`, `SANAD`) inside Arabic strings (`term-aes`, `term-ppe`, `term-sharps-container`, `term-academy`) are now wrapped in Unicode directional isolates (`\u2066...\u2069`) to prevent parenthetical reversal on Android RTL while search normalization strips invisible bidi marks cleanly.
5. **Unresolved Regional/Statutory Variant Indexing (`CR-Q07`):** Preserved statutory/canonical forms while indexing contested equivalents as searchable aliases (`التصريح` canonical with `البلاغ`/`الإبلاغ` aliases; `الاحتياطات القياسية` canonical with `الاحتياطات المعيارية` alias; `معدات الحماية الشخصية` canonical with `معدات الوقاية الشخصية` alias; `المسرد` canonical with `المعجم` alias) and flagged all disputed terms via `terminologyReview`.

---

## 8. Cross-Language Consistency Findings

| Concept Pair | French Status | Arabic Status | Equivalence Disposition |
| --- | --- | --- | --- |
| `term-serology` biomarkers | `marqueurs` | `المؤشرات المصلية` (fixed from `الكواشف`) | Semantically equivalent (`needs_expert_review` for lab phrasing) |
| `term-mucocutaneous` damaged skin | `peau lésée` | `جلد متضرر (غير سليم)` | Equivalency bridged; clinical scope (`Peau saine` vs micro-lesion) open |
| `term-consultation` evaluator | `professionnel de santé habilité` | `مهني صحي مؤهّل` | Broad concept aligned; statutory title (`طبيب الشغل` vs `العمل`) open (`CR-Q07`) |
| `term-declaration` filing | `Déclaration` | `التصريح` (+ `البلاغ`/`الإبلاغ` aliases) | Intentional non-collapse flagged (`disputed_regional_variant`, `CR-Q07`) |
| `term-standard-precautions` | `Précautions standard` | `الاحتياطات القياسية` (+ `المعيارية`) | Flagged (`disputed_regional_variant`, `CR-Q07`) |
| `term-ppe` equipment | `Équipement de protection individuelle` | `معدات الحماية الشخصية` (+ `الوقاية`) | Flagged (`disputed_regional_variant`) |
| `term-scenario` educational flow | `démarche éducative` | `مسار تعليمي` (fixed from `منهج تعليمي`) | Aligned across FR/EN/AR |

Crucially, A5 preserved distinct concepts (`Déclaration` vs `Compte rendu`; `Peau saine` vs `Peau lésée`; `Sérologie` vs `Suivi médical`; `Premiers soins` vs `Consultation médicale`) rather than forcing false one-to-one collapses across search or definitions.

---

## 9. Evidence and Source Traceability Findings

1. **Pre-A5 vs. Post-A5 Source Coverage:** Of the `14` clinical glossary terms, `5` had zero citations pre-A5. All `5` now reference verified A4 records from `sourceReferences`:
   - `term-biological-fluid`: `['source-guide-national-aes-2025', 'source-dssb-arv-2022']`
   - `term-source-patient`: `['source-guide-national-aes-2025']`
   - `term-consultation`: `['source-guide-national-aes-2025']`
   - `term-medical-follow-up`: `['source-guide-national-aes-2025']`
   - `term-declaration`: `['source-guide-national-aes-2025']`
2. **Educational Terms With Verified Sources:**
   - `term-hand-hygiene`: `['source-guide-national-aes-2025', 'source-who-handrub-poster-2009']`
   - `term-retrieval`: `['source-roediger-butler-2011']` (preserving A4's `metadata_tension` / secondary status awareness)
3. **Intentional Omissions (No Fabricated Citations):** The `12` general/platform-meta educational terms (`reporting`, `housekeeping`, `prevention`, `lesson`, `quiz`, `scenario`, `feedback`, `glossary`, `academy`, `module`, `alias`, `published`) retain omitted `sourceReferenceIds` because no bundled A4 primary/secondary document defines platform UI concepts or general French/Arabic organizational terms. `term-baraketi-2026` was **not** attached to any glossary term because its DOI discrepancy remains unresolved (`unresolved_conflict`) in A4.

---

## 10. Clinical Sensitivity and Publication Safeguards

- **Lifecycle Unchanged:** Exactly `14` terms remain `'under_clinical_review'` (`contentCategory: 'clinical'`), `14` remain `'draft'` (`contentCategory: 'educational'`), and `0` are `'approved'` or `'published'`.
- **Sensitivity Consistency Enforced:** Every clinical term (`14/14`) declares `clinicalSensitivity: 'clinical_sensitive'`; every educational term (`14/14`) declares `clinicalSensitivity: 'non_clinical'`, enforced symmetrically against `contentCategory` in `validation.ts`.
- **Published-Only Guarantees Intact:** `getPublishedAcademyGlossaryTerms(BUNDLED_ACADEMY_CONTENT, 'fr')` continues to return `[]`; `loadBundledAcademy({ locale: 'fr' })` exposes only `lesson-active-retrieval`; unrelated `glossaryTerms` with `status !== 'published'` never render in `AcademyGlossaryScreen`, `AcademySearchScreen`, or `AcademyLessonReaderScreen`.
- **No Clinical Rule Changes:** Zero antiseptic names, wash/rinse durations, PEP eligibility criteria, J0/S12 intervals, or nurse-vs-physician protocols were added or modified. Existing `lesson-immediate-response-boundary` Arabic defect (`هذه المتابعة`) inside lesson sections remains untouched as an explicit clinical-review item rather than bypassing lesson clinical review in A5.

---

## 11. Lesson and Objective Relationship Changes

1. **Bidirectional Coverage Without Polluting Published State:**
   - Added `relatedLessonIds` and `relatedObjectiveIds` to `19` curriculum-linked glossary terms (`14` clinical terms + `reporting`, `hand-hygiene`, `housekeeping`, `prevention`, `retrieval`), all validated against `pack.lessons` and `pack.objectives`.
   - Populated `lesson.glossaryTermIds` across all `19` non-published lessons in `modules.ts` so reviewers see coherent term-to-lesson coverage.
   - Kept the sole published lesson (`lesson-active-retrieval`, v1.0.0) at `glossaryTermIds: []` because `validateAcademyContent` prohibits a published lesson from referencing a non-published glossary term (`term-retrieval` remains `draft`).
2. **Published-Only Lesson Chips (`AcademyLessonReaderScreen.tsx`):** When a lesson has published entries in `glossaryTermIds` that are not already rendered by a `glossary_term` section card, `AcademyLessonReaderScreen` displays them in a dedicated `academy-lesson-glossary-links` card opening the existing contextual modal (`academy-context-glossary-modal`). Draft/under-review terms are filtered out via `findPublishedAcademyGlossaryTerm`.
3. **Glossary-to-Lesson Navigation (`AcademyGlossaryScreen.tsx`):** `getPublishedRelatedGlossaryLessons(pack, term, locale)` resolves only `published` and learner-accessible lessons (respecting published parent modules vs `supplementaryLessonIds`) so glossary cards never expose draft or inaccessible routes.

---

## 12. Search Normalization Changes and Test Cases

### Normalization Rules (`src/features/academy/search-utils.ts`, `glossary.ts`, `search-index.ts`)

1. **`normalizeAcademySearchText`:** Strips invisible/bidi characters (`[\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]`), lowercases, folds French ligatures (`œ` -> `oe`, `æ` -> `ae`), applies NFD + diacritic/tatweel removal (`[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]`), normalizes Alef variants (`أإآٱ` -> `ا`), `ة` -> `ه`, `ى` -> `ي`, maps Arabic-Indic (`٠–٩`) and Eastern Arabic-Indic (`۰–۹`) numerals to ASCII `0–9`, normalizes apostrophes/dashes, while **preserving `/` separators** required by existing Arabic comparison expectations.
2. **`normalizeAcademySearchComparable` & `matchesNormalizedAcademyQuery`:** Produces punctuation/separator-folded comparable strings (`['"’‘ʼ.,;:!?،؛؟()«»[\]·•/-]+` -> space) and matches exact normalized phrases, comparable phrases, or all whitespace-separated query tokens across comparable fields (supporting mixed FR/AR queries like `معدات EPI` or `جلد AES`).
3. **Cross-Locale Canonical Lookup (`getGlossaryTermSearchValues`):** Indexes the active locale's canonical term, definition, aliases, and abbreviations alongside cross-locale canonical titles and abbreviations **only** when the entry is `'published'` and has both `term[locale]` and `definition[locale]` present (zero fallback leakage for untranslated entries).
4. **Concept Preservation:** Does **not** stem away clinically meaningful adjective/noun pairs (`peau saine` vs `peau lesee` stay distinct).

### Representative Verified Test Cases

- French ligature & apostrophe/hyphen queries: `'Protection de l’œil'` matches `'oeil'`; `"L’exposition post-exposition (AES)"` matches `'post exposition'`; `"l equipement"` matches alias `'L’équipement'`.
- Arabic bidi isolate stripping & preserved display: `'حادث التعرض للدم (\u2066AES\u2069)'` normalizes cleanly to `'حادث التعرض للدم (aes)'` while displayed `term.ar` retains `\u2066...\u2069`.
- Arabic harakat / Alef / numerals / mixed-script queries: `'معدات EPI'` matches in `ar` glossary filter; `'جلد AES'` and `'AES'` match in `ar` search index; `'PPE'` matches in `fr` mode; `'ال ١'` returns `[]` without crashing; missing `ar` fields exclude the item from `ar` index cleanly (`[]`).

---

## 13. UX Changes and Visual Limitations

### Implemented UX Improvements (No Redesign / No Gamification)

- **`AcademyGlossaryScreen.tsx` Detail Hierarchy:** Styled a clean hierarchy separating canonical `term`, labeled `abbreviations` (`Abréviations` / `الاختصارات`), `definition` (comfortable line-height `26`), localized comma-joined `aliases` (`، ` in Arabic, `, ` otherwise), top-bordered labeled `sources` (`Sources de référence` / `المصادر المرجعية` with optional `authorityOrAuthor` without implying clinical endorsement), and clickable `relatedLessons` buttons (`minHeight: 48`, semantic surface styling).
- **RTL & Narrow-Screen List Layout:** Switched `clearButton` `alignSelf` dynamically (`direction === 'rtl' ? 'flex-end' : 'flex-start'`) and added `flexWrap: 'wrap'` + `gap: 8` on `termHeader` with `flexShrink: 1` on `termTitle` to prevent action-label collisions on narrow mobile widths. Shared `filterPublishedAcademyGlossaryTerms` across screen and search logic.
- **`AcademyLessonReaderScreen.tsx` Key Terms:** Added accessible `academy-lesson-glossary-links` chip card below lesson sections (excluding terms already presented as `glossary_term` sections to prevent duplicate cards) opening the contextual modal in-place without losing reading position.
- **`src/localization/index.ts`:** Added `academy.glossary.abbreviations`, `academy.glossary.sources`, `academy.glossary.relatedLessons`, and `academy.lesson.glossaryTerms` in FR, EN, and AR, without altering Help Glossary (`glossary.term1..14`).

### Visual Limitations (Deferred to Native Android Stage)

- Jest + React Native mocks verify component tree, labels, RTL styles, accessibility roles/hints, and interaction flows at source level only; physical pixel rendering, Android RTL directional mirroring, Light/Dark contrast, OS font-scale wrapping, and touch feel must still be confirmed visually on Android at the end of the programme.

---

## 14. Schema and Validation Changes

### `src/features/academy/types.ts`

- Added union types `GlossaryTerminologyDomain` (`'exposure_clinical' | 'prevention_ipc' | 'occupational_reporting' | 'educational_meta'`) and `GlossaryEquivalenceStatus` (`'aligned' | 'needs_expert_review' | 'disputed_regional_variant'`).
- Added interface `GlossaryTerminologyReview` (`equivalenceStatus`, `unresolvedTerms?`, `rationale?`, `reviewFocus?`).
- Extended `AcademyGlossaryTerm` with optional backward-compatible fields: `abbreviations?`, `terminologyDomain?`, `clinicalSensitivity?`, `relatedLessonIds?`, `relatedObjectiveIds?`, `terminologyReview?`.

### `src/features/academy/validation.ts`

- Enforced per-locale uniqueness of normalized canonical `term` titles across active (`status !== 'withdrawn'`) glossary entries (`duplicate normalized glossary term "..."`).
- Validated `aliases` and `abbreviations` as non-empty localized string arrays per supported locale.
- Validated `terminologyDomain`, `clinicalSensitivity`, symmetry between `clinicalSensitivity` (`clinical_sensitive` / `non_clinical`) and `contentCategory` (`clinical` / `educational`), unknown/duplicate `relatedLessonIds` and `relatedObjectiveIds`, and `terminologyReview` field integrity.
- Exported read-only `getAcademyGlossaryAudit(pack): AcademyGlossaryAudit` reporting counts by status/category/domain/locale, missing locale text, missing sources, missing aliases, unlinked terms, duplicate canonical/search forms, and unresolved terminology IDs.

---

## 15. Exact Files Changed and Reasons

All `12` modified files already existed in the pre-A5 worktree (`10` ` M`, `2` `??`) and were edited strictly within A5 scope:

| File | Pre-A5 Git State | Cumulative `git diff --numstat` vs `HEAD` / File Lines | Purpose of A5 Changes |
| --- | --- | --- | --- |
| [types.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/types.ts) | ` M` | `188 ins, 1 del` | Added `GlossaryTerminologyDomain`, `GlossaryEquivalenceStatus`, `GlossaryTerminologyReview`, optional glossary metadata fields |
| [validation.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/validation.ts) | ` M` | `1,321 ins, 25 del` | Added active canonical duplicate checks, aliases/abbreviations/domain/sensitivity/relation/review validators, `getAcademyGlossaryAudit` |
| [search-utils.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/search-utils.ts) | ` M` | `69 ins, 4 del` | Hardened `normalizeAcademySearchText`, added `normalizeAcademySearchComparable` & `matchesNormalizedAcademyQuery` |
| [glossary.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/glossary.ts) | `??` | `147 lines total` | Added `getGlossaryTermSearchValues`, `filterPublishedAcademyGlossaryTerms`, `getPublishedRelatedGlossaryLessons` |
| [search-index.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/search-index.ts) | ` M` | `43 ins, 11 del` | Added `comparableSearchFields`, switched glossary indexing to `getGlossaryTermSearchValues` & `matchesNormalizedAcademyQuery` |
| [modules.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/modules.ts) | ` M` | `7,021 ins, 25 del` | Standardized all `28` `glossaryTerms` (FR/AR wording, `\u2066...\u2069`, aliases, abbreviations, A4 sources, domains, links, reviews) & `19` non-published `lesson.glossaryTermIds` |
| [index.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts) | ` M` | `1,104 ins, 106 del` | Added `academy.glossary.abbreviations`, `.sources`, `.relatedLessons`, `academy.lesson.glossaryTerms` (FR/EN/AR) |
| [AcademyGlossaryScreen.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyGlossaryScreen.tsx) | ` M` | `169 ins, 72 del` | Improved detail hierarchy (abbrs, aliases, sources, published related lessons), RTL clear alignment, narrow-screen header wrapping |
| [AcademyLessonReaderScreen.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/AcademyLessonReaderScreen.tsx) | ` M` | `395 ins, 46 del` | Added published-only `academy-lesson-glossary-links` chip card opening `academy-context-glossary-modal` |
| [glossary-foundation.test.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/glossary-foundation.test.ts) | `??` | `308 lines total` (`12` `it(` tests) | Added A5 audit test on 28 bundled terms, validation rejection tests, multilingual query & published-only related-lesson filter tests |
| [search-index.test.ts](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/__tests__/search-index.test.ts) | ` M` | `145 ins, 1 del` (`8` `it(` tests) | Added ligature, apostrophe/hyphen, bidi isolate, mixed FR/AR query, and non-collapsed `Peau saine` vs `Peau lésée` search tests |
| [academy-screens.test.tsx](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/academy/screens/__tests__/academy-screens.test.tsx) | ` M` | `984 ins, 19 del` (`66` `it(` tests) | Added A5 screen test verifying abbreviations, labeled sources, related published lessons, RTL clear alignment, and lesson key-term chips |
| [SANAD_A5_..._REPORT.md](file:///C:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_A5_ACADEMY_GLOSSARY_BILINGUAL_TERMINOLOGY_STANDARDIZATION_REPORT.md) | New `??` | Single consolidated report | Documents A5 findings, dispositions, safeguards, and A6 handoff |

---

## 16. Exact Tests and Verification Results

All checks below were executed **after the final code and test edits** (`edit_file` on `src/features/academy/modules.ts`):

| Check | Exact Command | Exit Code | Observed Result & Scope |
| --- | --- | --- | --- |
| Focused Academy Jest | `npx jest src/features/academy --runInBand` | `0` | **15/15 suites passed, 260/260 tests passed**, `0` skipped (`57.847 s`), including `12` tests in `glossary-foundation.test.ts`, `8` in `search-index.test.ts`, and `66` in `academy-screens.test.tsx` |
| Full Repository Jest | `npx jest --runInBand` | `0` | **106/106 suites passed, 1,962/1,962 tests passed**, `0` skipped (`238.212 s`) |
| TypeScript Check | `npm run typecheck` (`tsc --noEmit`) | `0` | **0 errors** across project |
| Targeted ESLint (12 A5 files) | `npx eslint src/features/academy/types.ts src/features/academy/validation.ts src/features/academy/search-utils.ts src/features/academy/glossary.ts src/features/academy/search-index.ts src/features/academy/modules.ts src/localization/index.ts src/features/academy/screens/AcademyGlossaryScreen.tsx src/features/academy/screens/AcademyLessonReaderScreen.tsx src/features/academy/__tests__/glossary-foundation.test.ts src/features/academy/__tests__/search-index.test.ts src/features/academy/screens/__tests__/academy-screens.test.tsx` | `0` | **0 errors, 0 warnings** |
| Full Repository ESLint | `npm run lint` (`eslint .`) | `0` | **0 errors**, `379` pre-existing warnings in unrelated non-A5 files (plus pre-existing `AppNavigator.academy-security.test.tsx` & `notification-localization.test.ts`; `0` warnings in non-test A5 files) |
| Git Diff Whitespace Check | `git diff --check` | `0` | **0 errors** (only pre-existing CRLF warnings on unrelated `android/...` and non-A5 `.tsx` files) |

Notes & Limitations:
- Legacy React component tests emit pre-existing `console.error` React `act(...)` warnings in stderr (`AcademyProgressScreen`, `ThemeProvider`, `AnimatedProps`); all test assertions pass.
- Jest + `tsc` + ESLint confirm **source-level logic and component behavior under RN Jest mocks** only; Android native rendering and APK runtime were deliberately excluded per SANAD staging rules.

---

## 17. Unresolved Linguistic, Editorial, and Clinical Questions

The following questions remain **open** and are explicitly surfaced via `terminologyReview` / governance notes rather than resolved without authority:

1. **`CR-Q07` Statutory Tunisian Institutional Arabic Terminology:** `التصريح` vs `البلاغ` / `الإبلاغ` (`term-declaration`); `الاحتياطات القياسية` vs `الاحتياطات المعيارية` (`term-standard-precautions`); `طبيب الشغل` vs `طبيب العمل` (`term-consultation`); plus `معدات الحماية الشخصية` vs `معدات الوقاية الشخصية` (`term-ppe`). Requires Tunisian medical linguist + occupational-health clinical adjudication across Academy and app UI (`nurse.home.newReport` vs subtitle conflict noted in A0 §11).
2. **Help Glossary vs. Academy Glossary Synchronization (`src/localization/index.ts`):** `glossary.term1..14` still retains `البلاغ (Déclaration)`, `التعرض الجلدي النافذ`, `المتابعة المصلية (Sérologie)`, and `المعجم`. Left untouched in A5 per A2/A5 boundaries to preserve Help Glossary continuity until `CR-Q07` is decided app-wide.
3. **`term-percutaneous` & `term-mucocutaneous` Clinical Scope:** Confirmation needed from Tunisian nursing educator + clinician on `التعرض عبر الجلد` vs `الاختراق الجلدي`, intact-skin vs micro-lesion wording, and whether dedicated separate entries for `Peau saine` and `Peau lésée` should be added during A6+.
4. **`M2-L1` Arabic Semantic Defect (`modules.ts` `lesson-immediate-response-boundary`):** AR text `"تساعد هذه المتابعة..."` (conflating route distinction with M4 medical follow-up) remains unapplied pending clinical lesson review.
5. **Unresolved Clinical Boundaries Affecting Definitions (`C-1`, `CR-Q02`, `CR-21`/`CR-Q08`, `G-1`/`CR-10`, `H-1`):** Antiseptic agent/concentration, ocular/mucosal rinse duration (`5` vs `5–10` vs `10–15` min), one-handed scoop recapping exception, `J0/S12` follow-up schedule, and `4h` urgency vs `48h` declaration split remain unresolved and outside A5 authority.
6. **Baraketi DOI Conflict (`source-baraketi-2026`):** `10.1016/j.ajic.2025.09.020` vs `10.1016/j.ajic.2026.10.021` remains unresolved (`bibliographicDiscrepancy.status === 'unresolved_conflict'`).
7. **Retention Policy for 10 Meta-UI Terms (`term-lesson`..`term-published`):** A0 §8.2 flagged these `10` entries as meta-platform vocabulary rather than nursing AES domain terms; A5 kept all `28` terms cleanly classified (`educational_meta`) and unlinked (`termsUnlinkedFromLessons: 9`) so A6 / editorial leadership can decide whether to archive/withdraw them cleanly or retain them.

---

## 18. Explicit Deferred Work

Per A5 §13 boundaries, all of the following remain deferred:

- **Missing AES Domain Glossary Terms (A6 / Authoring):** Authoring new governed terms absent from the current `28`-term inventory (`Prophylaxie post-exposition (PEP / TPE)`, `Antirétroviraux (ARV)`, `VIH`, `VHB` / `Vaccination hépatite B` / `Ac anti-HBs`, `VHC`, `Médecin du travail` / `Médecin référent`, standalone `Peau saine` / `Peau lésée`, `Rinçage oculaire / muqueux`, `Antiseptique`, `Certificat médical initial (CMI)`, `Sérum physiologique`, `Confidentialité / Loi 2004-63`).
- **A6–A9 Academy Curriculum & Activity Batches:** Authoring the `7` unresolved core lesson slots (`M2-03`, `M3-02/03/04`, `M4-02/03/04`), clinical boundary authoring for M1 `contentCategory` / `clinicalSensitivity` mismatches, P16 animations & P25 hotspot completion, P15 video production, and published `lesson-active-retrieval` `v1.3.1` successor transition (`glossaryTermIds`).
- **Help Glossary Synchronization:** Updating `src/localization/index.ts` `glossary.term1..14` once `CR-Q07` is signed off.
- **Clinical & Bilingual Sign-Off / Publication:** Zero content approved or published in A5.
- **Android Build, Startup Diagnostics (`RNSVGPath`), and Native Runtime Confirmation:** Strictly deferred until the end of the SANAD programme.

---

## 19. Repository Preservation Confirmation

Verified intact after A5 completion:

- **10 tracked `android/.gradle/` cache files:** Preserved untouched (`GRADLE_COUNT=10`; zero Gradle commands, APK builds, or Android cache cleanups executed).
- **Pre-existing deletion (` D src/assets/images/welcome/sanad-welcome-illustration.png`):** Preserved intact.
- **`package.json` and `package-lock.json`:** Pre-existing ` M` states preserved untouched (zero dependencies installed or upgraded in `package.json`/`node_modules`).
- **No Git Mutations:** Zero staging, committing, pushing, fetching, pulling, stashing, resetting, or branch switches.
- **No Android Execution:** Zero Gradle tasks, APK installs, ADB calls, emulator launches, or physical device tests run.
- **A1, A2 & A4 Protections Preserved:** Hermes-safe `isValidHttpsUrl`, async wrapper loading & `AcademyRevisionScreen` retry states, `supplementaryLessonIds` filtering, guest route allowlist, A2 landing hierarchy & glossary disambiguation, Arabic hamza header fix, `Favorites` header consistency, and A4 source/locator/DOI-conflict safeguards all remain intact and green.

---

## 20. A5 Source-Level Acceptance Checklist

1. All `28` existing glossary terms audited individually (`modules.ts`) — **PASS**
2. French and Arabic terminology assessed individually for grammar, register, accuracy, and RTL — **PASS**
3. Cross-language semantic differences identified and preserved without forcing false parity — **PASS**
4. All wording updates supported by linguistic/documentary evidence (reagent fix, verb agreement, neutral phrasing, pathway fix) — **PASS**
5. Unresolved clinical and regional terminology (`CR-Q07`, `C-1`, `CR-Q02`, `G-1`, `H-1`) explicitly preserved via `terminologyReview` — **PASS**
6. Verified A4 `sourceReferenceIds` attached to all `5` unsourced clinical terms + `2` curriculum educational terms without fabrication — **PASS**
7. Lifecycle and publication statuses untouched (`14` `under_clinical_review`, `14` `draft`, `0` `published`) — **PASS**
8. Published-only filtering intact across glossary list/detail, lesson chips, related lessons, and search — **PASS**
9. French ligatures/accents/apostrophes, Arabic harakat/alef/digits/bidi isolates, and mixed FR/AR search tested (`search-index.test.ts`, `glossary-foundation.test.ts`) — **PASS**
10. A1, A2, and A4 guarantees verified intact — **PASS**
11. Focused Academy Jest (`15/15`, `260/260`), full repo Jest (`106/106`, `1,962/1,962`), `typecheck`, targeted ESLint, `npm run lint`, and `git diff --check` all exit `0` — **PASS**
12. Repository preservation demonstrated (`1,018` -> `1,019` explained solely by this report; `.gradle/*`, `package.json`, `package-lock.json`, deleted illustration intact) — **PASS**
13. Single consolidated A5 report completed — **PASS**

---

## 21. Recommended Next Batch: A6

- **Current Batch:** **A5 — Academy Glossary & Bilingual Terminology Standardization** is **ACCEPTED at source level**. Execution stops here cleanly; neither A6 nor Android confirmation has started.
- **Recommended Next Batch:** **A6 — Academy Core Curriculum Gap Completion & Instructional Structuring** (governed authoring preparation for missing domain glossary concepts, M1 `contentCategory` / `feedbackSpec.clinicalBoundary` remediation alongside `lessonReviewPackages`, `7` unresolved core lesson slots / institutional-boundary placeholders, `M2-L1` Arabic `هذه المتابعة` remediation candidate preparation, and editorial disposition of the `10` meta-UI glossary terms), strictly observing external clinical-sign-off gates (`C-1`, `CR-Q02`, `CR-Q07`, `G-1`, `H-1`).
- **Required External Reviews Before Clinical Publication:** Named Tunisian clinical reviewer (PEP, first aid, follow-up, consultation deadlines), Tunisian medical linguist (`CR-Q07` Arabic harmonization across app & Academy), and nursing educational reviewer.
