# SANAD Academy — Quality-Control Revision Report

**Revision date:** 2026-11-30  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `490a302c3263c04d686ac85d0c96cc59220884ba`  
**Mode:** Read-only research and documentation revision

**Standalone purpose:** This report records the quality-control revision of the SANAD Academy master audit, including archive reconciliation, source-inspection classifications, expanded traceability, publication governance, and precise Batch 5 boundaries. It is preserved separately from `SANAD_ACADEMY_FINAL_MASTER_AUDIT_REVISED.md`.

## 1. Executive summary

SANAD Academy should be an independent, offline-first, bilingual learning environment for Tunisian nurses and nursing students. The strongest compatible research findings support:

- 3–5 minute micro-lessons;
- active recall and formative explanation;
- free navigation among five open modules;
- short, clearly labelled fictional scenarios;
- accessible tap-based activities;
- calm progress measured as content coverage;
- FR/AR clinical equivalence and RTL;
- offline bundled content;
- complete separation from clinical records and PFE scores.

Batch 4 is a useful foundation, not an unreviewable final architecture. Preserve its stable IDs, unions, locale typing, modules, six activity contracts, lifecycle states, loader and validators. Extend it for objectives, feedback, scenario graphs, references, glossaries, resume and review only as separate, typed concerns.

The accessible research corpus is extensive, but it is not a complete primary-source archive. Traceability is complete for the identified accessible consolidated reports; it is not exhaustive for uncached original PDFs, XML/JATS assets or mémoires.

## 2. Archive reconciliation

The ZIP archive

`docs/research/research programmes 2, 3 and master synthesis.zip`

contains exactly **20 narrative documents**:

| Category | Count |
|---|---:|
| Programme II reports | 6 |
| Programme III reports | 6 |
| Master-synthesis reports | 8 |
| **Archive total** | **20** |

The `docs/research/` directory additionally contains other narratives:

| Category | Count |
|---|---:|
| Open-source integration reports | 21 |
| Functional-enhancement reports | 7 |
| Master-synthesis | 8 |
| Programme II | 6 |
| Programme III | 6 |
| **Narrative Markdown total in `docs/research/`** | **48** |

The 20 ZIP entries are not 18: the correct reconciliation is 6 + 6 + 8 = 20.

### 2.1 Provenance and duplicate analysis

The repository does not identify separate Perplexity and Antigravity originals for every Programme II or III batch. It should not infer that the available reports are separate Perplexity/Antigravity versions merely because a master inventory names an Antigravity consolidation agent.

Available distinctions:

- Programme II B1-B5 are distinct reports covering distinct subjects.
- Programme II has two distinct B4 files: one NSI epidemiology and one React Native architecture. They are complementary, not duplicates.
- Programme II B5 is a reconciled synthesis that repeats prior findings and decisions. It is a derivative/digest, not a new primary source.
- Programme III B1-B6 are distinct reports covering clinical validation, PFE methodology, UCD, bilingual content, privacy and technical audit.
- The eight master-synthesis documents are consolidated/decision products derived from and cross-referencing the Programme reports.
- `SANAD_MASTER_RESEARCH_FILE_INVENTORY.md` and the executive handover describe the research corpus but are not primary research evidence.
- Open-source and functional-enhancement reports are separate implementation-support documents, not primary clinical evidence.
- Cached XML/JATS assets are primary evidence resources, but their full set was not independently reread.

No separate original Perplexity or Antigravity file copy can be established from the archive's 20 entries alone.

## 3. Source inventory and inspection classification

### 3.0 Complete archive count

The archive and repository inventory reconcile as follows:

- **ZIP archive:** exactly 20 narrative `.md` documents (`6 Programme II + 6 Programme III + 8 master-synthesis`).
- **`docs/research/` directory:** exactly 48 narrative `.md` documents. Its 48 files comprise:
  - 6 Programme II;
  - 6 Programme III;
  - 8 master-synthesis;
  - 21 open-source;
  - 7 functional-enhancement.
