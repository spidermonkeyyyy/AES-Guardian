# SANAD Academy — Research-to-Product Master Audit

**Audit date:** 2026-11-30  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `490a302c3263c04d686ac85d0c96cc59220884ba`  
**Mode:** Read-only research/product integration audit

## 1. Executive specification

SANAD's Academy should be a calm, open, offline-first learning environment for Tunisian nurses and nursing students. It should combine:

- an always-visible five-module catalogue;
- 3–5 minute micro-lessons;
- short explanatory cards;
- end-of-lesson formative checks;
- six bounded activity types;
- 2–3 node fictional scenarios;
- a unified calm feedback panel;
- non-punitive retry;
- optional bookmarking and spaced review;
- a glossary/reference experience;
- transparent learning coverage rather than clinical mastery scores;
- fully separated PFE evaluation;
- strict FR/AR equivalence and RTL accessibility;
- clinical publication gating.

The strongest evidence supports microlearning, retrieval practice, immediate explanatory feedback, active fictional scenarios, offline availability and adult-focused autonomy. The research is not a licence to publish clinical prescriptions, to calculate PEP eligibility, to create a universal follow-up schedule or to treat completion as professional competence.

## 2. Source inventory

### 2.1 Primary Programme II and III reports

| ID | Exact document | Batch | Author/source type | Date | Inspection status | Academy relevance |
|---|---|---|---|---|---|---|
| S1 | `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch1.md` | II-B1 | AI-synthesized clinical/product scoping | 29 Nov 2026 reported | Key sections and search-index read; not a separate word-for-word reread | Scope and Option A |
| S2 | `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch2.md` | II-B2 | AI-synthesized educational/curriculum design | 29 Nov 2026 reported | Key sections inspected: curriculum, learning design, navigation, accessibility, P0/P1/P2 | Critical |
| S3 | `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_3_Gamification_Serious_Games.md` | II-B3 | Gamification/serious-games synthesis | 29 Nov 2026 reported | Key sections inspected: seven activities, rewards, learning loop | Critical |
| S4 | `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch4_NSI_Epidemiology_Tunisia.md` | II-B4a | Epidemiology/scoping review | 29 Nov 2026 reported | Key findings and microlearning section inspected | High |
| S5 | `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_4_React_Native_Architecture_Offline_Implementation.md` | II-B4b | Repository/technical architecture review | 29 Nov 2026 reported | Key architecture, progress, migration and offline sections inspected | Critical |
| S6 | `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_5_Final_Integrated_Specification.md` | II-B5 | Reconciled product specification | 29 Nov 2026 reported | Key sections inspected: journeys, gamification, architecture, PFE, roadmap | Critical |
| S7 | `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md` | III-B1 | Primary-source clinical audit | 29 Nov 2026 reported | Key section/title/decision register search; full independent reread not performed | Critical |
| S8 | `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_2_PFE_Questionnaire_and_Evaluation_Methodology.md` | III-B2 | PFE methodology and instrument development | 29 Nov 2026 reported | Sections 3–4, 6–12 and 13–14 inspected | Critical |
| S9 | `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md` | III-B3 | Tunisian nursing UCD and KAP synthesis | 29 Nov 2026 reported | Key sections and UCD matrix inspected | Critical |
| S10 | `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md` | III-B4 | FR/AR content and terminology validation | 29 Nov 2026 reported | Key lifecycle, terminology and editorial rules inspected | Critical |
| S11 | `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md` | III-B5 | Tunisian privacy, ethics and institutional feasibility | 29 Nov 2026 reported | Key sections and scenario register inspected | Critical |
| S12 | `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_6_Integrated_Technical_and_Product_Audit.md` | III-B6 | Current-state technical/product audit | 29 Nov 2026 reported | Key product, architecture, stack and accessibility sections inspected | Critical |

### 2.2 Master synthesis and product governance

| ID | Document | Inspection status | Academy relevance |
|---|---|---|---|
| S13 | `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md` | Key scope and stage sections inspected | Critical |
| S14 | `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md` | Key clinical/content register inspected | Critical |
| S15 | `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md` | Key requirements and ADR register inspected | Critical |
| S16 | `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md` | Executive, pedagogy, architecture and lifecycle sections inspected | Critical |
| S17 | `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md` | Repository baseline and ADR sections inspected | Critical |
| S18 | `docs/research/master-synthesis/SANAD_RESEARCH_CONSOLIDATION_EXECUTIVE_HANDOVER.md` | Key approval and repository summary inspected | High |
| S19 | `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md` | Inventory/traceability sections reviewed | High |
| S20 | `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_FILE_INVENTORY.md` | Complete document inspected in this audit | High |

### 2.3 Supporting implementation and acceptance evidence

