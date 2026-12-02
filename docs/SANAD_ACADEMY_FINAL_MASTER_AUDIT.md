# SANAD Academy — Final Research-to-Product Master Audit

**Audit date:** 2026-11-30  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch:** `migration/aes-guardian`  
**HEAD:** `490a302c3263c04d686ac85d0c96cc59220884ba`  
**Mode:** Read-only documentation and architecture reconciliation

## 1. Executive summary and overall verdict

SANAD Academy should be a calm, open, offline-first educational environment for Tunisian nurses and nursing students. It is an independent third pillar of SANAD, not a prerequisite-gated clinical workflow or PFE instrument.

The strongest compatible findings are:

- short 3–5 minute micro-lessons;
- open, non-linear access to five modules;
- retrieval practice and low-stakes quizzes;
- immediate, explanatory, non-punitive feedback;
- short fictional scenarios with visible debrief;
- an existing glossary and static quick-reference pattern;
- offline bundled FR/AR content;
- accessible native controls, 48dp targets and RTL support;
- progress presented as coverage rather than clinical mastery;
- strict separation of ordinary learning, research instruments and clinical records.

Batch 4 is a valid foundation. It established stable identifiers, locale typing, five modules, six activity contracts, lifecycle states, bundled loading and validation. It should be retained and extended. A rewrite is not justified.

## 2. Scope and audit methodology

This report consolidates the earlier master audit with direct reconciliation of:

- `src/features/academy/types.ts`
- `src/features/academy/activities.ts`
- `src/features/academy/modules.ts`
- `src/features/academy/loader.ts`
- `src/features/academy/validation.ts`
- `src/features/academy/index.ts`
- `src/features/academy/__tests__/academy-content.test.ts`

Evidence was also traced to:

- Programme II reports
- Programme III reports
- Master syntheses and decision registers
- Existing Academy and navigation implementation reports
- Current source and test conventions

Evidence classes:

- **Primary research:** study population, method and reported result.
- **Expert/professional:** clinical or professional guidance.
- **Product design:** UCD or cross-product design synthesis.
- **Technical:** repository or platform feasibility.
- **SANAD inference:** a proposed application of weaker or broader evidence.

An inference is not presented as a clinical or academic fact.

## 3. Complete source inventory and inspection status

### 3.1 Programme II

| Source | Status | Academy relevance |
|---|---|---|
| `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch1.md` | Key sections inspected | Scope and AES workflow |
| `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch2.md` | Major sections inspected: curriculum, learning design, navigation, accessibility, P0/P1/P2 | Critical |
| `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_3_Gamification_Serious_Games.md` | Major sections inspected: serious games, activities, feedback, rewards | Critical |
| `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch4_NSI_Epidemiology_Tunisia.md` | Key evidence and microlearning sections inspected | High |
| `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_4_React_Native_Architecture_Offline_Implementation.md` | Key technical/offline/migration sections inspected | Critical |
| `docs/research/research-programme-ii/SANAD_Research_Programme_II_Batch_5_Final_Integrated_Specification.md` | Major reconciled specification sections inspected | Critical |

### 3.2 Programme III

| Source | Status | Academy relevance |
|---|---|---|
| `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md` | Key protocol and decision sections inspected | Critical |
| `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_2_PFE_Questionnaire_and_Evaluation_Methodology.md` | Knowledge blueprint, validity, FR/AR, PFE design and usability sections inspected | Critical |
| `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md` | Nursing needs, barriers, UCD matrix and accessibility sections inspected | Critical |
| `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md` | Terminology, lifecycle, Arabic and publication sections inspected | Critical |
| `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md` | Privacy, scenarios and institutional feasibility sections inspected | Critical |
| `docs/research/research-programme-iii/SANAD_Research_Programme_III_Batch_6_Integrated_Technical_and_Product_Audit.md` | Architecture, technical stack, journeys and roadmap sections inspected | Critical |

### 3.3 Master synthesis and project reports

Inspected:

- `docs/research/master-synthesis/SANAD_APPROVED_SCOPE_CANDIDATE_AND_IMPLEMENTATION_ROADMAP.md`
- `docs/research/master-synthesis/SANAD_CLINICAL_CONTENT_AND_VALIDATION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_REQUIREMENTS_AND_DECISION_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_SYNTHESIS_AND_PROJECT_REFERENCE.md`
- `docs/research/master-synthesis/SANAD_REPOSITORY_REALITY_AND_ARCHITECTURE_AUDIT.md`
- `docs/research/master-synthesis/SANAD_RESEARCH_CONSOLIDATION_EXECUTIVE_HANDOVER.md`
- `docs/research/master-synthesis/SANAD_MASTER_EVIDENCE_AND_SOURCE_REGISTER.md`
- `docs/research/master-synthesis/SANAD_MASTER_RESEARCH_FILE_INVENTORY.md`
- Batch 0–4 SANAD implementation reports
- Existing component and acceptance reports selected for Academy/UI relevance

### 3.4 Archive gaps

The archive at `docs/research/research programmes 2, 3 and master synthesis.zip` provides the 18 master and Programme II/III documents. It does not itself distinguish separate Perplexity and Antigravity source copies.

The available repository does not provide:

- separate original Perplexity and Antigravity reports;
- every cached XML/JATS asset;
- every primary nursing mémoire or PDF identified only by citation;
- a report with the exact title “SANAD Batch 6 final scientific, clinical, educational and product blueprint”; III-B6 and II-B5 are the closest consolidated sources.

Accordingly, traceability is complete for the accessible consolidated corpus but not for every uncaptured primary PDF/XML. Those gaps are not silently resolved.

## 4. Consolidated evidence register

### 4.1 Major findings

| ID | Research finding | Source | Evidence strength | Limitation | SANAD application |
|---|---|---|---|---|---|
| AE-01 | Academy access must be independent of clinical role and AES/research participation | Owner decision; master synthesis | Product decision | Not a learning-efficacy result | Public Academy route |
| AE-02 | 3–5 minute learning units fit nurse shift use | Programme II-B2; Programme III-B3 | UCD/design evidence | No direct SANAD time trial | Micro-cards and optional pause/resume |
| AE-03 | Retrieval practice improves retention over passive rereading | Programme II-B2 | Strong broad evidence | AES-specific transfer requires validation | End-of-lesson formative checks |
| AE-04 | Explanatory feedback is more valuable than correct/incorrect only | Programme II-B2/B3 | Strong educational evidence | Distractors and explanations require clinical review | Outcome/rationale/boundary feedback |
| AE-05 | 2–3 node fictional scenarios support application and clinical reasoning | Programme II-B2/B3/B5 | Moderate; some simulation evidence is confounded | No SANAD bedside outcome evidence | Finite scenario DAG |
| AE-06 | Open, non-linear module choice reduces cognitive and workflow barriers | Programme II-B2 | UCD/product evidence | Requires future learner usability testing | Five-module catalogue with no locks |
| AE-07 | Progress should mean coverage, not mastery or clinical competence | Programme II-B3/B5 | Governance/inference | Explicitly operational | Lesson coverage numerators |
| AE-08 | XP, levels, streaks and leaderboards are unsuitable P0 choices | Programme II-B3/B5 | Expert/design and safety evidence | Cultural and study effects vary | Reject P0; no certification-like ranking |
| AE-09 | Spaced review is valuable for retention but not mandatory P0 | Programme II-B2/B5 | Moderate broad evidence | SANAD retention study absent | Optional P1 review queue |
| AE-10 | French and Arabic must be clinically equivalent, not merely translated | Programme III-B4 | Expert/professional evidence | Requires named reviewers | Bilingual publication gate |
| AE-11 | Arabic uses Western digits, bidi isolation and RTL-native layout | Programme III-B4 | Technical/editorial standard | Physical device verification required | Locale and accessibility metadata |
| AE-12 | Offline access is critical in hospitals and low-connectivity settings | Programme II-B2; Programme III-B3/B6 | Product and UCD evidence | Some mHealth evidence is general, not AES-specific | Bundled static content |
| AE-13 | 48dp targets, contrast, logical focus and reduced motion are P0 | Programme II-B2; Programme III-B3 | Accessibility standards | Static source inspection cannot replace TalkBack testing | Reuse existing native primitives |
| AE-14 | PFE T0/T1 data must be separate from ordinary learning | Programme III-B2/B5 | Research/privacy governance | Institutional approval still required | External/paper or isolated research mode |
| AE-15 | Learning completion must not be treated as clinical competence | Programme II-B3/B5 | Governance/safety inference | Operationally essential | Neutral completion copy |