- **Supporting ZIP/archive assets:** `docs/research/research programmes 2, 3 and master synthesis.zip` is a 20-document narrative copy of the core corpus, not an additional set of 20 distinct sources.
- **Evidence-cache documents:** XML/JATS, screenshot and raw evidence assets are not counted as narrative research documents. Their complete contents were not inspected.

Provenance is not interchangeable: the 20 core documents are distinct consolidated reports, but separate original Perplexity and Antigravity report identities cannot be proven from the available archive. The master inventory does identify Antigravity as a compiler/consolidator for some synthesis documents, not as a separate duplicate source set for every batch.

Inspection types:

- **FULL:** complete document inspected.
- **PARTIAL:** named sections inspected; remaining sections not inspected.
- **METADATA ONLY:** title, inventory or abstract-level information inspected.
- **UNAVAILABLE:** no accessible copy or primary text.

### 3.1 Accessible ZIP sources

| Source | Classification | Inspected sections | Remaining scope |
|---|---|---|---|
| Programme II B1 | PARTIAL | Scope, AES documentation and model sections located in search/key views | Full remaining bibliography and some clinical/product sections |
| Programme II B2 | PARTIAL | Learning objectives, microlearning, retrieval, scenarios, feedback, navigation, accessibility, P0/P1/P2 | Full remaining clinical and bibliography sections |
| Programme II B3 | PARTIAL | Gamification, activity examples, feedback, progress, exclusions | Full bibliography and remaining detailed activity analysis |
| Programme II B4 NSI | PARTIAL | Epidemiology and microlearning sections, evidence table | Remaining sections and full bibliography |
| Programme II B4 React Native | PARTIAL | Offline, architecture, progress, migration and UI findings | Remaining technical sections |
| Programme II B5 | PARTIAL | Integrated curriculum, gamification, architecture, journeys, roadmap | Remaining contradiction and owner/approval registers |
| Programme III B1 | PARTIAL | Clinical decision index and relevant approval concerns | Full clinical protocol text and complete bibliography |
| Programme III B2 | PARTIAL | Knowledge domains, scoring, validity, usability, FR/AR adaptation | Full design and bibliography remaining in some sections |
| Programme III B3 | PARTIAL | Nursing KAP, UCD needs, accessibility, low-connectivity constraints | Remaining sections and full bibliography |
| Programme III B4 | PARTIAL | Lifecycle, bilingual rules, terminology and publication workflow | Remaining terminology and full bibliography |
| Programme III B5 | PARTIAL | Scenario boundaries, privacy and institutional approval | Remaining statutory/operational detail |
| Programme III B6 | PARTIAL | Architecture, stack, gaps, comparable systems and roadmap | Remaining implementation and bibliography sections |
| Master: approved scope/roadmap | PARTIAL | Scope, stages and PFE exclusions | Remaining detailed stage and approval sections |
| Master: clinical content register | PARTIAL | Clinical item index and lifecycle concerns | Remaining item-by-item wording |
| Master: requirements/decision register | PARTIAL | Owner decisions and architectural recommendations | Remaining requirements and approval sections |
| Master: research synthesis | PARTIAL | Pedagogy, lifecycle and technical architecture | Remaining evidence and reconciliation sections |
| Master: repository reality audit | PARTIAL | Repository and implementation status | Remaining historical comparison sections |
| Master: executive handover | PARTIAL | Approval, repository and decision summary | Remaining detailed handover |
| Master: evidence/source register | PARTIAL | Inventory and evidence conventions | Remaining individual source mapping |
| Master: research file inventory | FULL | Complete top-level inventory and coverage description inspected | None |

### 3.2 Supporting corpus

The master file inventory identifies 48 narrative Markdown documents under `docs/research/`, plus open-source, functional-enhancement and acceptance reports elsewhere under `docs/`.

This revision inspected only a focused subset of those documents. The remainder is:

- open-source integration reports: PARTIAL/METADATA ONLY;
- functional-enhancement reports: METADATA ONLY/PARTIAL;
- acceptance reports and screenshots: METADATA ONLY for Academy relevance;
- cached XML/JATS assets: UNAVAILABLE for complete primary-text review from this audit;
- PDF/Word/mémoire files: UNAVAILABLE unless an accessible copy exists outside the identified research archive.

### 3.3 Exact 48-document narrative inventory

**Programme II (6):**

- `SANAD_Research_Programme_II_Batch1.md`
- `SANAD_Research_Programme_II_Batch2.md`
- `SANAD_Research_Programme_II_Batch_3_Gamification_Serious_Games.md`
- `SANAD_Research_Programme_II_Batch4_NSI_Epidemiology_Tunisia.md`
- `SANAD_Research_Programme_II_Batch_4_React_Native_Architecture_Offline_Implementation.md`
- `SANAD_Research_Programme_II_Batch_5_Final_Integrated_Specification.md`

**Programme III (6):**

- `SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md`
- `SANAD_Research_Programme_III_Batch_2_PFE_Questionnaire_and_Evaluation_Methodology.md`
- `SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md`
- `SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md`
- `SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md`
- `SANAD_Research_Programme_III_Batch_6_Integrated_Technical_and_Product_Audit.md`

**Master synthesis (8):**

- `SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `SANAD_MASTER_RESEARCH_FILE_INVENTORY.md`
- `SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- `SANAD_RESEARCH_CONSOLIDATION_EXECUTIVE_HANDOVER.md`

**Open-source (21):**

- `SANAD_ARCHITECTURAL_ADAPTATION_NEXT_INTEGRATION_REPORT.md`
- `SANAD_COMPONENT_INTEGRATION_AUDIT_SUMMARY.md`
- `SANAD_COMPONENT_INTEGRATION_CLOSURE_AUDIT.md`
- `SANAD_COMPONENT_INTEGRATION_MASTER_ROADMAP.md`
- `SANAD_COMPONENT_INTEGRATION_RECONCILIATION.md`
- `SANAD_COMPONENT_LIBRARY_MASTER_INVENTORY.md`
- `SANAD_DATE_PICKER_INTEGRATION_REPORT.md`
- `SANAD_DEPARTMENT_CODE_DOMAIN_CONTRACT.md`
- `SANAD_REMAINING_COMPONENT_OPPORTUNITIES_REPORT.md`
- `SANAD_SEARCH_BAR_INTEGRATION_REPORT.md`
- `SANAD_WAVE_3_NEXT_INTEGRATION_REPORT.md`
- `SANAD_WAVE_3_REMAINING_OPPORTUNITIES_REPORT.md`
- `open-source/batch-05/BATCH_05_FULL_REPORT.md`
- `open-source/batch-05/FEATURE_GAP_MAPPING.md`
- `open-source/batch-05/FINAL_REPORT.md`
- `open-source/batch-05/INTEGRATION_OPPORTUNITIES.md`
- `open-source/batch-05/NEW_CANDIDATE_CATALOGUE.md`
- `open-source/batch-05/NEXT_IMPLEMENTATION_BATCHES.md`
- `open-source/batch-05/PREVIOUS_BATCH_RECONCILIATION.md`
- `open-source/batch-05/README.md`
- `open-source/batch-05/REJECTED_AND_DEFERRED.md`

**Functional enhancement (7):**

- `SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_1_REPORT.md`
- `SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_1B_REPORT.md`
- `SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_2_REPORT.md`
- `SANAD_FUNCTIONAL_ENHANCEMENT_WAVE_3_REPORT.md`
- `SANAD_WAVE_3B_SUBMISSION_AUTHORIZATION_REPORT.md`
- `SANAD_WAVE_3C_DRAFT_CREATION_AUTHORIZATION_REPORT.md`
- `SANAD_WAVE_4_NOTIFICATION_ACTIONABILITY_REPORT.md`

### 3.3 Inspection totals

Using the 20 ZIP narrative documents:

| Status | Count |
|---|---:|
| FULL | 1 |
| PARTIAL | 19 |
| METADATA ONLY | 0 |
| UNAVAILABLE | 0 |

Including supporting corpus items would increase the inventory, but no exact relevant-document count can be asserted until every open-source, acceptance and evidence-cache item is enumerated and classified. The master research file inventory supplies a historical inventory, not a re-inspection of primary content.

This report therefore does not claim exhaustive coverage of the entire SANAD repository.

### 3.4 48-document directory inventory status

For the on-disk `docs/research/` narrative inventory:

| Status for this revision | Count | Scope |
|---|---:|---|
| FULL | 1 | `SANAD_MASTER_RESEARCH_FILE_INVENTORY.md` top-level inventory |
| PARTIAL | 19 | The 19 core reports whose named sections were inspected, excluding the fully inventoried master file |
| METADATA ONLY | 28 | Open-source and functional-enhancement reports whose titles/status/relevance were inventoried but whose full texts were not re-inspected |
| UNAVAILABLE | 0 narrative `.md` documents | No missing `.md` core or supporting file was identified |

The status counts are not claims that the 19 core reports were reread from first line to final line. They remain PARTIAL where this revision inspected only named sections.

Exact narrative files in `docs/research/`:

- 20 core archive reports: 6 Programme II, 6 Programme III, 8 master-synthesis.
- 21 open-source reports:
  - 12 under `open-source/`;
  - 9 under `open-source/batch-05/`.
- 7 functional-enhancement reports.

No original Perplexity report copy, Antigravity report copy, PDF, Word document, JATS/XML set, or nursing mémoire is available as a distinct source in the inspected archive. Any claim in a consolidated report that cites such a primary asset is recorded only as a secondary/derived claim unless the primary asset is later supplied.

## 4. Evidence and findings register

The following expanded findings preserve distinct recommendations rather than merging unrelated evidence.