| ID | Document/evidence | Inspection status | Academy relevance |
|---|---|---|---|
| S21 | `docs/SANAD_BATCH_00_FRESH_BASELINE_AND_PRESERVATION_AUDIT.md` | Inspected | Repository baseline |
| S22 | `docs/SANAD_BATCH_01_PRODUCT_DECISION_AND_ARCHITECTURE_REGISTER.md` | Inspected | Frozen scope |
| S23 | `docs/SANAD_BATCH_01_CLINICAL_AND_INSTITUTIONAL_APPROVAL_PACKAGE.md` | Inspected | Approval boundaries |
| S24 | `docs/SANAD_BATCH_02_INDEPENDENT_ACADEMY_ACCESS_IMPLEMENTATION_REPORT.md` | Inspected | Guest landing implementation |
| S25 | `docs/SANAD_BATCH_03_ACADEMY_NAVIGATION_SECURITY_AND_ROUTE_GUARDS_REPORT.md` | Inspected | Navigation security |
| S26 | `docs/SANAD_BATCH_04_ACADEMY_CONTENT_ARCHITECTURE_REPORT.md` | Inspected | Current content model |
| S27 | `docs/research/open-source/SANAD_COMPONENT_INTEGRATION_CLOSURE_AUDIT.md` | Inventory-inspected | Existing component status |
| S28 | `docs/research/open-source/batch-05/BATCH_05_FULL_REPORT.md` | Key sections inspected by prior synthesis; not independently reread in full | UI candidates |
| S29 | `docs/research/functional-enhancements/` | File inventory inspected; only limited Academy relevance | Draft/deferred UX patterns |
| S30 | `docs/screenshots/` and `evidence/` | File inventory inspected; no current Academy device acceptance | Historical device accessibility evidence |

### 2.4 Missing, unavailable or not distinguished

1. Separate Perplexity and Antigravity copies of Programme II/III are not present as distinct source sets.
2. The available reports do not identify a separate Antigravity or Perplexity provenance field for each batch.
3. No “SANAD Batch 6 final scientific, clinical, educational and product blueprint” with that exact name was found. The closest is III-B6 plus the II-B5 integrated specification and master syntheses.
4. No separate Tunisian nursing mémoire files were found outside the report citations and cached XML inventory.
5. No PDF/Word primary reports were found in the repository; only XML/screenshot artifacts and the research ZIP.
6. The 60+ cached XML/JATS assets are inventoried as evidence by the master file inventory, but were not all read in this audit.
7. The archive contains the 18 master and Programme II/III documents only; it does not contain every open-source or historical report.

## 3. Evidence classification and findings catalogue

### 3.1 Evidence types

- **R1 — Primary evidence:** Direct study/report evidence with a cited population and result.
- **R2 — Expert/professional evidence:** Clinical or professional guidance with named authority.
- **R3 — Product-design evidence:** Cross-product, UCD or implementation research synthesis.
- **R4 — Technical feasibility:** Direct repository or platform evidence.
- **R5 — SANAD inference:** A proposed application of supporting evidence.

### 3.2 Findings