## 5. Research-to-product traceability matrix

| Finding | Disposition | SANAD product decision | Batch 4 status |
|---|---|---|---|
| AE-01 | ALREADY IMPLEMENTED | Public Academy route and guest guard | Route shell exists |
| AE-02 | ADOPT | 3–5 minute lesson cards | Model lacks lesson UI |
| AE-03 | ADOPT | End-of-lesson retrieval checks | Activity contracts exist; renderer absent |
| AE-04 | ADOPT | Structured feedback | Feedback needs decomposition |
| AE-05 | ADOPT | Fictional branching with debrief | Scenario contract requires extension |
| AE-06 | ADOPT | Free five-module catalogue | Module shell exists; lesson objects absent |
| AE-07 | ADOPT | Coverage numerators | Progress persistence absent |
| AE-08 | REJECT | No P0 XP/streak/leaderboard/level | Aligned; no implementation |
| AE-09 | DEFER | Optional spaced review | Not implemented |
| AE-10 | BLOCKED | FR/AR clinical publication | No content approval evidence |
| AE-11 | ADOPT | RTL/bidi/Western digits metadata | Locale typing exists; deeper metadata absent |
| AE-12 | ADOPT | Static bundled packs | Loader exists |
| AE-13 | ADOPT | Accessible native controls | Existing components; Academy device verification missing |
| AE-14 | ADOPT | PFE research separation | No PFE schema, and T0/T1 remain external |
| AE-15 | ADOPT | Completion is coverage | No learner progress UI yet |

Additional dispositions:

- Categorisation: ADAPT P1.
- Timeline reconstruction: ADAPT/BLOCKED until clinical intervals are approved.
- Image hotspots: ADAPT P1 with licensed static assets.
- Reflection prompts: OPTIONAL P1.
- Video/case video: DEFER/REJECT P0-P1 because of payload and production burden.
- TTS: DEFER.
- Adaptive routing: DEFER.
- Gamified milestones: OPTIONAL only after PFE; no XP or clinical credential.
- Signed remote content updates: DEFER outside P0.
- Spaced repetition: DEFER P1/P2 until ordinary progress exists.

## 6. Batch 4 architecture reconciliation

### 6.1 Foundations to retain

The following are defensible and should be retained:

- stable IDs;
- discriminated TypeScript unions;
- FR/EN/AR locale typing;
- the five-module structure;
- lesson references;
- six bounded activity contracts;
- bundled local pack concept;
- deterministic loader;
- five lifecycle states;
- duplicate, reference and answer validation;
- existing Jest and strict TypeScript conventions;
- separation from clinical SQLite.

### 6.2 Foundations to extend

#### Structured content sections

Batch 4 supports:

- explanatory text
- key concept
- definition
- structured list
- warning
- fictional scenario
- summary
- source note

Extend with:

- `learning_objective`
- `image`
- `comparison`
- `action_sequence`
- `reference_card`
- `glossary_term`
- `reflection_prompt`
- `knowledge_check`

Each section should carry stable ID, locale status, accessible alternative text, content status, source/reviewer metadata and optional assessment objective mapping.

#### Learning objectives

Replace bare `LocalizedText[]` objectives with objects containing:

- stable objective ID;
- localized statement;
- cognitive level;
- measurable behavior;
- prerequisite objective IDs;
- lesson/module relationship;
- assessment activity IDs;
- PFE item IDs when separately approved.

#### Feedback

`feedback: LocalizedText` is too monolithic. Split it into:

- outcome text;
- correct-answer rationale;
- distractor-specific explanation;
- clinical boundary;
- retry prompt;
- related glossary/reference IDs;
- locale-specific accessibility label.

The UI must announce feedback in a live region and offer retry without changing immutable first-attempt accuracy.

#### Retry semantics

Add a future activity attempt state with:

- attempt count;
- immutable first-attempt result;
- latest attempt result;
- retry-resolved state;
- scenario completion state;
- retry timestamp;
- content version.

#### Scenario graphs