| Finding ID | Exact source/version | Section | Evidence and population/context | Limitation/uncertainty | SANAD application | Disposition |
|---|---|---|---|---|---|---|
| EF-01 | II-B2 | §8.1–8.2 | R3: product/UCD recommendation for an independent Academy | Design recommendation, not RCT evidence | Public catalog with no clinical gate | ADOPT |
| EF-02 | II-B2 §4.1; III-B3 UCD-A03 | Learning use in 3–5 minute breaks | R3: nursing shift context | No direct SANAD time trial | Short cards and pause/resume | ADOPT |
| EF-03 | II-B2 §4.2 | Retrieval practice | R1 broad cognitive psychology | AES-specific transfer not measured | Low-stakes end-of-lesson checks | ADOPT |
| EF-04 | II-B2 §4.4 | Explanatory feedback | R1/R3 | Feedback must be clinically reviewed | Correct/rationale/distractor/boundary | ADOPT |
| EF-05 | II-B3 | Scenario-based learning | R1/R3 moderate | Scenario studies often confound simulation | 2–3 node fictional branching | ADOPT |
| EF-06 | III-B3 §A | Tunisian KAP evidence | R1/R2; Tunisian nurses/students | Student and regional samples vary | Fundamentals-first onboarding | ADOPT |
| EF-07 | III-B3 §B | Follow-up and under-reporting | R1: Baraketi 2026 and similar Tunisian sources | Population-specific behavior; not predictive for individuals | Explain follow-up and reduce stigma | ADOPT |
| EF-08 | III-B3 §C | Junior/student exposure needs | R1/R2: student nurses and trainees | Student context may not generalize | Beginner-friendly and workload-aware content | ADOPT |
| EF-09 | III-B3 §D | Digital literacy and mHealth adoption | R1/R3: variable literacy and mobile use | No postulated profile needed | Plain language and no technical jargon | ADOPT |
| EF-10 | II-B2 §11.3; III-B3 UCD-A09 | Offline hospital use | R1/R3; low-connectivity settings | General LMIC evidence is not AES-specific | Static bundled content | ADOPT |
| EF-11 | II-B2 §11.1 | TalkBack, contrast, font and touch targets | R2 standards and UCD | Static source review does not prove physical acceptance | 48dp, labels, logical focus | ADOPT |
| EF-12 | III-B4 §6 | FR/AR clinical equivalence | R2 expert/bilingual review | Named reviewers are absent | Publication gate and independent equivalence review | BLOCKED |
| EF-13 | III-B4 §6.1 | Western digits and bidi isolation | R2/R4 editorial and technical | Physical Android rendering remains to test | Locale and section metadata | ADOPT |
| EF-14 | II-B3 §gamification | Gamification and clinical trivialization | R3/R5 | Evidence is cross-domain | No P0 XP, levels or leaderboards | REJECT |
| EF-15 | II-B5 §8 | Progress and completion distinctions | R5 governance synthesis | Progress construct is not clinical competence | Participation/completion/outcome separate | ADOPT |
| EF-16 | II-B5 §8.3 | 6-step learning loop | R3 design synthesis | Not tested in SANAD | Objective/cards/check/feedback/retry/completion | ADOPT |
| EF-17 | II-B2 §8.5–8.6 | Continue/resume and lesson navigation | R3 product design | Needs storage decision | Card index and resume | ADAPT |
| EF-18 | II-B2 §8.4 | 5-module catalogue and glossary | R3 product design | Content is unapproved | Module cards and public glossary | ADOPT |
| EF-19 | II-B2 P1 roadmap | Search and quick-reference cards | R3 | Search indexing and card content are future work | P1 search/reference | DEFER |
| EF-20 | II-B3 | Tap-to-order/tap-to-pair | R3/R4 | No physical TalkBack evidence | Accessible ordering/matching controls | ADOPT |
| EF-21 | II-B2 §4.3 | Realistic consequences and debrief | R3 moderate | Fictional scenarios cannot prove bedside skill | Finite graph with terminal debrief | ADOPT |
| EF-22 | II-B5 §12 | 8 learner journeys | R5 synthesis | No direct observed SANAD trial | Public learning and separate clinical/PFE journeys | ADOPT |
| EF-23 | III-B2 §3.4 | 25–30 knowledge items across five domains | R2 methodology proposal | Not yet clinically/psychometrically validated | Future PFE instrument, not ordinary progress | BLOCKED |
| EF-24 | III-B2 §3.5 | Application-level PFE items | R2 methodology proposal | No local pilot evidence | Scenario questions in T0/T1 only | BLOCKED |
| EF-25 | III-B2 §4.1–4.2 | MCQ construction and distractor quality | R2 measurement guidance | Distractors require clinical validation | Formative and PFE schemas | ADOPT |
| EF-26 | III-B2 §11 | SUS/AIM usability and acceptability | R2 instruments | AIM/AR adaptation may be incomplete | 10 SUS + AIM after PFE; no ordinary score blending | ADOPT |
| EF-27 | III-B2 §12; III-B5 | Pseudonymization and research data separation | R2/R4 governance | Institutional/legal approval required | External T0/T1 or isolated research mode | BLOCKED |
| EF-28 | III-B5 | Local SQLite is not automatically exempt from data-governance rules | R2 legal-governance guidance | Legal interpretation requires institution/INPDP | Minimize and isolate learner data | ADOPT |
| EF-29 | II-B4 React Native | Static bundled TypeScript/JSON content | R4 repository/technical | Batch 4 already implements this | Retain loader and validator | ALREADY IMPLEMENTED |
| EF-30 | II-B4 React Native | No game engine or broad UI migration | R4 repository/technical | Compatibility constraints | Native renderer and existing components | ADOPT |
| EF-31 | III-B6 | Existing UI Kitten wrapper not required for every screen | R4 repository | Reducing provider needs a separate cleanup decision | Reuse AppText/AppIcon/React Native | ADOPT |
| EF-32 | Batch 4 source files | Stable unions and lifecycle are useful | R4 repository | Some gaps remain: objectives, feedback, scenario graph | Retain and extend | PARTIALLY IMPLEMENTED |
| EF-33 | Batch 4 validation | Answer-reference and duplicate validation are useful | R4 repository/test | Author preview and published-level checks remain weak | Harden validator | PARTIALLY IMPLEMENTED |
| EF-34 | Batch 4 modules | Five draft modules and placeholder lesson IDs | R4 repository | No lessons, objectives or clinical approval | Keep as structure; no lesson content | PARTIALLY IMPLEMENTED |
| EF-35 | Batch 4 loader | Learner loader currently exposes drafts only if includeDraft is true | R4 repository | Author-preview boundary must be enforced | Remove drafts by default and separate preview API | ADAPT |
| EF-36 | Batch 4 feedback | Feedback is a single localized string | R4 repository | No distractor/rationale/boundary/resource structure | Split feedback contract | NOT VERIFIED |
| EF-37 | Batch 4 scenario | Scenario graph lacks full node/reachability/debrief semantics | R4 repository | Graph validation incomplete | Extend scenario model | PARTIALLY IMPLEMENTED |
| EF-38 | Batch 4 source metadata | Source references are strings | R4 repository | No authority/evidence/context structure | Structured provenance | NOT VERIFIED |
| EF-39 | Batch 4 objectives | Objectives are free localized arrays | R4 repository | No objective ID/cognitive/assessment mapping | Objective objects | NOT VERIFIED |
| EF-40 | Batch 4 progress | No card resume or learner state | R4 repository | Future persistence decision | In-memory P0 or later SQLite P1 | DEFER |
| EF-41 | Batch 4 activities | Six contracts are closed P0 foundation | R4 repository | Six types are not exhaustive | Add categorisation/reflection/image/timeline where justified | ADAPT |
| EF-42 | II-B2 P1; II-B5 P1 | Spaced review and neutral milestones | R3 proposal | Owner and evidence decisions remain | P1 only; no streak/XP | DEFER |