| Finding ID | Accurate paraphrase | Source | Evidence strength | Limitation | SANAD application |
|---|---|---|---|---|---|
| F01 | Academy access must remain independent of clinical role, incident, declaration and research participation | S13, S15, S16 | Product decision, not study result | Product-owner mandate; not evidence of learning efficacy | Public Academy route |
| F02 | Micro-lessons of 3–5 minutes fit shift-break use and reduce barriers to resuming | S2 §4.1, S9 §G.3 | R3 and UCD design-hypothesis | No direct SANAD usability trial | Card-based 3–5 minute lessons |
| F03 | Nurses in Tunisia can have variable digital literacy and low prior AES knowledge | S9 §A–D | R1/R2 regional and Tunisian studies | Population transfer varies | Zero-baseline onboarding and plain-language copy |
| F04 | 70% of Chelly's 2025 medical-student sample had no AES/BBP training | S9 §A.1 | R1, but population is medical students | Not a nurse-only estimate | Mandatory fundamentals and no assumed prior knowledge |
| F05 | Immediate AES response should be separated from documentation; first aid comes first | S6 §5.1, S16 §conflicts | R2/R5 | Exact clinical copy still requires approval | Urgent first-response entry point |
| F06 | Retrieval practice improves retention compared with passive rereading | S2 §4.2 | R1, broad educational evidence | Transfer to AES nursing knowledge needs study confirmation | End-of-lesson low-stakes checks |
| F07 | Explanatory feedback is more useful than only correct/incorrect feedback | S2 §4.4, S6 §8 | R1/R3 | Distractor and explanation quality are clinical/linguistic constraints | 3-part feedback panel |
| F08 | Immediate feedback should not publicly shame or label the learner | S2 §4.4, S6 gamification section | R2/R3 | Culture-specific application needs UCD validation | Calm icons, text and retry |
| F09 | Optional retry may support correction without changing first-attempt data | S3 §reward/progress, S6 §8.2 | R5 | Retention benefit is untested in SANAD | Immutable first attempt; latest retry flag |
| F10 | Short 2–3 node fictional scenarios support applied clinical reasoning | S2 §4.3, S3 §activities, S6 §8.1 | R1/R3 moderate | Cross-domain evidence; no SANAD outcome | Finite scenario branch cards |
| F11 | Scenario completion should not be reported as clinical competence | S3 measurement distinction, S6 §8.2 | R5 safety rule | Directly operational | “Scenario explored”, never mastery |
| F12 | A module catalogue permits non-linear learner choice | S2 §8.2–8.5 | R3 UCD | One small app implementation pattern | Five module cards; no sequential locks |
| F13 | Continue/Resume is valuable but not mandatory | S2 §8.3–8.6 | R3 | Needs progress implementation | Resume card, card index and lesson status |
| F14 | A visible module/lesson progress numerator is useful without judging mastery | S6 §8.1, S3 | R3 | False mastery risk if poorly labelled | `completed / total published lessons` |
| F15 | XP, speed scoring, levels and leaderboards are unsuitable for P0 | S3, S6 §8.1 | R2/R3 and clinical safety | Negative effects are context-dependent | Exclude all P0 |
| F16 | Punitive streaks can punish night shifts and create blind tapping | S6 §8.1 | R3/R5 | Evidence indirect | Permanently reject |
| F17 | Neutral mission framing is acceptable if modules are open | S6 §8.1 | R3 | Mission language must not imply certification | Optional P1 copy refinement |
| F18 | Spaced review is useful for delayed retention, but may be P1 rather than P0 | S2 §4.2, S6 P0/P1 | R1 broad, R5 adaptation | Not yet approved or studied in SANAD | Opt-in “à revoir” queue |
| F19 | Module and lesson search are useful, especially for experienced nurses | S2 §8.3, P1 roadmap | R3 | Indexing complexity moderate | P1 global search |
| F20 | Quick-reference cards fit just-in-time use | S2 P1 roadmap, S6 P1.5 | R3 | Clinical review required | P1 reference cards |
| F21 | Illustrations can improve recognition and communication | S2 §12, S6 P1.5 | R3 | Licensing and image accuracy | Static licensed diagrams, no animation-first design |
| F22 | Glossary access supports unfamiliar first-use terminology | S2 §8.4, S9 UCD-A06/A12 | R3/UCD | Terminology requires bilingual approval | Shared Academy/glossary search |
| F23 | French and Arabic both are essential for Tunisian nurses | S2 §10, S9 UCD-A10 | R2/R3 | Cultural/linguistic variation | Locale-specific content packs |
| F24 | Arabic copy must use modern standard Arabic and independent clinical equivalence review | S10 §6 | R2 | Resource burden | Never raw machine translation |
| F25 | Mixed Latin acronyms and numbers require Unicode bidi isolation | S10 §6 | R4/R2 | Android rendering must be physically verified | Wrap AES/VIH/VHB/VHC/PEP and units |
| F26 | Western digits, not Eastern Arabic-Indic digits, are required for current clinical copy | S10 §6.1 | R2/editorial standard | Style-policy, not clinical evidence | 0–9 everywhere |
| F27 | Screen reader, 48dp targets, contrast and logical focus are P0 | S2 §11, S9 UCD-T03–T05 | R2 standards | Automated tools cover limited issues | Accessibility primitives |
| F28 | Font scaling at 150–200% must not clip educational or clinical content | S2 §11.2, S30 historical reports | R4 | Historical device evidence is not current-worktree proof | Reverification required |
| F29 | Reduced motion must replace or suppress decorative motion | S2 §11.1.3, S6 | R2 standards | Current implementation has not been fully verified Academy-wide | Static fallback |
| F30 | Offline-first is clinically and operationally important in hospital environments | S2 §11.3, S9 UCD-A09, S12 | R1/R3 | Some sources concern LMIC/mHealth broadly | Bundle static TS/JSON and assets |
| F31 | Low-end Android and limited storage require small assets | S12 §7.1/§9, S9 UCD-T01–T06 | R4 | Must measure APK and memory | Static SVG/PNG, no video or game engine |
| F32 | No remote CMS or OTA content is needed for P0 | S16, S6 | R4/product decision | Future signed updates are optional | Pure bundled content |
| F33 | Existing Questionnaire component should not be confused with a clinical decision engine | S5 §9.2, S12 | R4/source | Existing component only models form state | Reuse presentation patterns; no clinical logic |
| F34 | Tap-to-order and tap-to-pair are more accessible than drag-and-drop | S3 §activities, S6 P0.3 | R4/R3 | No physical device evidence yet | Buttons, numbered steps and paired cards |
| F35 | MCQ, true/false, multi-select and matching all remain useful | S2, S3, S8 | R2/R3 | PFE questionnaire recommends mixed; not all formats measure equally | Academy formative use |
| F36 | Matching and ordering should be supported only with complete answer-reference validation | S4, S8 and current validator | R4 | Generic schema risk | Add validation now |
| F37 | Scenario branching should be finite and linear/near-linear at P0 | S2 §4.3, S6 | R3 | Complex adaptive trees need extra clinical copy | 2–3 node closed DAG |
| F38 | Categorisation, visual identification and timeline reconstruction may be valuable | S3/Batch 3 and batch 2 | R3 proposal | Not in closed six-type P0 | Optional extra activity contracts |
| F39 | Image/diagram interpretation is useful for PPE, exposure routes and disposal | S2 §12, S3 | R3 | Licencing and clinical accuracy | P1 static licensed image tasks |
| F40 | Audio/TTS could add accessibility but is not P0 | S2 P2, S6 P2 | R3 | Licensing, French/Arabic voice quality | Defer |
| F41 | Lesson completion is not clinical competence | S3 measurement table, S6 §8.2 | R5 governance | Essential research construct boundary | Completion label only |
| F42 | PFE knowledge tests must be separate from normal Academy activity | S8 §12, S11 | R2/R5 | Participant privacy and contamination risk | External/paper or separate research mode |
| F43 | T0/T1 raw scores must remain outside SANAD SQLite | S8, S13, S16 | Product decision | External system required | Zero research score storage |
| F44 | SUS + AIM is a pragmatic PFE usability/acceptability package | S8 §11.7 | R2 instrument guidance | Arabic AIM adaptation remains required | 10 SUS + 3–4 AIM items |
| F45 | Knowledge questionnaire should map to five domains and 25–30 items | S8 §3.4 | R2 methodological proposal | Not yet validated or clinically approved | Future PFE instrument only |
| F46 | 25% of PFE items should require application or scenario reasoning | S8 §3.5 | R2 methodological proposal | No direct performance evidence | Scenario items in PFE, not ordinary academy grade |
| F47 | Pure T/F and matching are weaker PFE formats alone | S8 §4.2 | R2 psychometric guidance | They remain useful in learning | Use primarily learning activities |
| F48 | Progress and first-attempt/retry outcomes must remain distinct | S6 §8.2, S5 §8.2 | R5 governance | The current content model has no outcome store | Future persistence design |
| F49 | Shared devices require a learner reset or anonymous local profile | S5 §5.3, S6 privacy | R2/R5 | Shared profiles can expose personal records | P1 privacy control, separate from clinical reset |
| F50 | Only published bilingual clinically reviewed content may be displayed | S10 §9, S14 | R2 governance | Approval records do not exist | Runtime compile/publish gate |
| F51 | Withdrawn content must remain traceable but hidden | S10 §9, S16 | R2 governance | UI notice behavior is not implemented | Filter and history model |
| F52 | Semantic content version changes should preserve progress | S5 §9.2, S6 | R4 proposal | Migration is not authorised | Future version-aware progress |
| F53 | A 5-module/19-lesson target is a PFE ceiling, not a mandatory same-session lesson | S6 §7.2 | R3 | Time evidence is proposed | Free navigation and resume |
| F54 | Nurse and learner profile are optional; a profile should not gate Academy access | S9 UQ-C01/UCD-A14 | R3 UCD and product decision | Personalisation evidence is unknown | No profile gate |
| F55 | Dark mode, night shift usability and variable lighting should be supported | S9 UCD-T02, S2 | R3 UCD | Device contrast testing needed | Existing ThemeProvider reuse |
| F56 | No mobile use in care should distract from immediate clinical action | S9 §D.4 | R5 safety inference | Not measured | Urgent CTA before learning |
| F57 | Clinical content must use source references and provenance | S10 §9.3 | R2 governance | Current model version field exists; no real approval record | ApprovalRecord ID needed |
| F58 | Fictional scenarios must be explicitly labelled | S3, S10 | R2/R5 safety | Must survive translation | Persistent locale banner |
| F59 | The Academy should never calculate PEP, diagnosis or lab interpretation | S6/S16/S23 | Frozen clinical boundary | Existing app does not implement it | Data/model guardrails |
| F60 | Static completion counters should never imply certification | S3/S6 | R5 safety | Professional misrepresentation risk | Neutral copy |