`scenario_branch` should model:

- stable node ID;
- node type;
- localized scenario text;
- choices;
- choice-specific feedback;
- next-node relation;
- terminal node flag;
- terminal debrief;
- replay behavior;
- unreachable-node validation;
- cycle detection;
- fictional-case label.

#### Source and reference provenance

Replace string source references with structured records containing:

- authority;
- title;
- publication date;
- page/section;
- evidence strength;
- population/context;
- geographic transferability;
- limitations/conflicting evidence;
- retrieval URL or local artifact ID if available.

#### Glossary relations

Add:

- stable glossary term IDs;
- term aliases;
- French/English/Arabic definitions;
- lesson and activity references;
- first-use/explained-in-context status;
- locale-specific terminology approval.

#### Resume and revision

Add future metadata for:

- card index;
- lesson state;
- bookmark;
- review reason;
- review due state;
- completion content version;
- minor/major patch behavior;
- withdrawal notice.

#### Progress and assessment separation

Static content, ordinary learning progress, formative attempts and PFE attempts must remain separate structures. No PFE score should be written beside ordinary progress.

#### Accessibility metadata

Add:

- heading level;
- accessibility label;
- decorative/meaningful image flag;
- reading order;
- live-region mode;
- touch target policy;
- bidi/RTL marker;
- locale font role;
- reduced-motion alternative.

### 6.3 Missing activity opportunities

| Capability | Verdict | Rationale |
|---|---|---|
| Categorisation | ADOPT P1 | Useful for classification and misconception training |
| Timeline reconstruction | ADAPT/BLOCKED | Useful but clinically sensitive if timelines are used |
| Image hotspot | ADAPT P1 | Useful for PPE/exposure recognition; needs licensed assets |
| Reflection prompt | OPTIONAL P1 | Supports learning without PFE scoring |
| Cloze/fill-in | DEFER | Low additional evidence benefit and localization cost |
| Case-video | REJECT P0/P1 | Payload and production burden; static debrief is preferable |
| TTS | DEFER | Research value exists, but voice production/licensing is not P0 |

The six existing contracts are not a maximum; they are a P0 closed vocabulary that may be extended by stable discriminated unions.

### 6.4 Validator and loader corrections

Before production use:

1. `includeDraft: true` must be an explicit author-preview option and never the learner loader default.
2. Lesson references must fail when no lessons exist.
3. Every published module, lesson, section, activity and scenario must have locale and approval evidence.
4. Withdrawn content must never remain reachable from a published module.
5. Scenario graphs must reject unreachable nodes, cycles and missing terminal debrief.
6. Matching, ordering and scenario answers must reference real IDs.
7. Feedback must require FR/EN/AR content and a clinical boundary for clinical items.
8. Duplicate IDs must be checked across modules, lessons, sections, objectives, activities and glossary terms.
9. Module and pack lifecycle must be consistent.
10. The loader should return clear missing-locale and missing-approval information, not silent fallback.

## 7. Definitive Academy information architecture

```text
Academy
├── Public entry
├── Independent Academy home
│   ├── Continue/resume
│   ├── Five module catalogue
│   ├── Glossary
│   └── Quick references
├── Module
│   ├── Overview
│   ├── Objectives
│   ├── Lesson list
│   ├── Coverage
│   └── References
├── Lesson
│   ├── Objective
│   ├── 3–5 minute cards
│   ├── Section renderers
│   ├── Activity
│   ├── Feedback
│   ├── Retry
│   └── Completion
├── Scenario
├── Glossary
├── Review queue (P1)
└── PFE mode (separate; approval required)
```

No clinical record, role, declaration or PFE code is required to enter public learning.

## 8. Curriculum and learning-objective model

The five working modules remain:

1. Comprendre les AES
2. Réagir immédiatement
3. Consulter sans délai
4. Comprendre le suivi
5. Prévenir les AES

The current 19 proposed micro-lessons are a ceiling/working target, not approved clinical lesson content.

Each objective must state:

- stable ID;
- measurable learner behavior;
- cognitive level;
- supporting evidence/source;
- lesson/assessment relationship;
- bilingual status;
- approval status.

No prerequisite lock should prevent free learning. Prerequisites may be presented as recommendations only.