## 5. Approval and publication governance

### 5.1 Approval responsibilities

| Responsibility | Owner | Required for |
|---|---|---|
| Clinical review | Named appropriately qualified Tunisian physician or clinical expert | First aid, PEP, laboratory, follow-up, clinical consequences, clinical distractors and answer keys |
| Nursing/educational review | Nursing educator or UCD expert | Learning objectives, instructional sequence, workplace realism, learner language and usability |
| Arabic/French linguistic review | Qualified bilingual clinical reviewer and independent French/Arabic equivalence reviewer | Terminology, sentence equivalence, negation, bidi, acronyms and high-risk translations |
| Editorial review | Editor/content owner | Structure, consistency, plain language, citations, neutral tone and layout |
| Technical validation | Technical lead/reviewers | Schema, loader, lifecycle, route isolation, offline bundle, validators, accessibility and tests |
| Institutional/academic approval | Supervisor, ethics committee, institution | PFE instruments, participant recruitment, consent and data handling |

No physician is required for purely technical type names or UI layout.

### 5.2 Content-category approval matrix

| Content category | Clinical | Nursing/education | Bilingual linguistic | Editorial | Technical |
|---|---:|---:|---:|---:|---:|
| Module title/description | If clinical, yes | Yes | Yes | Yes | Yes |
| Neutral learning objective | No, unless clinical behavior | Yes | Yes | Yes | Yes |
| General educational explanation | If clinical claim, yes | Yes | Yes | Yes | Yes |
| First-aid instruction | Yes | Yes | Yes | Yes | Yes |
| PEP/consultation guidance | Yes | Yes | Yes | Yes | Yes |
| Follow-up interval | Yes | Yes | Yes | Yes | Yes |
| Activity prompt/distractor/feedback | Yes if clinical | Yes | Yes | Yes | Yes |
| Fictional scenario | Yes if clinical consequence | Yes | Yes | Yes | Yes |
| Glossary term | Yes if clinical | Yes | Yes | Yes | Yes |
| Quick-reference card | Yes if clinical | Yes | Yes | Yes | Yes |
| UI/navigation/loader | No | Limited | As localized | Yes | Yes |