## 4. Research-to-feature traceability matrix

The priority method is:

1. **Educational benefit** — whether it improves comprehension, retention or safe action.
2. **Evidence strength** — R1 to R5.
3. **Nurse relevance** — direct or inferred Tunisian applicability.
4. **Safety** — clinical and privacy priority.
5. **Feasibility** — current React Native/SQLite/browser-free stack.
6. **Effort** — low, medium or high.

No numerical ranking is used because no validated SANAD-specific scoring instrument exists.

| Findings | Disposition | Intended learner/technical consequence | Implementation status |
|---|---|---|---|
| F01 | ADOPT | Public Academy entry and route guard | ALREADY IMPLEMENTED |
| F02 | ADOPT | 3–5 minute lesson and card model | NOT VERIFIED / pending lesson UI |
| F03, F04 | ADOPT | Fundamentals-first lessons, plain copy | NOT VERIFIED |
| F05 | ADOPT | Urgent orientation before documentation | PARTIALLY IMPLEMENTED; clinical branching blocked |
| F06–F09 | ADOPT | End-of-lesson checks, feedback, retry | PARTIALLY IMPLEMENTED via component patterns, no live Academy activity |
| F10, F37, F58 | ADOPT | 2–3 node fictional scenario branch | NOT VERIFIED |
| F11 | ADOPT | Scenario labels and completion copy | NOT VERIFIED |
| F12, F53 | ADOPT | Free module catalogue and non-linear navigation | ALREADY IMPLEMENTED at shell level; full module screen absent |
| F13 | ADOPT | Resume card and card index | DEFER until lesson progress persistence |
| F14 | ADOPT | Published-lesson coverage numerator | NOT VERIFIED |
| F15, F16, F60 | REJECT | No P0 XP, streak, leaderboard, level or certificate style | NOT IMPLEMENTED / aligned |
| F17 | OPTIONAL | Neutral mission framing | DEFER until curriculum exists |
| F18 | DEFER | Opt-in review queue | DEFER P1 |
| F19 | ADAPT | Search by title/glossary after modules exist | NOT VERIFIED |
| F20 | ADOPT | Quick reference cards | DEFER P1 |
| F21 | ADAPT | Static licensed diagrams | DEFER P1/P2 |
| F22 | ADOPT | Shared bilingual glossary | ALREADY IMPLEMENTED for existing glossary; Academy integration partial |
| F23–F26 | ADOPT | Locale packs and RTL/bidi rules | PARTIALLY IMPLEMENTED |
| F27–F29 | ADOPT | 48dp targets, live feedback, reduced motion | PARTIALLY IMPLEMENTED |
| F30–F32 | ADOPT | Bundled static content and no network | ALREADY IMPLEMENTED at architecture shell level |
| F33 | ADOPT | Reuse generic form semantics, not clinical logic | ALREADY IMPLEMENTED reusable component; no Academy integration |
| F34 | ADOPT | Buttons and Up/Down fallback | NOT VERIFIED |
| F35 | ADOPT | All six learning activity contracts | ALREADY IMPLEMENTED typed contracts; renderers absent |
| F36 | ADOPT | Answer reference validation | ALREADY IMPLEMENTED partial validation |
| F38 | OPTIONAL | Categorisation/timeline/image may be future types | DEFER; add only after evidence need |
| F39 | ADAPT | Static image interpretation | DEFER until clinical image approval |
| F40 | DEFER | TTS/audio | DEFER P2 |
| F41 | ADOPT | Completion != competence | ALREADY DOCUMENTED; UI not implemented |
| F42–F44 | BLOCKED | PFE-only mode and instruments | NOT IMPLEMENTED |
| F45–F47 | BLOCKED | PFE questionnaire | NOT IMPLEMENTED |
| F48 | ADOPT | Separate participation, completion and outcome state | NOT IMPLEMENTED persistence |
| F49 | ADOPT | Learner reset/shared-device privacy | DEFER; only when progress exists |
| F50–F52 | ADOPT | Publish/withdraw/version rules | PARTIALLY IMPLEMENTED typed but no reviewer evidence/real UI |
| F54 | ADOPT | No profile gate | ALREADY IMPLEMENTED Academy shell |
| F55 | ADOPT | Dark/night contrast | ALREADY IMPLEMENTED theme, Academy verification not complete |
| F56 | ADOPT | Urgent clinical route is not blocked by lesson | ALREADY IMPLEMENTED independent routes |
| F57 | ADOPT | Source/reviewer metadata | PARTIALLY IMPLEMENTED via review fields |
| F59 | ADOPT | No PEP/diagnosis engine | ALREADY IMPLEMENTED by absence |