## 9. Content-section and activity architecture

Content sections should remain discriminated and closed:

- text/explanation
- key concept
- definition
- structured list
- action sequence
- warning/caution
- fictional scenario
- image/diagram
- comparison
- reference card
- glossary term
- reflection prompt
- summary/source note

Activities remain a closed typed vocabulary:

- MCQ
- true/false
- multi-select
- ordering
- matching
- scenario branch
- categorisation P1
- timeline P1/blocked
- image hotspot P1
- reflection P1

No arbitrary runtime code, JSON expressions or clinical DSL is permitted.

## 10. Feedback, retry and scenario architecture

Feedback must never shame or imply competence. It should use:

1. outcome;
2. concise rationale;
3. distractor-specific explanation;
4. clinical/subject boundary;
5. retry or next action;
6. related reference/glossary link.

Retry is non-punitive. First-attempt correctness remains immutable once set. Latest correctness and retry resolution are separate states.

Scenario completion means all terminal debrief was reached, not clinical competence.

## 11. Reference resources and glossary

The Academy needs:

- a static glossary;
- one-term-first explanations;
- FR/AR terminology IDs;
- source/reference cards;
- citation authority and section/page;
- evidence-strength and limitation metadata;
- links by stable content ID;
- downloadable or printable quick-reference cards only after clinical approval.

The existing `HelpGlossaryScreen` can serve as an integration reference, but the new Academy glossary should not depend on clinical role or incident state.

## 12. Progress, revision and gamification

Constructs must remain separate:

- participation;
- lesson completion;
- card resume;
- first-attempt accuracy;
- retry resolution;
- scenario explored;
- bookmarked notion;
- optional delayed review;
- PFE score.

Neutral progress numerators are appropriate. A streak, XP, level or leaderboard is not.

Completion copy must say “lesson parcourue” or equivalent, not “trained,” “certified,” or “clinically competent.”

Semantic version rules:

- patch: preserve completion;
- minor: preserve history and update denominator where necessary;
- major: preserve history and show a calm clinical revision notice;
- withdrawn: hide content while preserving audit history.

## 13. Localization and accessibility

Requirements:

- independent FR/EN/AR content;
- no missing Arabic clinical fallback to French;
- MSA and terminology reviewer sign-off;
- Western digits;
- Unicode bidi isolation for Latin acronyms and mixed units;
- RTL rows, back chevrons and layout;
- 48dp practical targets;
- contrast and font scaling;
- logical TalkBack focus;
- live feedback region;
- reduced motion;
- icon plus text feedback;
- no drag-only interaction;
- section and activity alternative text.

Physical 200% font and TalkBack verification remains mandatory before release; static evidence is insufficient.

## 14. Offline and technical architecture

Keep Approach B:

- local typed content packs;
- native React Native renderers;
- existing UI Kitten/Eva provider untouched;
- existing AppText/AppButton and theme primitives;
- existing Reanimated/SVG primitives;
- no new game engine;
- no network CMS;
- no remote runtime content;
- no SQLCipher or migration for the P0 content-only architecture.

Future learning progress should use local SQLite only after a schema and privacy decision. PFE T0/T1 scores remain outside it.

## 15. Clinical, academic, privacy and research safeguards

### Approval-blocked content

No publication before appropriate approval for:

- first-aid sequences;
- antiseptics and rinse durations;
- PEP and 72-hour framing;
- J0/J15/M1.5/M3 schedules;
- HIV/HBV/HCV follow-up;
- local referral arrangements;
- clinical distractor/answer keys;
- scenario nodes with clinical consequences.

### Academic and institutional

Required for PFE:

- supervisor approval;
- questionnaire validation;
- ethics clearance;
- ISSI/hospital permission;
- consent and pseudonymization;
- retention/destruction policy;
- legal/data-protection review.

Ordinary Academy access must not expose PFE participation or gate learning.

## 16. Current implementation versus proposed capabilities

### Already implemented

- public Academy route and guest guard;
- Academy landing shell;
- existing glossary;
- typed module and pack model;
- six activity contracts;
- static offline loader;
- lifecycle and basic validation;
- content and test conventions.

### Partially implemented