Published items must carry lifecycle-specific review evidence; a module should not inherit approval from a module title alone.

## 6. Batch 4 reconciliation roadmap

### 6.1 Retain

- stable IDs;
- discriminated unions;
- locale typing;
- five-module structure;
- lesson references;
- six contracts;
- offline loader;
- lifecycle;
- base validation;
- existing tests.

### 6.2 Extend

- objective, section, reference and feedback objects;
- scenario node/choice/terminal/debrief objects;
- attempt/retry semantics;
- glossary relations;
- resume/bookmark/review metadata;
- semantic version;
- accessibility and locale metadata;
- PFE mapping as a separate model.

### 6.3 Defer

- learner migration;
- spaced repetition;
- gamified milestones;
- adaptive routing;
- TTS;
- remote CMS or signed updates;
- real PFE storage.

### 6.4 Blocked

- clinical first aid;
- PEP guidance;
- laboratory interpretation;
- fixed or universal follow-up;
- clinical answer keys;
- PFE participation;
- T0/T1 storage.

## 7. Precise Batch 5 scope

Batch 5 should harden Batch 4 only. It should not begin Academy UI implementation or clinical content publishing.

### 7.1 Minimum static content schema extensions

Batch 5 should add, in static content:

- `LearningObjective`
- `ContentSection`
  - `learning_objective`
  - `image`
  - `comparison`
  - `action_sequence`
  - `reference_card`
  - `glossary_term`
  - `reflection_prompt`
- `FeedbackSpec`
- `SourceReference`
- `GlossaryTermRelation`
- `ScenarioNode`
- `ScenarioChoice`
- `ScenarioTerminal`
- `BilingualReviewMetadata`
- `PublicationEvidence`

No arbitrary JSON expression or executable content is needed.

### 7.2 Learner state fields

P0 can remain memory-only or use a future progress interface without a database migration:

- lesson state;
- card index;
- bookmark;
- attempt count;
- immutable first result;
- latest result;
- retry resolved;
- scenario explored;
- completion content version.

PFE scores and participant codes are not ordinary learner fields.

### 7.2.1 Static content versus learner state

| Static content field | Learner-state field | Rationale |
|---|---|---|
| Module ID/title/description/objectives | not_started/in_progress/completed | A module is immutable content; completion is learner state |
| Lesson ID/title/card list/activity IDs | card index | Cards are bundled static content; resume position is local state |
| Activity prompt/options/answer key/feedback | attempt count and last/first result | Answers and feedback are content; outcomes are learner state |
| Scenario nodes/choices/debrief | visited node and terminal completion | The graph is static; navigation state is transient |
| Locale, terminology and approval metadata | no learner equivalent | Locale is app preference; approval is content provenance |
| Source/reference and glossary IDs | no learner equivalent | Relationships are static; bookmarks may reference IDs |
| Semantic content version | no learner equivalent; learner rows store viewed/completed version | Progress can remain valid across minor and patch changes |

Static fields do not require SQLite. Learner state may remain memory-only or be deferred until a separate persistence decision is approved.

### 7.3 Deferred fields

Defer until persistence is approved:

- persistent learner key;
- SQLite progress table;
- spaced-review schedule;
- milestone records;
- research attempt table;
- remote progress sync.

### 7.4 Validation additions

Reject:

- unresolved module-to-lesson references;
- unresolved lesson-to-activity references;
- unresolved objective-to-assessment references;
- unknown scenario nodes or choices;
- scenario cycles that cannot reach a terminal debrief;
- missing terminal debrief;
- duplicate IDs across all content collections;
- missing feedback in FR/EN/AR;
- missing clinical boundary for clinical activity;
- missing source evidence for published clinical content;
- missing clinical/linguistic/educational approval evidence at the appropriate item level;
- published withdrawn content;
- a published content pack without a published review manifest.

Invalid fixtures must demonstrate:

- unknown IDs;
- duplicate sections/objectives;
- missing locale;
- broken matching/ordering;
- unreachable scenario branch;
- cycle without terminal path;
- missing debrief;
- approval evidence missing;
- withdrawn item referenced by active module.

### 7.5 Author preview versus learner loader

- default loader: published items only;
- author preview: explicit opt-in API/flag for draft and under-review content;
- no author-preview flag in normal navigation;
- preview clearly labels draft status and is not a learner route;
- pack validation runs before preview and learner loading;
- withdrawn content is never returned.

### 7.6 Batch 4 backward compatibility

Preserve:

- existing stable IDs;
- existing unions;
- existing lifecycle states;
- existing locale keys;
- existing five modules;
- existing six activities;
- existing loader entry point.

Extensions should be optional fields or additive unions, not a replacement of the existing model.

### 7.7 Migration implications

No Batch 5 migration should be created only to support static content.

Future migration is justified only by a specific approved persistence requirement. The smallest candidate is lesson resume/progress. Activity outcomes and spaced review should remain separate decisions.

PFE research data must not enter any Academy progress migration.

### 7.8 Tests and acceptance

Tests must cover:

- valid and invalid static fixtures;
- FR/EN/AR completeness;
- duplicate IDs;
- unresolved references;
- scenario reachability and terminal debrief;
- lifecycle transitions;
- author-preview boundary;
- learner loader publication filter;
- activity answer references;
- feedback field completeness;
- objective-to-activity mapping;
- current Batch 4 existing tests.

Batch 5 is ready to begin only for schema/validation hardening, not clinical content or learner persistence.

## 8. Current implementation versus proposed capabilities

### Already implemented

- public Academy route;
- guest/role guard;
- landing shell;
- existing glossary;
- typed model;
- five draft modules;
- six activity contracts;
- offline static pack and loader;
- lifecycle and basic validation.

### Partially implemented

- objective metadata;
- locale completeness;
- approval evidence;
- scenario graph;
- feedback structure;
- source provenance;
- learner progress concepts.

### Not implemented

- lesson records and lesson UI;
- section renderer;
- activity renderers;
- immutable attempt state;
- card resume;
- revision/bookmark/review;
- PFE separation in application routes;
- clinical publication evidence;
- physical 200%/TalkBack acceptance.

## 9. Unresolved decisions and blockers

Before clinical publication:

- exact physician and Arabic reviewer;
- final learning objectives;
- 19 proposed lesson titles and scope;
- local first-aid and follow-up wording;
- local referral/night-shift pathway;
- PFE instrument and validation plan;
- ethics, consent and institutional permissions;
- learner persistence policy;
- shared-device reset policy.

Batch 5 architecture hardening can proceed independently of these; clinical and PFE content remains blocked.

## 10. Final readiness verdict

**Traceability verdict:** COMPLETE for the 20 accessible ZIP narrative documents in terms of source inventory, but not exhaustive for uncached primary PDFs, XML/JATS assets, mémoires or every supporting report.

**Document count verdict:** 20 core narrative documents are in the archive; 48 narrative Markdown documents are present under `docs/research/` (6 Programme II, 6 Programme III, 8 master-synthesis, 21 open-source and 7 functional-enhancement). Additional reports and evidence assets exist outside or beside the core archive.

**Inspection verdict:** For the 20 core archive entries, 1 report is FULL, 19 are PARTIAL and none is confirmed UNAVAILABLE. Across the 48 on-disk narrative documents, support reports remain METADATA ONLY/PARTIAL unless independently reread. Primary XML/JATS assets and PDF/mémoire sources remain UNAVAILABLE for complete review.

**Batch 4 verdict:** Retain and extend. It is a valid typed foundation.

**Batch 5 verdict:** Ready to begin only as a schema, validator and author-preview/learner-loader hardening batch. It is not ready to begin clinical content, UI rendering or persistent learner/PFE implementation.

**Recommended next batch:** Batch 5 architecture hardening with static schema and validation only.