## 5. Complete Academy learner journey

### 5.1 Entry

**Learner goal:** Learn independently.

1. Launch or enter the public Academy route.
2. No role, incident or PFE code is requested.
3. The home screen explains that content is general education.
4. A calm clinical-boundary banner states that the Academy does not replace consultation.
5. The user sees module catalogue and glossary.

**Implementation implication:** reuse `AcademyLandingScreen`, public route classification and existing `AesScreenHeader`.

### 5.2 Module discovery

Each module card shows:

- title;
- one-sentence description;
- estimated duration;
- published lesson count;
- learner coverage numerator;
- status: not started/in progress/completed in published content.

No sequence lock is permitted. Modules remain open in free navigation.

### 5.3 Lesson start

The lesson screen shows:

- module name;
- lesson title;
- estimated duration;
- objective;
- card position;
- previous/next actions;
- optional bookmark;
- reference/glossary shortcut.

A lesson starts at card 1, unless a saved local card index exists.

### 5.4 Lesson learning

Recommended card sequence:

1. one measurable objective;
2. short explanation;
3. key concept or definition;
4. one worked example;
5. warning/caution if clinically relevant;
6. short retrieval check;
7. summary/source note.

Avoid text walls and decorative motion. One clinical concept per micro-card.

### 5.5 Activity