- module objectives;
- FR/EN/AR data;
- locale completeness;
- publication gating;
- source/approval metadata;
- scenario answer structures;
- validator coverage.

### Not implemented

- lesson objects;
- lesson/module detail UI;
- section renderer;
- activity renderer;
- deconstructed feedback;
- retry state;
- card resume;
- progress/outcomes;
- bookmark/review;
- PFE mode;
- final clinical content;
- 200%/TalkBack Academy acceptance.

## 17. Prioritized implementation roadmap

### Batch 5 — Schema and validation hardening

**Objective:** make Batch 4 content safe and complete.

**Work:**
- objective objects;
- structured section types;
- structured feedback;
- reference catalog;
- glossary relationships;
- scenario graph fields;
- retry metadata;
- unreachable/withdrawn/content-reference validation;
- author-preview-only draft loading.

**Dependencies:** model freeze and clinical metadata design.

**Acceptance:** invalid fixtures fail clearly; learner loader exposes published content only; all published items require approval evidence.

### Batch 6 — Lesson and module UI

**Objective:** provide the independent catalogue and lesson reader.

**Work:** module overview, lesson list, 3–5 minute card flow, resume, back/next and references.

**Dependencies:** Batch 5 and UI patterns.

**Acceptance:** all five modules render; free navigation works; 200%/RTL smoke tests pass.

### Batch 7 — Activity renderer

**Objective:** implement the six P0 contracts with accessible controls.

**Work:** MCQ, true/false, multi-select, ordering, matching and scenario renderer.

**Dependencies:** feedback model and clinical/scenario approval.

**Acceptance:** no drag-only controls, correct answer validation and polite feedback.

### Batch 8 — Optional expanded activities

**Objective:** add categorisation, reflection and, where approved, image/timeline activities.

**Dependencies:** clinical and asset approval.

**Acceptance:** no approved PFE or clinical content is leaked into ordinary learning.

### Batch 9 — Progress and resume

**Objective:** remember non-clinical learning state.

**Work:** learner-key decision, card index, lesson completion, immutable first-attempt outcomes, retry state and review queue.

**Dependencies:** privacy decision and possible Migration 13-like schema, but no PFE scores.

**Acceptance:** reset separation and migration tests.

### Batch 10 — FR/AR Academy content and glossary

**Objective:** publish only approved bilingual educational content.

**Dependencies:** physician, Arabic reviewer, nursing educator and owner.

**Acceptance:** bidirectional term equivalence and physical Arabic RTL/TalkBack verification.

### Batch 11 — PFE research package

**Objective:** implement external or strictly isolated research workflows.

**Dependencies:** supervisor, ethics, institution and questionnaire validation.

**Acceptance:** no T0/T1 or participant identity in ordinary Academy SQLite.

## 18. Unresolved decisions, approvals and research gaps

1. Which exact 19 lesson objectives and titles are canonical?
2. Who may approve each clinical claim and scenario?
3. Which Arabic terminology and local referral route are authoritative?
4. Is learner progress persistently required for P0 or may it remain deferred?
5. How should shared-device learner keys and reset work?
6. Is a review queue useful enough to delay PFE and justify persistence?
7. Which neutral progress labels are approved and never mistaken for competence?
8. Which PFE usability instrument translations are validated?
9. Can existing `Questionnaire.tsx` be reused safely or should it remain separate from content activities?
10. Which 200%/TalkBack/RTL acceptance tests are device-accepted?
11. Are categorisation, timeline and image-hotspot activities supported by the PFE objective or only optional content?

## 19. Final completeness and quality-control checklist

- Independent Academy access remains defined.
- Five modules are accounted for.
- Batch 4 is reconciled without a rewrite.
- Six activity types are not treated as exhaustive.
- Clinical publication and PFE separation are explicit.
- Source and review provenance are required.
- Drafts are not learner-visible.
- Scenarios require graph and debrief validation.
- Progress is separated from clinical and research data.
- Offline and accessibility requirements are included.
- Proposed content is not falsely described as implemented.
- Existing files are preserved.

## 20. Final verdict

Batch 4 should remain the foundation. The next safe implementation should be a schema/UI hardening batch, followed by lesson/module UI and accessible activity rendering. Clinical content, PFE instruments and participant storage must remain blocked until their separate approvals exist.