After one or more cards:

- present one accessible activity;
- state instructions;
- provide fixed answer choices;
- disable no answer or allow intentional check;
- announce feedback politely;
- explain correctness, why distractors fail and the clinician boundary;
- offer retry without penalty;
- keep first-attempt accuracy immutable;
- return to card flow.

### 5.6 Scenario

Scenario screens:

- identify the case as fictional;
- present one 2–3 node decision sequence;
- show a consequence/debrief after each choice;
- permit retry but do not score latency;
- mark scenario explored after terminal debrief;
- never imply bedside competence.

### 5.7 Completion

Completion occurs only after the published lesson cards and required active checks are reached. The UI says `Lesson explored`, `Leçon parcourue`, or `تم استكشاف الدرس`; it does not say `clinically competent`.

### 5.8 Resume

- save card index locally;
- show `Continue Module B — Lesson 3`;
- support jumping to another module;
- never restore clinical role state;
- never require a learner profile.

### 5.9 Review

Review is optional P1:

- user can bookmark a notion;
- an entry-only review count may appear;
- no streak or OS alarm;
- missed-first-attempt items can be re-presented;
- resolution is separate from completion.

### 5.10 Glossary and references

- glossary remains public;
- search normalizes accents and Arabic text;
- show plain-language gloss first;
- expand the technical term;
- provide source/reference metadata for clinical items;
- show educational-only disclaimers.

### 5.11 PFE participation

Ordinary learning never exposes PFE mode.

PFE participation is a separate opt-in route that:

- presents consent;
- uses an opaque external/paper code;
- gives T0 without Academy feedback;
- separates Academy use from participant records;
- gives T1 later;
- stores scores outside SANAD SQLite.

## 6. Information architecture

```text
Academy
├── Home
│   ├── Independent-access banner
│   ├── Continue
│   ├── Module catalogue
│   └── Glossary / quick reference
├── Module A–E
│   ├── Overview
│   ├── Learning objectives
│   ├── Lesson list
│   ├── Module progress
│   └── Optional module reference card
├── Lesson
│   ├── Objective
│   ├── Content cards
│   ├── Activity
│   ├── Explanatory feedback
│   ├── Retry
│   └── Completion
├── Fictional scenario
├── Glossary
├── Review (P1)
└── PFE test mode (separate)
```

## 7. Activity specification

### 7.1 Common activity contract

Every activity has:

- stable ID;
- locale-specific prompt/instructions;
- accessible label;
- answer structure;
- correct representation;
- explanatory feedback;
- hint;
- provenance;
- lifecycle status;
- optional review key.

### 7.2 Activity types

| Type | P0 role | Interaction rule |
|---|---|---|
| `mcq` | Primary recognition/application | 4 choices where feasible; visible submit/check |
| `true_false` | Use sparingly | Pair with why/nuance card |
| `multi_select` | Identify multiple errors/actions | Explicit minimum/maximum |
| `ordering` | Safe sequencing | Tap or Up/Down controls; no drag |
| `matching` | Classification/gesture association | Tap left and right items |
| `scenario_branch` | Applied reasoning | 2–3 finite nodes and terminal debrief |

### 7.3 Additional activity opportunities

| Type | Finding | Disposition |
|---|---|---|
| Categorisation | Known misconception testing | ADOPT P1 after schema validation |
| Timeline reconstruction | Follow-up and sequence education | ADAPT/BLOCKED because clinical intervals require approval |
| Image/diagram hotspot | PPE and exposure-type recognition | ADAPT P1 with licensed static assets |
| Reflection prompt | Self-regulated learning | OPTIONAL/P1; not PFE scored |
| Case-video | Demonstration | REJECT P0/P1 because size and production burden; static vignette preferable |

### 7.4 Feedback specification

Feedback consists of:

1. outcome;
2. why the chosen answer is correct or unsafe;
3. clinician/subject boundary;
4. optional retry.

It must use icons plus text and `accessibilityLiveRegion="polite"`.

## 8. Progress and assessment

Keep the following constructs separate:

| Construct | UI | Persistence |
|---|---|---|
| Participation | Not started/in progress | Optional |
| Lesson completion | Lessons parcourues | Local future persistence |
| First-attempt accuracy | Self-reflection only | Immutable first flag |
| Retry resolution | Compris après révision | Latest retry state |
| Scenario explored | Scenario terminé | Optional |
| Delayed retention | À revoir/notion consolidée | P1 review state |
| PFE knowledge | T0/T1 | External to SQLite |
| Clinical competence | Never claimed | No app representation |

No XP, level, streak or leaderboard should be used to combine these measures.

### 8.1 Assessment map

Ordinary Academy checks are formative and should provide feedback.

PFE knowledge items should have:

- one domain and learning objective;
- one tested concept;
- approved clinical source;
- one correct answer and plausible distractors;
- FR/AR equivalence;
- no live Academy feedback during test mode.

Usability/acceptability:

- SUS 10 items;
- AIM 3–4 items;
- FIM optional;
- UEQ-S optional.

## 9. Gamification specification

Adopted:

- mission framing;
- module catalogue;
- calm completion numerators;
- completion markers;
- optional non-competitive bookmarks;
- scenario progression.

Rejected:

- XP;
- points;
- streaks;
- leaderboards;
- levels;
- speed timers;
- punitive hearts;
- clinical certification.

All completion messaging must say that the Academy is educational and not professional certification.

## 10. Localisation, RTL and accessibility

### 10.1 Locale rules

- FR, EN and AR content structures are independent.
- Modern Standard Arabic is used; no Darija is silently substituted.
- Missing AR never falls back to FR clinical instructions.
- Western digits are used.
- Latin acronyms are bidi-isolated.
- First-use terms are expanded.
- Buttons remain short and wrap safely at 200% font.

### 10.2 Accessibility rules

- 48dp minimum practical touch targets.
- contrast 4.5:1 for normal text and 3:1 for large text.
- icon + text for feedback.
- logical TalkBack focus.
- live region for feedback.
- reduced-motion static fallback.
- no drag-only interaction.
- no audio-only meaning.
- no flashing.
- RTL geometry for rows, chevrons and back navigation.

### 10.3 Verification still required

The existing repository has static accessibility support and historical device evidence. It does not prove the new Academy shell or future lesson UI at 200% scale and TalkBack.

## 11. Offline and content lifecycle

### 11.1 Offline

Content and illustrations ship with the APK. There is no runtime network request or CMS. The loader validates content before use.

### 11.2 Lifecycle

```text
draft -> under_clinical_review -> approved -> published
                                      |
                                  withdrawn
```

Only `published` content is active. A `withdrawn` item remains in history but is filtered from modules and activities.

### 11.3 Required metadata

The model needs to expand from basic review metadata to include:

- stable content ID;
- semantic content version;
- clinical topic;
- epistemic category;
- source reference authority/document/page;
- French and Arabic content;
- named clinical reviewer;
- named bilingual reviewer;
- approval date;
- revision date;
- withdrawal reason.

## 12. Current repository mapping

### 12.1 Already present

| Capability | Repository evidence |
|---|---|
| Independent public Academy route | `AppNavigator.tsx`, `academy-access.ts` |
| Guest/role separation | `academy-access.ts`, `use-demo-role.ts` |
| Landing placeholder | `AcademyLandingScreen.tsx` |
| Existing glossary | `HelpGlossaryScreen.tsx` |
| Existing bilingual/RTL infrastructure | `src/localization/index.ts` |
| Existing UI components | `AppText`, `AppButton`, `AesButton`, `AesCard`, `ProgressIndicator`, `CircleProgress` |
| Typed Academy module/lesson/section model | `src/features/academy/types.ts` |
| Six activity contracts | `src/features/academy/activities.ts` |
| Offline static pack and loader | `src/features/academy/modules.ts`, `loader.ts` |
| Validation framework | `src/features/academy/validation.ts` |

### 12.2 Partial

- Module definitions exist but have no lesson objects.
- Proposed lesson IDs are referenced but there are no lesson records.
- The validator does not reject unresolved module lesson references while lessons are empty.
- Feedback exists in activity contracts but no UI renderer exists.
- Lifecycle and review metadata exist but no real approval data exists.
- No card index, resume state or progress table exists.
- No spaced review or scenario state persistence exists.
- No rich section rendering exists.
- No module-detail or lesson-detail screen exists.
- The existing `Questionnaire.tsx` is reusable for form state but not for the final Academy assessment model.

### 12.3 Missing

- Bundle lesson objects.
- Lesson/module navigation screens.
- Content-card renderer.
- Six activity renderers.
- Explanatory feedback live region.
- Scenario state/reducer.
- Local progress/outcomes/review tables.
- Real review/approval records.
- FR/AR clinical content and answer keys.
- PFE test mode and instruments.
- 200% font/TalkBack acceptance for the Academy.

## 13. Migration and persistence recommendation

Do not create Migration 13 in this audit.

The future smallest PFE design should start with:

1. `academy_lesson_progress`;
2. `academy_activity_outcomes`;
3. no research attempt table in ordinary learning;
4. no milestones unless approved;
5. no review queue until spaced review is implemented.

PFE scores remain external. `research_study_attempts` is only a later academic schema decision and must remain isolated.

## 14. Prioritised implementation roadmap

No numerical score is assigned because the evidence-backed priority dimensions are named below.

### P0 — Clinical and educational foundation

1. Resolve and publish the five modules with approved learning objectives.
2. Implement module/lesson shell and 3–5 minute cards.
3. Add the glossary reference integration.
4. Implement the activity renderer and feedback panel.
5. Add 2–3 node fictional scenarios.
6. Complete FR/AR key and content validation.
7. Complete Android 200%/RTL/TalkBack acceptance.
8. Preserve the public route and clinical guard.

Dependencies: physician, Arabic clinical reviewer, supervisor and PFE instrument plan.

### P1 — Retention and support

1. Local resume and completion.
2. Optional bookmark/review queue.
3. Quick-reference cards.
4. Static licensed illustrations.
5. Continue card and module search.
6. Shared-device learner reset.

Dependencies: privacy policy and an explicit local learner-key design.

### P2 — Optional enhancement

1. Categorisation/timeline/image hotspot contracts.
2. Optional TTS.
3. Deterministic delayed review schedule.
4. Signed institutional content update.

P2 is not required for a PFE baseline.

## 15. Clinical, academic and ethical dependencies

| Dependency | Required before |
|---|---|
| Named physician | AES first aid, PEP, follow-up and clinical scenarios |
| Arabic bilingual clinical reviewer | Published Arabic and questionnaire equivalence |
| Nursing/educator cognitive debrief | Learner comprehension |
| PFE supervisor | Curriculum–instrument alignment |
| CEI/ethics/institution | Participant recruitment |
| Hospital DG/DRS/ISSI | Field access |
| Data protection/legal authority | Any participant pseudonymous data |

Ordinary published educational content requires clinical publication evidence. PFE participation requires separate ethical and institutional approval.

## 16. Beneficial findings not represented in the original Batch 4 prompt

Batch 4 should additionally represent:

1. Non-punitive retry with immutable first-attempt accuracy.
2. Separate participation, completion, outcome and competence constructs.
3. Continue/resume and card-index recovery.
4. A return-to-module and return-to-glossary workflow.
5. Opt-in review queue rather than a background streak.
6. Fictional-vignette debrief and Tanner-like reflection.
7. Tap-to-order and tap-to-pair instead of drag-and-drop.
8. Diagrams/image interpretation with licensing.
9. Quiet in-app completion, not certification.
10. Shared-device learner reset.
11. Source references visible inside content.
12. Minor/major semantic content version behavior.
13. SUS/AIM/UEQ-S and PFE construct separation.
14. Dark-mode/night-shift and 48dp/200% accessibility verification.
15. Evidence on microlearning and Tunisian nurse UCD from existing primary studies.

## 17. Unresolved questions and research gaps

1. Which exact 19 lesson titles/objectives are final?
2. Which content requires `under_clinical_review` versus neutral general education?
3. Which nurse/physician authority owns J0, J15 and M1.5/M3 wording?
4. Is an optional learner profile useful or unnecessary?
5. Which local hospital referral pathways apply at night and in out-of-hours service?
6. Which Arabic clinical terminology is institutionally preferred?
7. Will progress persist in SQLite or remain memory-only at P0?
8. Is 19 lessons too long or can 3–5 minute lessons be effectively completed in shifts?
9. Will review scheduling be a deterministic queue or no P1 feature?
10. Which physical nurse population should validate the UCD?
11. Does the existing `Questionnaire.tsx` need to be extended or superseded by a newer Academy reducer/renderer?
12. Are neutral milestones acceptable only after PFE, and if so for whom?

## 18. Quality-test conclusions

| Final quality question | Answer |
|---|---|
| Did every available relevant research document receive an explicit inspection status? | **PARTIAL:** The primary 20 report classes and the 48-file extracted research corpus inventory are explicit. Individual open-source and raw XML evidence was not all reread in full. |
| Did every useful finding receive a disposition? | **YES** within the extracted education scope. |
| Did we identify workflows beyond the six activity types? | **YES:** categorisation, image hotspots, timeline reconstruction and reflection prompts. |
| Did we distinguish learning from PFE research? | **YES:** separate constructs and storage boundaries. |
| Did we preserve independent Academy access? | **YES:** public route remains independent. |
| Did we identify clinically dependent content? | **YES:** first aid, PEP, laboratory/follow-up and scenarios are blocked. |
| Did we map adopted recommendations to the learner experience? | **YES:** journeys and traceability matrix are explicit. |
| Did implementation versus proposal status identified? | **YES:** current source and tests are distinguished from future work. |
| Did we identify content omitted by Batch 4? | **YES:** section 16 lists 15 omissions or underdevelopments. |
| Can a future agent implement from this specification without guessing the research intent? | **MOSTLY:** approval evidence, final lesson titles and persistence scope remain unresolved; they are explicitly listed. |

## 19. Final verdict

The SANAD Academy should be implemented as a calm, open, modular, offline microlearning experience. The strongest P0 design is the 5-module catalogue, 3–5 minute cards, retrieval practice, immediate explanatory feedback, accessible tap-based activities, short 2–3 node fictional scenarios and a public glossary.

The current Batch 4 implementation provides a good typed placeholder and validator foundation, but it does not provide lessons, renderers, progress or clinical approval evidence. That is correct for the P0 architecture stage.

The next implementation action should remain content/UI architecture only after the clinical and bilingual approval prerequisites are separately resolved.
