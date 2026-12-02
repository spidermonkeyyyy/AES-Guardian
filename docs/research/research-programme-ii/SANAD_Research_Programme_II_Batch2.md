# SANAD — Research Programme II
## Batch 2: Independent Educational Experience, Nursing Curriculum & Learning Design

**Research date:** 29 November 2026
**Project:** SANAD — AES Documentation, Care, Follow-up and Prevention
**Status:** Research only — no implementation authorised
**Batch status:** Complete — awaiting project-owner approval before Batch 3

---

> [!IMPORTANT]
> This document is a research report, not an implementation specification. All recommendations require clinical validation, supervisor review, and project-owner approval before any content is included in SANAD. No educational content described here should be published without passing through the clinical approval lifecycle defined in Section 7.

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Research Methodology](#2-research-methodology)
3. [Educational Needs and Learning Objectives](#3-educational-needs-and-learning-objectives)
4. [Evidence-Based Learning Design](#4-evidence-based-learning-design)
5. [Proposed Five-Module Curriculum](#5-proposed-five-module-curriculum)
6. [Sample Lessons and Educational Activities](#6-sample-lessons-and-educational-activities)
7. [Clinical Content Safety and Governance](#7-clinical-content-safety-and-governance)
8. [Independent Academy Navigation and User Experience](#8-independent-academy-navigation-and-user-experience)
9. [PFE Evaluation and Questionnaire Framework](#9-pfe-evaluation-and-questionnaire-framework)
10. [French/Arabic Educational Content Strategy](#10-frencharabic-educational-content-strategy)
11. [Accessibility and Offline-Learning Requirements](#11-accessibility-and-offline-learning-requirements)
12. [Open Educational Media and Licensing](#12-open-educational-media-and-licensing)
13. [Educational MVP Priority Roadmap](#13-educational-mvp-priority-roadmap)
14. [Existing SANAD Codebase Integration Assessment](#14-existing-sanad-codebase-integration-assessment)
15. [Clinical Approval Register](#15-clinical-approval-register)
16. [Academic and Research Approval Register](#16-academic-and-research-approval-register)
17. [Institutional and Legal Questions](#17-institutional-and-legal-questions)
18. [Risks, Limitations and Unresolved Decisions](#18-risks-limitations-and-unresolved-decisions)
19. [Consolidated Bibliography](#19-consolidated-bibliography)

---

## Summary Tables

| Table | Content |
|---|---|
| [Decision Register](#decision-register) | Recommendations with evidence level and approval requirements |
| [Ten Most Important Findings](#ten-most-important-findings) | Key research conclusions for SANAD |
| [Five Highest-Risk Mistakes](#five-highest-risk-mistakes) | Critical errors to avoid |
| [P0/P1/P2 Feature Classification](#p0p1p2-feature-classification) | Priority roadmap summary |

---

## 1. Executive Summary

### 1.1 Core Finding

The SANAD educational Academy should be designed as an **independent, openly navigable knowledge system** for nurses, structured around the full arc of AES knowledge: understanding, immediate response, medical consultation, follow-up, and prevention. Education must never be gated, locked, or subordinated to the AES documentation workflow.

The evidence base for mobile microlearning in nursing CPD is substantive. Short lessons (3–15 minutes), retrieval practice through low-stakes quizzes, scenario-based learning, and explanatory feedback are the four mechanisms most consistently supported by nursing education research. These can be implemented within the existing React Native architecture without new game-engine dependencies.

### 1.2 Curriculum Scope

Five modules, each independently navigable, covering the complete AES knowledge domain nurses require:

| Module | Title | Focus |
|---|---|---|
| A | Comprendre les AES | Definition, classification, biological agents, transmission principles |
| B | Réagir immédiatement | First-aid by exposure type, unsafe actions, timing |
| C | Consulter sans délai | Consultation pathways, SANAD's clinical boundaries |
| D | Comprendre le suivi | Follow-up concepts, clinician-directed milestones, the physician's role |
| E | Prévenir les AES | Standard precautions, sharps safety, PPE, organisational factors |

### 1.3 Academic Context

The PFE methodology (single-group pre-test/post-test quasi-experimental) is feasible within the Tunisian academic context. No validated AES knowledge questionnaire specific to Tunisia was found in the literature. **Instrument development is required** as part of the PFE methodology. This is work for the researcher and supervising physician, not a limitation of SANAD itself.

### 1.4 Technical Context

The existing React Native codebase already contains the foundational infrastructure for an Academy feature: an education tab key in localisation, reusable quiz and progress components, SQLite persistence, RTL support, and animation libraries. **No `academy` feature folder currently exists** — it must be created. No new external dependencies are strictly required for the P0 release.

### 1.5 Five Most Urgent Decisions

1. **Clinical validation process**: Who is the named clinical reviewer? What is the approval timeline before launch?
2. **Instrument development**: Will the PFE questionnaire be developed as part of the academic project, or is a validated instrument available from the supervisor?
3. **Content authorship**: Who authors the French and Arabic educational texts? What are the institutional constraints?
4. **PFE separation**: How will research participants be recruited and managed separately from ordinary Academy users?
5. **Illustration licensing**: Will Servier Medical Art or public-domain assets be used? This affects content production timeline.

---

## 2. Research Methodology

### 2.1 Research Questions Addressed

This batch addressed 10 research questions specified in the programme brief:

1. What should nurses know and be able to do concerning AES?
2. What is the best educational structure for teaching this knowledge?
3. How should content be organised into modules and learning objectives?
4. Which learning methods are supported by nursing-education research?
5. How can microlearning, retrieval practice, scenarios and explanatory feedback improve learning?
6. How can the Academy remain accessible independently of clinical workflows?
7. How should knowledge acquisition be evaluated without contaminating the PFE study?
8. How should French and Arabic content be developed and validated?
9. How can accessibility, offline operation and usability be ensured?
10. Which features should be in the initial release, and which deferred?

### 2.2 Sources Consulted

**Databases and repositories searched:**
- PubMed / MEDLINE (mobile learning, nursing education, AES KAP studies)
- ResearchGate (Tunisian AES studies, nursing education research)
- Google Scholar (microlearning, retrieval practice, Bloom's taxonomy)
- NIH / NCBI (spaced repetition, testing effect, scenario-based learning)
- Infectiologie.org.tn (Tunisian AES guidelines context)
- ISST Tunisia (occupational exposure guidance references)
- React Native official documentation (accessibility APIs)
- W3.org WCAG 2.1 (accessibility standards)
- Servier Medical Art (medical illustration licensing)
- CDC Public Health Image Library (public domain image verification)
- BCcampus OpenEd (OER nursing resources)
- Wikimedia Commons (CC licensing verification)

**Codebase files verified:**
- `src/core/database/types.ts` (910 lines, complete) — data model, roles, milestones
- `src/core/auth/boundaries.ts` (235 lines, complete) — 5-role authorisation
- `src/navigation/routes.ts` (41 lines, complete) — route keys including education tab
- `src/localization/index.ts` (lines 1–800 of 4193) — confirmed 3 locales, RTL, education tab key
- `package.json` (complete) — all dependency versions verified

### 2.3 Evidence Quality Labelling

Throughout this report, findings are labelled:

- **[EVIDENCE-STRONG]** — systematic reviews, meta-analyses, or multiple RCTs
- **[EVIDENCE-MODERATE]** — multiple observational studies or single controlled trials
- **[EVIDENCE-LIMITED]** — expert opinion, single case studies, or design principles without empirical validation
- **[DESIGN-HYPOTHESIS]** — reasonable design decision not yet empirically validated in this specific context
- **⚠️ CLINICAL APPROVAL REQUIRED** — content requiring physician/specialist review before publication
- **🔲 OPEN QUESTION** — decision requiring project-owner or supervisor input

---

## 3. Educational Needs and Learning Objectives

### 3.1 Scope of AES Knowledge for Nurses

Based on the literature and the occupational health context, nurses need functional knowledge across five domains. "Functional knowledge" means knowing enough to respond correctly in a time-sensitive situation, not theoretical exhaustion of the topic.

**Domain overview:**

| Domain | Why nurses need it | Knowledge type |
|---|---|---|
| AES definition and classification | To recognise whether an exposure has occurred and what type | Declarative + recognition |
| Immediate first-aid response | To act correctly within minutes — time-critical | Procedural + situation recognition |
| Medical consultation pathways | To know who to contact, when, and why | Declarative + action |
| Follow-up principles | To understand the physician's plan and cooperate with it | Declarative + motivation |
| Prevention and standard precautions | To reduce recurrence probability and educate others | Declarative + procedural + attitude |

### 3.2 Learning Objectives by Domain

The following objectives are written at the appropriate Bloom's taxonomy level for each domain. Each is classified by priority for the PFE evaluation instrument.

#### Domain 1: AES Definition and Classification

| # | Learning Objective | Bloom Level | Assessment Type | Clinical Review | PFE Priority |
|---|---|---|---|---|---|
| 1.1 | Define « accident d'exposition au sang » correctly | Remember/Understand | MCQ | ⚠️ Required | P0 |
| 1.2 | Distinguish AES from other occupational accidents | Understand | MCQ/true-false | ⚠️ Required | P0 |
| 1.3 | Classify an exposure as percutaneous, mucosal, or non-intact-skin | Apply | Scenario/classification | ⚠️ Required | P0 |
| 1.4 | Identify biological fluids that constitute an AES risk | Remember | MCQ | ⚠️ Required | P0 |
| 1.5 | Identify biological fluids that do NOT constitute an AES risk (urine, sweat, saliva without blood) | Understand | True/false | ⚠️ Required | P0 |
| 1.6 | Recognise high-risk versus lower-risk exposure circumstances | Analyse | Scenario | ⚠️ Required | P1 |

#### Domain 2: Immediate First-Aid Response

> [!CAUTION]
> All first-aid instructions require physician/clinical advisor review and approval before inclusion in any published educational content. The objectives below describe what nurses should know, not a protocol SANAD endorses without clinical validation.

| # | Learning Objective | Bloom Level | Assessment Type | Clinical Review | PFE Priority |
|---|---|---|---|---|---|
| 2.1 | Recall that bleeding must NOT be induced after percutaneous exposure | Remember | MCQ | ⚠️ Required | P0 |
| 2.2 | Describe the correct wound-care sequence for percutaneous exposure (soap, water, rinse, antiseptic) | Understand | Ordering activity | ⚠️ Required | P0 |
| 2.3 | Describe the correct response for ocular/mucosal exposure (rinsing with water or saline — not antiseptic) | Understand | MCQ + scenario | ⚠️ Required | P0 |
| 2.4 | Explain WHY antiseptic is contraindicated for mucosal/eye exposure | Understand | Explanation MCQ | ⚠️ Required | P0 |
| 2.5 | State the recommended minimum washing duration for skin exposure | Remember | MCQ | ⚠️ Required | P0 |
| 2.6 | Identify actions that are INCORRECT and must be avoided | Apply | Identify-the-error activity | ⚠️ Required | P0 |
| 2.7 | Recognise when to seek immediate medical consultation after first aid | Understand | Scenario | ⚠️ Required | P0 |

> **Research note (Batch 1 critical finding):** Antiseptic application is part of the wound-care sequence for percutaneous/skin exposures. It is contraindicated for ocular and mucosal exposures, which require rinsing with water or physiological saline. These are distinct care pathways. ⚠️ CLINICAL APPROVAL REQUIRED for the specific antiseptic agent(s), concentration(s), and contact duration recommended in the Tunisian clinical context.

#### Domain 3: Medical Consultation

| # | Learning Objective | Bloom Level | Assessment Type | Clinical Review | PFE Priority |
|---|---|---|---|---|---|
| 3.1 | Identify the appropriate physician or service to consult after an AES | Remember | MCQ | ⚠️ Required | P0 |
| 3.2 | Understand the purpose of J0 consultation and baseline serology | Understand | MCQ | ⚠️ Required | P0 |
| 3.3 | Explain why consultation must not be delayed | Understand | MCQ + scenario | ⚠️ Required | P0 |
| 3.4 | List what the consulting physician assesses at J0 | Remember/Understand | MCQ | ⚠️ Required | P0 |
| 3.5 | Understand that PEP decisions are made by the physician, not the nurse or the app | Understand | MCQ | ⚠️ Required | P0 |
| 3.6 | Understand the role of source-patient information when available to the physician | Understand | MCQ | ⚠️ Required | P1 |

#### Domain 4: Follow-Up Principles

| # | Learning Objective | Bloom Level | Assessment Type | Clinical Review | PFE Priority |
|---|---|---|---|---|---|
| 4.1 | Explain why follow-up over several months is necessary even when initial serology is negative | Understand | MCQ | ⚠️ Required | P0 |
| 4.2 | Recall the general follow-up milestones discussed in the literature (J15, M1.5, M3 or similar) | Remember | MCQ | ⚠️ Required | P0 |
| 4.3 | Understand that follow-up schedules are established by the physician and may vary | Understand | MCQ | ⚠️ Required | P0 |
| 4.4 | Explain the seroconversion window and why early negative results are not conclusive | Understand | Explanation MCQ | ⚠️ Required | P1 |
| 4.5 | Identify reasons why nurses may abandon follow-up and strategies to prevent this | Analyse | Scenario | ⚠️ Required | P1 |

#### Domain 5: Prevention and Standard Precautions

| # | Learning Objective | Bloom Level | Assessment Type | Clinical Review | PFE Priority |
|---|---|---|---|---|---|
| 5.1 | Define standard precautions and their universal application | Remember/Understand | MCQ | ⚠️ Required | P0 |
| 5.2 | Select appropriate PPE for a given clinical scenario | Apply | Scenario | ⚠️ Required | P0 |
| 5.3 | Demonstrate correct sharps handling principles (no recapping, immediate disposal, appropriate container) | Understand + Apply | Ordering + identify-error | ⚠️ Required | P0 |
| 5.4 | Identify organisational and environmental risk factors for AES | Analyse | MCQ + scenario | ⚠️ Required | P0 |
| 5.5 | Explain the role of hepatitis B vaccination in AES prevention | Understand | MCQ | ⚠️ Required | P0 |
| 5.6 | Explain why standard precautions apply to all patients regardless of known diagnosis | Understand | MCQ | ⚠️ Required | P0 |
| 5.7 | Identify common reasons for non-compliance with standard precautions and ways to address them | Analyse | Scenario | ⚠️ Required | P1 |

### 3.3 Summary: Total Learning Objectives by Priority

| Priority | Count | Domains covered |
|---|---|---|
| P0 (essential for PFE study) | 24 | All 5 |
| P1 (valuable, may be in extended evaluation) | 7 | 1, 2, 4, 5 |
| P2 (advanced — deferred) | — | — |

> [!NOTE]
> P0 learning objectives represent the minimum viable curriculum. All 24 P0 objectives should be assessable by the PFE questionnaire. P1 objectives enrich the Academy but are not required for the primary research outcome.

---

## 4. Evidence-Based Learning Design

### 4.1 Microlearning

**[EVIDENCE-STRONG]** Systematic reviews (2020–2023) confirm mobile microlearning is effective for nursing continuing professional development. Meta-analysis results show significant improvements in knowledge scores compared to traditional lecture-based delivery (Zarshenas et al., 2022; multiple NCBI/ResearchGate sources).

**Key design implications for SANAD:**

| Design principle | Evidence level | Implementation |
|---|---|---|
| Lesson duration 3–15 minutes | Strong | Each SANAD lesson should be completable in a single break or commute segment |
| Single concept per lesson | Strong | Avoid multi-topic modules within one screen flow |
| Cognitive load reduction via chunking | Strong (Cognitive Load Theory, Sweller 1988) | Use progressive disclosure; show one concept at a time |
| Immediate applicability to clinical practice | Moderate | Frame examples and scenarios in realistic nursing contexts |
| Shift compatibility | Design-hypothesis | Lessons completable on a phone in a nurse's break room, mid-shift |
| Just-in-time access | Moderate | Academy accessible from home tab without login barriers |

**Cognitive Load Theory alignment:**
- Intrinsic load: control by limiting per-lesson scope (one objective per lesson maximum)
- Extraneous load: reduce by clean visual design, no decorative animations in learning content
- Germane load: increase via scenarios that connect to prior nursing experience

### 4.2 Retrieval Practice and Spaced Review

**[EVIDENCE-STRONG]** The testing effect (retrieval practice effect) is one of the most robust findings in cognitive psychology and educational research. Low-stakes quizzes that require active recall of information produce stronger long-term retention than re-reading or re-watching content (Roediger & Butler, 2011; multiple NIH/NCBI confirmations).

**Key design implications for SANAD:**

| Principle | Evidence level | Implementation |
|---|---|---|
| Quizzes as learning events (not just measurement) | Strong | Quiz at the end of each lesson, before confirming completion |
| Explanatory feedback (not just correct/incorrect) | Strong | Each quiz item must explain WHY the correct answer is correct and WHY distractors are wrong |
| Spaced review: re-encounter material at increasing intervals | Moderate (Ebbinghaus, Anki-validated) | Spaced review reminders (P1 feature) — not required for P0 MVP |
| Low stakes: no punishment for wrong answers | Strong | Incorrect answers prompt explanation; learner may retry |
| Avoid rote trivia: test understanding and application | Strong | Include application and comprehension items; limit pure recall to critical factual items (e.g., must NOT make bleed) |

> [!NOTE]
> Spaced repetition as a full algorithmic system (Anki-style SM-2 algorithm) is a P1 feature. For P0, simple end-of-lesson quizzes with explanatory feedback already activate the testing effect and produce meaningful retention gains compared to passive reading.

### 4.3 Scenario-Based Learning

**[EVIDENCE-MODERATE]** Scenario-based learning bridges the theory-practice gap. It is particularly effective when scenarios are realistic, decisions have consequences within the scenario, and debrief/feedback is provided. Tanner's Clinical Judgment Model (2006) identifies recognition-of-cue, interpretation, response, and reflection as the four phases of clinical reasoning applicable to scenario design. [EVIDENCE-MODERATE — multiple ResearchGate sources on nursing scenario design; some studies confound scenario-based learning with simulation]

**Key design implications for SANAD:**

| Principle | Evidence level | Implementation |
|---|---|---|
| Scenarios present realistic situations, not abstract tests | Moderate | Fictional named nurses in realistic clinical contexts |
| Consequence-visible decisions | Moderate | Show what happens if the wrong choice is made (explanation, not punishment) |
| Debrief after scenario selection | Moderate | "You chose X. Here is why X is [correct/incorrect]..." |
| Short scenarios (1–3 decisions each) | Design-hypothesis | Short enough for mid-shift use; avoid complex branching at P0 |
| Scenarios complement MCQ, not replace | Moderate | Mix scenario and MCQ types within modules |
| Misconception targeting | Moderate | Design at least one scenario per module targeting a known common misconception |

**Fictional scenario protocol:**
- All named individuals are fictional (e.g., « Infirmière Leila », « Infirmier Karim »)
- All clinical situations are composite, not based on real patients
- All scenarios marked as educational fiction in the content
- Protocol-dependent statements (specific antiseptic, duration, etc.) require clinical approval

### 4.4 Explanatory Feedback

**[EVIDENCE-STRONG]** Elaborative feedback (explanation of correct answer and why distractors are wrong) consistently outperforms knowledge-of-results feedback (simple correct/incorrect) for learning and transfer. This is the single highest-impact instructional design decision available to SANAD.

**Feedback structure for every quiz item:**

```
[Question presented]
[User selects answer]

✓ Correct / ✗ Incorrect [visual indicator]

[1–3 sentence explanation of why the correct answer is correct]
[1–2 sentence explanation of why the most commonly selected wrong answer is wrong — if applicable]

[Optional: "Learn more" link to the relevant lesson]
```

**Example:**

> **Question:** Après une piqûre d'aiguille, que doit-on ÉVITER de faire ?
> **User selected:** Faire saigner la plaie
> **Feedback:** ✗ Incorrect. Faire saigner la plaie est une pratique à éviter formellement. Elle n'élimine pas le risque de contamination et peut aggraver la lésion. L'action correcte est de laver immédiatement à l'eau et au savon.
> *[Cette recommandation est soumise à validation clinique — voir Module B, Leçon 2]*

### 4.5 Adult Learning Principles (Andragogy)

**[EVIDENCE-MODERATE]** Knowles' principles of adult learning are widely applied in nursing education. The most applicable for SANAD:

| Principle | Implication for SANAD |
|---|---|
| Relevance orientation | Frame every lesson around "why this matters in your practice" |
| Prior experience | Acknowledge that some nurses will already have experienced an AES |
| Self-directed learning | Allow free navigation between modules; no mandatory progression |
| Problem-centred (not content-centred) | Organise around situations (what do I do after a needlestick?) not categories (types of viruses) |
| Intrinsic motivation | Avoid punitive mechanics; emphasise competence and safety |

### 4.6 What is NOT Supported by Evidence

The following are not supported or are actively contradicted by the literature:

| Mechanism | Evidence assessment | Recommendation |
|---|---|---|
| Competitive leaderboards | No evidence of benefit for intrinsic knowledge domains; may harm motivation (Deci, Ryan — Self-Determination Theory) | Exclude |
| Points/streaks as primary motivators | Weak/contradicted for professional learning contexts; produces gaming behaviour, not learning | Exclude from P0; research before P1 |
| Speed scoring | Produces anxiety; not correlated with knowledge | Exclude |
| Mandatory lesson sequence | Contradicts adult learning autonomy principle; not needed for linear knowledge domain | Avoid; allow free navigation |
| Animated rewards for every correct answer | Potential distraction; no learning benefit demonstrated | Minimal/optional |
| Passive video without interaction | Lower retention than active retrieval; feasible only with interaction checkpoints | Add quiz checkpoints if video is used |

---

## 5. Proposed Five-Module Curriculum

### 5.1 Curriculum Architecture

The five modules form a coherent curriculum covering the complete AES knowledge arc. They are:

- **Independently navigable** — users can access any module in any order
- **Self-contained** — each module is comprehensible without having completed others
- **Clinically validated** — all protocol-dependent statements require physician review
- **Bilingual** — French and Arabic versions, both clinically reviewed
- **Offline** — all content bundled; no network dependency

**Curriculum architecture diagram:**

```
ACADEMY HOME
│
├── Module A: Comprendre les AES          (~15 min, 4 lessons)
├── Module B: Réagir immédiatement        (~20 min, 4 lessons)
├── Module C: Consulter sans délai        (~15 min, 3 lessons)
├── Module D: Comprendre le suivi         (~20 min, 4 lessons)
└── Module E: Prévenir les AES            (~20 min, 4 lessons)

Each module:
└── Lesson 1 → Lesson 2 → Lesson 3 (→ Lesson 4)
    Each lesson:
    └── Content screens → End-of-lesson quiz (3–5 items) → Feedback → Completion
```

### 5.2 Module A: Comprendre les AES

**Rationale:** Nurses must correctly identify an AES before they can respond to it. Misidentification (not recognising a splash to a non-intact skin area; not recognising that urine without blood does not constitute an AES) is a documented knowledge gap in Tunisian KAP studies.

| Lesson | Title | Objective coverage | Duration | Activity |
|---|---|---|---|---|
| A1 | Qu'est-ce qu'un AES ? | 1.1, 1.2 | ~3 min | MCQ ×3 |
| A2 | Types d'exposition | 1.3 | ~4 min | Classification activity |
| A3 | Quels fluides biologiques ? | 1.4, 1.5 | ~4 min | MCQ + true/false ×4 |
| A4 | Facteurs de risque | 1.6 | ~5 min | Scenario ×2 |

**Module A quiz:** 5 items covering objectives 1.1–1.6, with explanatory feedback. ⚠️ All items require clinical validation of correct answers.

### 5.3 Module B: Réagir immédiatement

**Rationale:** This is the highest-stakes module. Correct first-aid actions in the first minutes may reduce transmission risk. Incorrect actions (squeezing to bleed, applying antiseptic to eyes) may cause harm. This module must be the most carefully clinically validated.

> [!CAUTION]
> Module B content is the highest clinical-risk content in SANAD. No lesson, quiz item, or scenario in this module may be published without explicit written approval from the named clinical reviewer. The specific antiseptic agent, contact duration, and eye-rinsing protocol depend on local institutional and clinical guidance.

| Lesson | Title | Objective coverage | Duration | Activity |
|---|---|---|---|---|
| B1 | Les premières secondes : piqûre ou coupure | 2.1, 2.2, 2.6 | ~5 min | Ordering activity + MCQ |
| B2 | Projection sur muqueuse ou œil | 2.3, 2.4, 2.6 | ~5 min | Scenario + MCQ |
| B3 | Ce qu'il NE faut PAS faire | 2.1, 2.6 | ~4 min | Identify-the-error ×4 |
| B4 | Après les premiers soins : que faire ? | 2.7 | ~4 min | MCQ + scenario |

**Module B quiz:** 5 items; at least 2 scenario-based. All items require clinical validation. ⚠️ **This is the highest-priority module for clinical review.**

**Critical branching point:** Lessons B1 (skin/percutaneous) and B2 (mucosal/eye) teach different care pathways. The app must present this distinction clearly. The existing codebase finding from Batch 1 — that the `NurseFirstAidStepRecord` model applies antiseptic universally — represents a content risk that must be addressed in both educational content and in the documentation module.

### 5.4 Module C: Consulter sans délai

**Rationale:** A major documented barrier to appropriate AES management in Tunisia is failure to consult a physician, or consulting too late. This module must clearly communicate who to consult, why urgency matters, and what SANAD explicitly does not do.

| Lesson | Title | Objective coverage | Duration | Activity |
|---|---|---|---|---|
| C1 | Qui consulter ? | 3.1, 3.2 | ~5 min | MCQ ×3 |
| C2 | L'importance de ne pas attendre | 3.3 | ~4 min | Scenario + MCQ |
| C3 | Ce que le médecin fait — et ce que SANAD ne fait pas | 3.4, 3.5, 3.6 | ~5 min | MCQ + true/false |

**Module C quiz:** 4 items; at least 1 targeting the SANAD boundary (app does not prescribe PEP, does not replace medical consultation). ⚠️ All items require clinical validation.

### 5.5 Module D: Comprendre le suivi

**Rationale:** Follow-up abandonment is a documented problem. Nurses who understand why follow-up is necessary, and what it involves, are more likely to comply. This module teaches concepts, not specific medical decisions.

| Lesson | Title | Objective coverage | Duration | Activity |
|---|---|---|---|---|
| D1 | Pourquoi un suivi prolongé ? | 4.1, 4.4 | ~5 min | MCQ + explanation activity |
| D2 | Les étapes du suivi | 4.2, 4.3 | ~5 min | Ordering + MCQ |
| D3 | La fenêtre sérologique | 4.4 | ~5 min | Explanation MCQ ×3 |
| D4 | Barrières au suivi et comment les surmonter | 4.5 | ~5 min | Scenario ×2 |

**Module D quiz:** 4 items. ⚠️ All follow-up milestones (J15, M1.5, M3) require clinical validation and must be clearly framed as "general examples from the literature" until institutionally confirmed.

### 5.6 Module E: Prévenir les AES

**Rationale:** Prevention education directly serves the PFE's secondary objective and the broader mission of reducing AES incidence. This is also the module where nurses can be most empowered — prevention is in their direct control.

| Lesson | Title | Objective coverage | Duration | Activity |
|---|---|---|---|---|
| E1 | Les précautions standard | 5.1, 5.6 | ~5 min | MCQ ×3 |
| E2 | Gestion sécurisée des objets piquants et coupants | 5.3 | ~5 min | Ordering + identify-error |
| E3 | Équipements de protection individuelle | 5.2 | ~5 min | Scenario (PPE selection) |
| E4 | Facteurs organisationnels et comportementaux | 5.4, 5.5, 5.7 | ~5 min | Scenario ×2 |

**Module E quiz:** 5 items. ⚠️ Items on HBV vaccination status require clinical validation.

### 5.7 Total Curriculum Summary

| Module | Lessons | Quiz items | Approx. time | Bloom levels | Priority |
|---|---|---|---|---|---|
| A: Comprendre | 4 | 5 | ~16 min | Remember, Understand, Apply, Analyse | P0 |
| B: Réagir | 4 | 5 | ~18 min | Remember, Understand, Apply | P0 ⚠️ Highest clinical risk |
| C: Consulter | 3 | 4 | ~14 min | Remember, Understand | P0 |
| D: Suivi | 4 | 4 | ~20 min | Understand, Analyse | P0 |
| E: Prévenir | 4 | 5 | ~20 min | Remember, Understand, Apply, Analyse | P0 |
| **Total** | **19 lessons** | **23 quiz items** | **~88 min** | All Bloom levels | — |

> [!NOTE]
> Total curriculum time ~88 minutes. Divided into 19 individually completable lessons averaging 4–5 minutes each. This aligns with microlearning research recommendations of 3–15 minutes per session. A nurse who completes one lesson per shift per day completes the full curriculum in 19 working days.

---

## 6. Sample Lessons and Educational Activities

### 6.1 Sample Lesson Content Outlines

The following outlines illustrate how lessons should be structured. These are research-informed design prototypes — **all protocol-dependent content is marked as requiring clinical approval before publication.**

---

#### Sample Lesson A1: Qu'est-ce qu'un AES ?

**Duration:** ~3 minutes | **Bloom level:** Remember, Understand | **Language:** FR (AR equivalent required)

**Screen 1 — Definition:**
> Un accident d'exposition au sang (AES) est tout contact non protégé entre du sang ou un liquide biologique potentiellement contaminant et la peau lésée, les muqueuses ou par blessure avec un objet souillé.

*[Illustration: simple infographic — needle, blood drop, hand with wound, eye — via Servier Medical Art or equivalent CC BY 4.0 source]*

**Screen 2 — Classification:**
> Il existe trois types d'exposition :
> 1. **Percutanée** : piqûre d'aiguille, coupure avec objet tranchant
> 2. **Mucocutanée** : projection sur muqueuse (œil, bouche)
> 3. **Cutanée** : contact avec peau non intacte (plaie, eczéma)

*[Illustration: three diagram panels]*

**Screen 3 — Not all contacts are AES:**
> Attention : tous les contacts ne constituent pas un AES. Le contact de sang ou de liquide biologique sur **peau intacte** est généralement considéré comme un risque très faible ou nul. ⚠️ [Cette affirmation est soumise à validation clinique]

**End-of-lesson quiz (3 items):**

*Item A1-Q1:*
> Laquelle de ces situations constitue un AES ?
> A) Contact de sang sur peau intacte
> **B) Piqûre d'aiguille avec sang visible** ✓
> C) Morsure légère sans saignement
> D) Contact avec urine sans sang
>
> *Feedback:* « La piqûre d'aiguille avec sang visible est une exposition percutanée — c'est un AES qui nécessite une prise en charge immédiate. Le contact de sang sur peau intacte présente un risque très différent. »

*Item A1-Q2:*
> L'urine sans sang est-elle un liquide biologique à risque d'AES ?
> **A) Non — sauf en cas de sang visible dans l'urine** ✓
> B) Oui — toujours
>
> *Feedback:* « L'urine sans sang n'est généralement pas considérée comme un liquide à risque dans le cadre des AES. Cette classification peut varier selon les guidelines institutionnels. ⚠️ [Validation clinique requise] »

*Item A1-Q3:*
> Un infirmier reçoit une projection de sang sur la joue (peau intacte). Doit-il déclarer un AES ?
> **A) Oui, si la peau est intacte c'est une exposition cutanée non intacte — attendre les consignes institutionnelles** — *(design-hypothesis answer requiring clinical validation)* ⚠️
>
> *[This item requires clinical review before inclusion — the distinction between mucous exposure and intact skin exposure requires precise institutional guidance]*

---

#### Sample Lesson B1: Les premières secondes — piqûre ou coupure

**Duration:** ~5 minutes | **Bloom level:** Remember, Understand, Apply | **Language:** FR ⚠️ CLINICAL APPROVAL REQUIRED

**Screen 1 — Immediate action:**
> Vous venez de vous piquer avec une aiguille souillée. Les premières minutes sont cruciales. Voici la séquence à respecter : ⚠️ [Contenu soumis à validation clinique]

**Screen 2 — Ordering activity:**
> Remettez ces étapes dans le bon ordre :
> □ Appliquer un antiseptique
> □ Laver à l'eau et au savon
> □ Rincer abondamment
> □ Ne PAS faire saigner
> □ Contacter le médecin compétent
>
> *[Interactive drag-to-order or tap-to-select-sequence interface]*

*Correct order:* (1) Ne PAS faire saigner → (2) Laver eau + savon → (3) Rincer → (4) Appliquer antiseptique → (5) Contacter médecin ⚠️ CLINICAL APPROVAL REQUIRED for exact sequence and antiseptic specification

**Screen 3 — Why NOT make bleed?**
> Faire saigner n'est pas recommandé. Cette pratique n'élimine pas le risque de contamination et peut créer une voie d'entrée supplémentaire ou retarder la prise en charge appropriée. ⚠️ [Validation clinique requise]

**End-of-lesson quiz (3 items):**

*Item B1-Q1:*
> Quelle est la PREMIÈRE chose à faire après une piqûre d'aiguille souillée ?
> A) Faire saigner la plaie
> B) Appliquer immédiatement l'antiseptique
> **C) Laver immédiatement à l'eau et au savon** ✓ ⚠️ CLINICAL APPROVAL
> D) Couvrir avec un pansement
>
> *Feedback:* « Le lavage immédiat à l'eau et au savon est la première étape. Faire saigner n'est pas recommandé. L'antiseptique est appliqué après le rinçage. ⚠️ Cette recommandation est soumise à validation clinique. »

---

#### Sample Lesson B2: Projection sur muqueuse ou œil

**Duration:** ~5 minutes | **Bloom level:** Understand, Apply | ⚠️ CLINICAL APPROVAL REQUIRED (highest priority)

> [!CAUTION]
> This lesson teaches a different care pathway from B1. The critical distinction is that antiseptic is NOT used for ocular/mucosal exposure. This distinction must be explicit and clinically validated before publication.

**Screen 1 — This is different:**
> Si du sang ou un liquide biologique a atteint vos yeux ou vos muqueuses (bouche, nez), la prise en charge est DIFFÉRENTE de celle d'une piqûre. ⚠️ [Validation clinique requise]

**Screen 2 — Eye/mucosal care:**
> Pour une projection oculaire ou sur muqueuse :
> ✓ Rincer abondamment à l'eau ou au sérum physiologique
> ✗ NE PAS appliquer d'antiseptique — cela peut aggraver les lésions ⚠️ [Validation clinique requise]

**Screen 3 — Scenario question:**
> *Scénario :* Infirmière Leila reçoit une projection de sang dans l'œil gauche lors d'une procédure. Elle hésite entre rincer à l'eau et appliquer de la Bétadine. Que lui conseillerez-vous ?
> **A) Rincer abondamment à l'eau ou au sérum physiologique** ✓ ⚠️ CLINICAL APPROVAL
> B) Appliquer de la Bétadine
> C) Fermer l'œil et aller directement aux urgences sans rincer
>
> *Feedback:* « Pour une projection oculaire, le rinçage abondant est l'action correcte. L'antiseptique est contre-indiqué sur les muqueuses et les yeux. ⚠️ La durée de rinçage recommandée doit être validée cliniquement. »

---

#### Sample Lesson E2: Gestion sécurisée des objets piquants et coupants

**Duration:** ~5 minutes | **Bloom level:** Understand, Apply

**Screen 1 — Core principle:**
> Les objets piquants et coupants (aiguilles, lames, cathéters) sont responsables de la majorité des AES percutanés. Leur manipulation sécurisée est une responsabilité individuelle ET collective.

**Screen 2 — Rules panel:**
> ✓ Ne jamais recapuchonner une aiguille à deux mains
> ✓ Jeter immédiatement dans le collecteur approprié après usage
> ✓ Ne jamais dépasser la ligne de remplissage du collecteur
> ✓ Passer le collecteur avant qu'il soit plein
> ✗ Ne jamais transporter des objets tranchants à main nue

**Screen 3 — Identify-the-error activity:**
> Lequel de ces comportements est INCORRECT ?
> A) Jeter l'aiguille immédiatement dans le OPCT après injection
> B) Vérifier que le collecteur est en place avant de commencer le soin
> **C) Recapuchonner l'aiguille en tenant le capuchon dans la main gauche** ✓ (this is the error)
> D) Remplir un nouveau bon de demande de collecteur
>
> *Feedback:* « Recapuchonner une aiguille est dangereux sous toutes ses formes. Le recapuchonnage à deux mains est particulièrement risqué. Si le recapuchonnage est absolument nécessaire, la technique à une main sur surface plane est la seule méthode acceptable. »

---

### 6.2 Fictional AES Scenarios (Five Cross-Module Scenarios)

The following five scenarios can be used across modules as standalone scenario activities or as case-based learning wrappers. All names and situations are fictional composites.

---

**Scenario 1 — Module B/C: Le cas de l'infirmier pressé**

> *Infirmier Karim travaille aux urgences. Il est 23h, la salle est pleine. En retirant un cathéter IV, il se pique le pouce droit. Il saigne légèrement. Son premier réflexe est de serrer son pouce pour faire saigner. Son chef de service est absent.*
>
> **Decision 1:** Que fait Karim en premier ?
> A) Il fait saigner fortement la plaie
> B) Il va aux toilettes pour rincer à l'eau ✓ ⚠️ CLINICAL APPROVAL
> C) Il attend la fin de son service
>
> *Feedback:* « Le lavage immédiat prime. Faire saigner la plaie n'est pas recommandé. »
>
> **Decision 2:** Après avoir lavé à l'eau et au savon, que fait Karim ?
> A) Il reprend son service sans consultation
> **B) Il informe son responsable et contacte le médecin compétent** ✓
> C) Il attend les résultats du prochain bilan sanguin routinier
>
> *Feedback:* « Même en situation de charge de travail, la consultation ne peut pas être différée. »

---

**Scenario 2 — Module A/B: La projection inattendue**

> *Infirmière Nadia réalise un prélèvement sanguin. Le patient bouge. Du sang gicle et atteint son œil gauche. Elle réalise immédiatement que sa visière était relevée.*
>
> **Decision 1:** Quelle est la première chose à faire ?
> **A) Rincer immédiatement l'œil à l'eau ou au sérum physiologique** ✓ ⚠️ CLINICAL APPROVAL
> B) Appliquer de la Bétadine dans l'œil
> C) Couvrir l'œil et rejoindre les urgences
>
> *Feedback:* « La projection oculaire nécessite un rinçage immédiat. L'antiseptique est contre-indiqué sur l'œil et les muqueuses. »
>
> **Decision 2:** Nadia hésite à déclarer car le patient semble « à faible risque ». Que pensez-vous ?
> **A) La déclaration est nécessaire quel que soit le statut apparent du patient** ✓
> B) Si le patient est VIH négatif au dossier, pas besoin de déclarer
>
> *Feedback:* « Le statut sérologique ne peut jamais être présumé. Les AES doivent toujours être documentés. »

---

**Scenario 3 — Module D: L'oubli du suivi**

> *Infirmière Rym a eu un AES il y a 3 semaines. Son bilan J0 était négatif. Elle se sent bien et pense que « c'est réglé ». Son médecin avait recommandé un contrôle à J15.*
>
> **Decision 1:** Rym a-t-elle raison de penser que c'est terminé ?
> **A) Non — un résultat négatif au J0 ne signifie pas l'absence de contamination** ✓
> B) Oui — si les bilans J0 sont négatifs, le risque est écarté
>
> *Feedback:* « La fenêtre sérologique signifie qu'une contamination récente peut ne pas être détectable immédiatement. Le suivi médical est nécessaire selon le plan établi par le médecin. »

---

**Scenario 4 — Module E: La mauvaise habitude**

> *L'infirmière senior Fatima recapuchonne régulièrement ses aiguilles « avec précaution » en tenant le capuchon dans la main gauche. Elle n'a jamais eu d'accident. Elle enseigne cette technique à une stagiaire.*
>
> **Decision 1:** Cette pratique est-elle acceptable ?
> **A) Non — le recapuchonnage est dangereux quelle que soit la « précaution »** ✓
> B) Oui — si elle fait attention, le risque est faible
>
> *Feedback:* « Le recapuchonnage à deux mains est l'une des causes les plus fréquentes d'AES. L'absence d'accident passé ne valide pas la pratique. »

---

**Scenario 5 — Module E/A: Le stagiaire désorienté**

> *Mehdi, infirmier stagiaire, se demande s'il doit porter des gants pour faire une glycémie capillaire rapide à un patient connu comme non-porteur de VIH ou VHB.*
>
> **Decision 1:** Les précautions standard s'appliquent-elles seulement aux patients à risque connu ?
> **A) Non — elles s'appliquent à tous les patients, indépendamment de leur statut connu** ✓
> B) Non — si le patient n'est pas séropositif, les gants sont optionnels
>
> *Feedback:* « Les précautions standard sont universelles. Le statut sérologique d'un patient ne peut jamais être présumé négatif. »

---

### 6.3 Common Misconceptions and Corrections

Based on Tunisian KAP literature and AES nursing education research, the following misconceptions are known to exist and should be explicitly targeted in SANAD content:

| Misconception | Correct understanding | Module | Teaching strategy |
|---|---|---|---|
| Faire saigner la plaie est utile | Ne pas faire saigner ; le lavage à l'eau et au savon prime | B | Scenario + explicit correction |
| L'antiseptique dans l'œil protège mieux | L'antiseptique est contre-indiqué sur muqueuses et yeux | B | Scenario with explanation |
| Si le patient est « à faible risque » l'AES peut être ignoré | Statut jamais présumé ; toujours déclarer et consulter | A, C | Scenario (Scenario 2) |
| Un bilan J0 négatif signifie pas de contamination | Fenêtre sérologique ; suivi requis selon plan médecin | D | Explanation + scenario |
| Les précautions standard ne s'appliquent qu'aux patients séropositifs connus | Universelles — tous patients | E | Direct instruction + scenario |
| Recapuchonner doucement est acceptable | Recapuchonnage à deux mains est dangereux dans tous les cas | E | Identify-the-error |
| L'AES mineur ne mérite pas de consultation | Toute exposition doit être évaluée par un médecin | B, C | Scenario + explicit statement |
| SANAD peut donner une recommandation médicale personnalisée | SANAD oriente ; le médecin décide | C | Explicit boundary statement |

---

## 7. Clinical Content Safety and Governance

### 7.1 Why Clinical Governance is Non-Negotiable

SANAD will be used by healthcare professionals in time-sensitive situations. Any error in a first-aid instruction — particularly in Module B — could cause harm. This is not a theoretical risk. The authoring team and supervisor must treat clinical content governance as a core project deliverable, not an administrative formality.

### 7.2 Content Lifecycle

All educational content passes through the following lifecycle before being visible to users:

```
DRAFT → UNDER_CLINICAL_REVIEW → APPROVED → PUBLISHED
                                                │
                                           WITHDRAWN (if error found post-publication)
```

**State definitions:**

| State | Description | Who can set |
|---|---|---|
| `DRAFT` | Content under authorship; not visible to any user | Content author |
| `UNDER_CLINICAL_REVIEW` | Submitted for physician/specialist review; not visible to users | Content author |
| `APPROVED` | Named clinical reviewer has confirmed accuracy; ready to publish | Named clinical reviewer |
| `PUBLISHED` | Visible to users in the Academy | Project owner |
| `WITHDRAWN` | Removed from user view due to identified error or updated guidance | Project owner + clinical reviewer |

> [!CAUTION]
> Content must NEVER skip the `APPROVED` state. The project owner must not publish `DRAFT` content under time pressure. If a module is not yet approved, it must not appear in the Academy, even in a beta release.

### 7.3 Subject-by-Subject Clinical Approval Matrix

| Subject | Clinical complexity | Reviewer required | Specific concerns |
|---|---|---|---|
| AES definition | Medium | Physician/nurse educator | Boundary: what is and is not an AES |
| Percutaneous first-aid (washing, rinsing, antiseptic) | **High** | Named physician (Médecin du Travail or equivalent) | Specific antiseptic agent(s), concentration, contact duration |
| Ocular/mucosal first-aid (rinse, NO antiseptic) | **High** | Named physician | Rinsing solution, duration, referral timing |
| HIV transmission principles | Medium | Infectious disease specialist or equivalent | Accuracy of transmission probability, PEP context |
| HBV/HCV transmission and vaccination | Medium | Physician | Vaccination status, booster context |
| PEP — general concepts | **High** | Infectious disease specialist | Boundary: app does not prescribe; physician decides |
| Follow-up milestones (J15, M1.5, M3) | **High** | Named physician | These must be framed as general examples; institutional schedule may vary |
| Standard precautions | Low-medium | Nurse educator | Alignment with ISST/WHO guidance |
| Sharps handling | Low-medium | Nurse educator | Alignment with institutional policy |
| PPE selection | Low-medium | Nurse educator | Alignment with institutional PPE policy |

### 7.4 Content Authorship Roles

| Role | Responsibilities | Required qualification |
|---|---|---|
| Content author | Drafts lesson text, quiz items, scenarios, feedback in FR and AR | Nurse educator or clinical expert |
| Clinical reviewer | Reviews all protocol-dependent content; confirms accuracy; identifies errors | Named physician (Médecin du Travail or equivalent); infectious disease specialist for Modules C and D |
| Linguistic reviewer | Reviews Arabic content for accuracy, terminology, register | Arabic-fluent clinical professional |
| Project owner | Approves publication; responsible for final content governance | Project owner + supervisor |
| Academic supervisor | Reviews content for alignment with PFE objectives and academic standards | PFE supervisor |

### 7.5 Version Tracking and Attribution

Each content item (lesson, quiz item, scenario) must carry metadata:

| Field | Description |
|---|---|
| `content_version` | Semantic version (e.g., 1.0.0) |
| `source_citation` | Primary clinical source (WHO, INRS, institutional guideline) |
| `author` | Content author name |
| `clinical_reviewer` | Named physician who approved this item |
| `review_date` | Date of last clinical review |
| `next_review_date` | Recommended next review (annually, or when guidelines change) |
| `status` | Current lifecycle state |

This metadata need not be fully visible to end users, but must be accessible to the project team and clinical reviewers.

### 7.6 Withdrawal Protocol

If a clinical error is identified post-publication:

1. The lesson/item is immediately set to `WITHDRAWN` — removed from Academy visibility
2. A replacement notice is shown where the content was (not a blank 404)
3. The clinical reviewer and project owner are notified
4. A corrected version is authored, reviewed and approved before republication
5. Users who completed the withdrawn content are notified at next app open if practically feasible

---

## 8. Independent Academy Navigation and User Experience

### 8.1 Core Principle

The Academy is an **equal pillar** of SANAD, not a feature within the AES documentation workflow. It has its own tab in the main navigation bar. Its entry point is unrestricted.

**Non-negotiable UX requirements:**
- Academy accessible from main tab bar without any prior action (no AES declaration required, no login required to browse)
- All five modules visible on the Academy home screen
- No mandatory progression — any module can be opened at any time
- Progress is saved locally and remembered across sessions
- Academy works fully offline

### 8.2 Navigation Architecture

**Main tab bar (4 tabs):**
```
[Accueil/Home]  [Déclaration AES]  [Academy]  [Profil/Settings]
```

The `navigation.tab.education` key is already present in the existing localisation. **The tab entry point exists in the codebase and is anticipated.**

**Academy navigation tree:**
```
AcademyHomeScreen
├── [Module Card A] → AcademyModuleScreen (Module A)
│     ├── [Lesson A1 Card] → AcademyLessonScreen (A1)
│     │     └── [End-of-lesson Quiz] → AcademyQuizScreen
│     ├── [Lesson A2 Card] → AcademyLessonScreen (A2)
│     └── ...
├── [Module Card B] → AcademyModuleScreen (Module B)
│     └── ...
├── [Scenario Card (floating)] → AcademyScenarioScreen
└── [Glossaire] → (reuse existing HelpGlossaryScreen pattern)
```

### 8.3 UX Patterns Compared

| Pattern | Description | Recommendation | Rationale |
|---|---|---|---|
| **Module catalogue** (recommended) | Home screen shows 5 module cards; tap to open; lessons listed within module | ✅ Recommended | Familiar, low cognitive load, visually clear, no onboarding required |
| Learning-path dashboard | Sequential pathway with progress checkmarks, next recommended lesson | ⚠️ Optional complement | Useful as an alternative view but must not be the only view |
| Mission/quest system | Modules framed as missions with narrative wrapper | ❌ Not recommended for P0 | Adds narrative complexity without evidence of benefit for professional learning |
| Topic-browsing/tag search | Search by keyword across lessons | 🔲 P1 | Useful for reference use; complex to implement |
| Searchable library | Full-text search across educational content | 🔲 P1 | High value for experienced users; not needed for initial release |

**Recommendation:** Module catalogue as primary navigation, with an optional "continue where you left off" card on the home screen showing the most recent incomplete lesson.

### 8.4 Academy Home Screen Elements

| Element | Description | Priority |
|---|---|---|
| Greeting + brief description | "Bienvenue dans l'Academy SANAD — apprenez à votre rythme, à tout moment" | P0 |
| 5 Module cards | Each shows: module title, short description, estimated time, completion percentage | P0 |
| Completion indicator | Per module: 0/4 lessons completed (use existing `ProgressIndicator` or `AnimatedProgressCard`) | P0 |
| "Continuer" card | Shows last accessed lesson if incomplete | P1 |
| Glossaire shortcut | Quick access to AES glossary (reuse `HelpGlossaryScreen` pattern) | P0 |
| Search | Search across modules and lessons | P1 |

### 8.5 Module Screen Elements

| Element | Description | Priority |
|---|---|---|
| Module title and description | 1–2 sentence description of what the module covers | P0 |
| Lesson list | All lessons in the module, each showing: title, duration estimate, completion status | P0 |
| Module quiz shortcut | Optional "Tester mes connaissances" button at module level (all quiz items for the module) | P1 |
| Progress bar | Lessons completed / total lessons | P0 |

### 8.6 Lesson Screen Elements

| Element | Description | Priority |
|---|---|---|
| Progress indicator | "Leçon 2 / 4 — Module B" | P0 |
| Content screens | Sequential card/screen-based content | P0 |
| Navigation | Previous / Next within lesson | P0 |
| End-of-lesson quiz | 3–5 items with explanatory feedback | P0 |
| Completion confirmation | "Leçon terminée ✓" with module progress update | P0 |
| "Revoir cette leçon" | Access to previously completed lessons | P0 |

### 8.7 Research Mode Separation

The PFE pre-test/post-test must be entirely separate from normal Academy use. The research flow must not:
- Pre-fill answers from Academy progress
- Block access to Academy until research is complete
- Appear uninvited to users who have not consented
- Store research data in the same location as learning progress

**Recommended separation:**
- Research flow accessible via a separate "Participation à l'étude" section in the Profile/Settings tab
- Research data stored in a separate SQLite table from learning progress
- Participant codes (pseudonymous) used for research; ordinary progress tracked by device-local anonymous ID
- Explicit informed consent screen before any research data collection

---

## 9. PFE Evaluation and Questionnaire Framework

### 9.1 Academic Context Review

**PFE title (do not change without supervisor approval):**
> « SANAD : Conception et évaluation d'une application numérique éducative destinée à accompagner les infirmiers dans la prise en charge des accidents d'exposition au sang (AES) »

**Primary research question:**
> « Quel est l'apport de l'application numérique éducative SANAD dans l'amélioration des connaissances des infirmiers concernant les démarches de prise en charge et de suivi des accidents d'exposition au sang ? »

**Primary outcome:** Improvement in nurses' knowledge scores concerning AES management and follow-up

**Methodology:** Quantitative quasi-experimental single-group pre-test/post-test

### 9.2 Questionnaire Development

**Finding:** No validated AES knowledge questionnaire specific to the Tunisian nursing context was identified in the literature review. Existing instruments in the literature (Sfax, Monastir, Tunis studies) are not publicly available as validated, standardised tools.

**Consequence:** The PFE researcher must develop and validate the questionnaire as part of the academic project.

**Instrument development process (recommended):**

| Step | Activity | Responsible | Estimated timeline |
|---|---|---|---|
| 1 | Draft 30–40 MCQ items covering all 5 curriculum domains | Researcher + nurse educator | 2–3 weeks |
| 2 | Expert panel review (3–5 clinicians/educators) | Supervisor + reviewers | 2 weeks |
| 3 | Content Validity Index (CVI) calculation — target CVI ≥ 0.80 | Researcher | 1 week |
| 4 | Pilot test with 5–10 nurses (not PFE sample) | Researcher | 1–2 weeks |
| 5 | Item analysis: difficulty index P (0.30–0.70), discrimination index DI (≥0.35) | Researcher | 1 week |
| 6 | Distractor analysis (≥5% per distractor) | Researcher | 1 week |
| 7 | Reliability analysis: Cronbach's alpha ≥ 0.70 | Researcher | 1 week |
| 8 | Revise and finalise 20–30 items | Researcher + supervisor | 1 week |
| **Total** | | | **~10–12 weeks** |

> [!IMPORTANT]
> This timeline must be incorporated into the PFE project plan. The questionnaire cannot be validated in parallel with SANAD development unless both proceed independently. The supervisor must advise on whether questionnaire development or SANAD development takes priority.

### 9.3 Questionnaire Specifications

**Item count:** 20–30 final items (after pilot and item analysis)

**Content distribution (recommended):**

| Domain | Items | % |
|---|---|---|
| AES definition and classification | 4–5 | ~18% |
| Immediate first-aid response | 5–6 | ~22% |
| Medical consultation | 3–4 | ~15% |
| Follow-up principles | 4–5 | ~18% |
| Standard precautions and prevention | 5–6 | ~22% |
| General prevention context | 1–2 | ~5% |

**Bloom's taxonomy distribution (recommended):**

| Level | % of items | Rationale |
|---|---|---|
| Remember | ~20% | Critical factual items (e.g., must NOT make bleed) |
| Understand | ~40% | Most nursing knowledge is applied comprehension |
| Apply | ~25% | Scenario-based application to realistic situations |
| Analyse | ~15% | Higher-order reasoning about exposure risk and decisions |

### 9.4 Pre-test/Post-test Design Considerations

**Testing bias mitigation:**

| Issue | Description | Mitigation |
|---|---|---|
| Testing bias | Pre-test exposes answers; post-test scores inflated by memory of pre-test questions | Use parallel forms (Form A for pre-test, Form B for post-test) — requires double the item development effort |
| History | External events (training, guidelines update) may affect results | Record any additional AES training received during study period |
| Maturation | Repeated exposure to AES through daily work may improve scores independently | Note clinical AES exposure events during study period if possible |
| Ceiling effect | High-knowledge nurses may have little room to improve | Report pre-test score distribution; ceiling participants may need separate sub-analysis |
| Floor effect | Very low pre-test scores may indicate questionnaire is too difficult | Report item difficulty analysis; revise if necessary |

**Parallel forms:**
- Develop two forms (A and B) covering the same objectives at equivalent difficulty
- Randomly assign forms to participants (pre-test Form A, post-test Form B, OR randomise which form is used as pre-test)
- Item equivalence must be verified during pilot: parallel items on the same objective must have comparable difficulty and discrimination indices

**Practical constraint:** Parallel forms doubles the item development effort. If resources are insufficient, the supervisor must advise whether parallel forms are required or whether a time-delayed post-test (3–4 weeks) with a different question order is an acceptable compromise.

### 9.5 Ethical Requirements

| Requirement | Description | Status |
|---|---|---|
| Institutional ethical approval | Required before any data collection | 🔲 Must be confirmed with supervisor and institution |
| Informed consent | Explicit written consent before PFE data collection | 🔲 Consent form must be developed |
| Pseudonymisation | Participant codes, not names, in research database | Required |
| Data storage | Research data stored separately from Academy progress | Required |
| Right to withdraw | Participants may withdraw at any time without consequence | Required |
| Data sharing | Research data must not be linked to individual AES incident records | Required |
| Tunisian legal compliance | Organic Law 2004-63 — health data classified sensitive | ⚠️ INPDP registration required for operational deployment |

### 9.6 Statistical Analysis Plan

**Primary analysis:**

| Test | Condition |
|---|---|
| Paired t-test | If pre/post difference scores are normally distributed (Shapiro-Wilk p > 0.05) |
| Wilcoxon signed-rank test | If normality assumption is not met |
| Effect size: Cohen's d | Calculate regardless of significance; small d < 0.2, medium d = 0.5, large d ≥ 0.8 |

**Secondary analyses:**
- Sub-group analysis by seniority (< 5 years, ≥ 5 years experience)
- Sub-group analysis by prior AES history (exposed vs. not exposed)
- Module-level score analysis (which domains showed greatest improvement?)
- Usability and acceptability metrics (SUS or similar scale)

**Sample size considerations:** No a priori power calculation is provided here — this is work for the researcher and supervisor using expected effect sizes from similar nursing education studies (typically moderate effects, d = 0.5–0.8). 🔲 Sample size calculation required before data collection.

---

## 10. French/Arabic Educational Content Strategy

### 10.1 Language Policy

SANAD targets Tunisian healthcare professionals. French is the primary language of medical and nursing education in Tunisia. Arabic (Modern Standard Arabic) is the official language and must be provided as an equal, complete alternative — not a translation of secondary importance.

**Language policy decisions:**

| Decision | Recommendation | Rationale |
|---|---|---|
| Primary content language | French (default) | Medical education in Tunisia is conducted in French |
| Arabic version | Modern Standard Arabic — not dialectal Darija | Professional healthcare context; wider accessibility |
| Clinical acronyms | Retain international form in both languages: AES, VIH, VHB, VHC, PEP, TPE, EPI | These are established international terms; Arabicisation may reduce clarity |
| Numerical values | Western Arabic numerals (0–9) in clinical contexts | Cognitive consistency in clinical interpretation |
| Translation approach | Independent clinical expert translation — not machine translation without review | Clinical accuracy requires expert review |
| Equivalence review | Arabic version requires equivalent clinical review to French version | Cannot assume translation is clinically accurate without independent review |

### 10.2 Key Term Glossary — French/Arabic

The following are research-gathered translations for core AES terminology. **These require validation by an Arabic-fluent clinical professional before publication.**

| French term | Arabic translation (MSA) | Notes |
|---|---|---|
| Accident d'exposition au sang | حادث التعرض للدم | Standard MSA equivalent |
| Exposition percutanée | التعرض عبر الجلد / الوخز بإبرة | Context-dependent |
| Exposition mucocutanée | التعرض المخاطي الجلدي | |
| Prise en charge | التكفل / الإدارة الطبية | Context-dependent |
| Précautions standard | الاحتياطات المعيارية | |
| Équipement de protection individuelle | معدات الوقاية الشخصية | EPI / PPE retained as-is in clinical usage |
| Antiseptique | مطهر | |
| Sérum physiologique | محلول ملحي فيزيولوجي | |
| Prophylaxie post-exposition | الوقاية بعد التعرض | PEP retained as-is |
| Virus de l'immunodéficience humaine | فيروس نقص المناعة البشرية | VIH retained as-is |
| Virus de l'hépatite B | فيروس التهاب الكبد B | VHB retained |
| Virus de l'hépatite C | فيروس التهاب الكبد C | VHC retained |
| Collecteur d'objets piquants et coupants | حاوية الأدوات الحادة | OPCT abbreviation may be retained |
| Médecin du Travail | طبيب العمل | Direct MSA equivalent |
| Suivi | المتابعة | |
| Prévention | الوقاية | |

> [!CAUTION]
> This table is a research aid, not a validated translation. All Arabic educational content must be reviewed by an Arabic-fluent clinical professional before inclusion in SANAD.

### 10.3 Technical Requirements for Arabic Content

The existing SANAD codebase already supports Arabic and RTL, confirmed by review of `src/localization/index.ts`.

| Requirement | Status in codebase | Action needed |
|---|---|---|
| RTL layout support | ✅ Already implemented | Test with educational content screens |
| Arabic locale (`ar`) | ✅ Present in localisation | Add educational content strings |
| RTL text direction | ✅ Supported | Verify rendering of mixed FR/AR + clinical acronyms |
| Bidi text isolation | 🔲 Not verified in educational context | Use Unicode bidi isolation for inline clinical abbreviations in Arabic text |
| Font rendering | 🔲 Not verified for Arabic educational content | Recommend: IBM Plex Sans Arabic / Cairo / Tajawal |

### 10.4 Font Recommendations

| Font | Characteristics | Recommendation |
|---|---|---|
| IBM Plex Sans Arabic | Professional, medical register, good Latin/Arabic pairing | ✅ Primary recommendation |
| Cairo | Geometric, clean, widely used in professional Arab contexts | ✅ Alternative |
| Tajawal | Narrow, good for mobile screens, pairs well with Latin sans-serif | ✅ Alternative for smaller text |
| Noto Sans Arabic | Maximum Unicode coverage, professional | Fallback option |
| Avoid: decorative or calligraphic fonts | Not appropriate for clinical educational content | — |

### 10.5 Content Development Workflow for Bilingual Content

```
Step 1: Author content in French (primary language)
Step 2: Clinical review of French content → APPROVED
Step 3: Expert translation to Modern Standard Arabic
Step 4: Independent Arabic clinical review → APPROVED
Step 5: Technical review of RTL rendering in app
Step 6: Publish both versions simultaneously
```

> [!IMPORTANT]
> Both language versions must be clinically approved before EITHER is published. Publishing an approved French version while the Arabic version is still in draft creates inconsistency and potential clinical risk for Arabic-primary users.

---

## 11. Accessibility and Offline-Learning Requirements

### 11.1 Accessibility Requirements

**Standards basis:** WCAG 2.1 Level AA (W3C), React Native accessibility documentation, and healthcare-specific accessibility considerations for professional mobile applications.

> [!NOTE]
> React Native's built-in accessibility tools cover a substantial but not complete portion of accessibility requirements. Automated tools (Accessibility Scanner, ESLint plugin) catch approximately 30–40% of accessibility issues. Manual testing with TalkBack (Android) is required.

#### 11.1.1 Screen Reader Accessibility

| Requirement | Implementation | Priority |
|---|---|---|
| All interactive elements have `accessibilityLabel` | Required for buttons, images, icons | P0 |
| All buttons have `accessibilityRole="button"` | Required; prevents TalkBack from announcing as "unlabelled" | P0 |
| Images have descriptive labels or `accessibilityElementsHidden` if decorative | Required for educational illustrations | P0 |
| Logical focus order | Native React Native order typically correct; verify complex layouts | P0 |
| `accessibilityHint` for non-obvious actions | Useful for quiz interactions | P1 |
| `accessibilityLiveRegion` for dynamic feedback | Quiz feedback appearing after answer should announce via live region | P0 |
| Form elements: `accessibilityLabel` on all inputs | Research participation forms | P0 |

#### 11.1.2 Visual Accessibility

| Requirement | Implementation | Priority |
|---|---|---|
| Text contrast ratio ≥ 4.5:1 for normal text | Verify all educational text against background | P0 |
| Text contrast ratio ≥ 3:1 for large text (≥ 18pt / 14pt bold) | Verify headings | P0 |
| Never use colour alone to convey meaning | Quiz feedback (correct/incorrect) must use icon + text, not colour only | P0 |
| Dynamic type scaling: `allowFontScaling={true}` on all `<Text>` | Required for accessibility | P0 |
| Minimum touch target 48×48dp | All buttons, quiz answer choices, navigation items | P0 |
| `hitSlop` for small visual elements | Icon buttons and navigation controls | P0 |

#### 11.1.3 Motion and Animation Accessibility

| Requirement | Implementation | Priority |
|---|---|---|
| Check `AccessibilityInfo.isReduceMotionEnabled()` | Before triggering any animation in Academy | P0 |
| Provide non-animated alternatives | Static display if reduce motion is on | P0 |
| Avoid flashing content | No rapid animations in educational content | P0 |

### 11.2 Accessibility Testing Checklist

Before each release:

- [ ] TalkBack manual test on physical Android device (not emulator without Google APIs)
- [ ] Dynamic font scaling test at 1.5× and 2× font size
- [ ] Colour contrast audit of all educational screens
- [ ] Reduced motion test (enable in device accessibility settings)
- [ ] RTL layout test with Arabic locale set on device
- [ ] Touch target size verification (minimum 48×48dp)
- [ ] Offline test: disable network, verify all content loads from local storage
- [ ] Quiz feedback announces correctly via TalkBack

### 11.3 Offline-Learning Requirements

**[EVIDENCE-MODERATE]** Healthcare professionals in clinical settings cannot rely on stable network connectivity. Mobile learning research consistently identifies offline capability as a critical requirement for clinical-environment use.

| Requirement | Implementation strategy | Priority |
|---|---|---|
| All educational content available offline | Bundle lesson content as static JSON files included in APK | P0 |
| All quiz items available offline | Bundle as static JSON (no server request) | P0 |
| All illustrations available offline | Bundle as static assets (SVG or optimised PNG) | P0 |
| Learning progress saved offline | SQLite via op-sqlite (already installed) | P0 |
| No network required to access Academy | No API calls for Academy content access | P0 |
| Content updates: app update model | New educational content delivered via app update (not runtime network fetch) | P0 |
| Research data: sync when online | Research participation data may require sync; design for offline-first with eventual sync | P1 |

**Content bundling strategy:**

```
assets/
  education/
    modules/
      module_a.json        (lessons, quiz items, feedback)
      module_b.json
      module_c.json
      module_d.json
      module_e.json
    illustrations/
      module_a/
        aes_definition.svg
        exposure_types.svg
      module_b/
        handwashing_sequence.svg
        eye_rinse.svg
      ...
    scenarios/
      scenario_1.json
      scenario_2.json
      ...
    glossary.json
```

**JSON lesson structure (design prototype — not authorised for implementation):**

```json
{
  "id": "lesson_b1",
  "moduleId": "module_b",
  "title_fr": "Les premières secondes : piqûre ou coupure",
  "title_ar": "الثواني الأولى: وخز الإبرة أو القطع",
  "estimatedMinutes": 5,
  "bloomLevels": ["remember", "understand", "apply"],
  "clinicalApprovalStatus": "under_review",
  "clinicalReviewer": null,
  "reviewDate": null,
  "screens": [...],
  "quiz": {
    "items": [...]
  }
}
```

---

## 12. Open Educational Media and Licensing

### 12.1 Illustration Licensing Requirements for SANAD

SANAD will be distributed as an APK (Android application package). Any educational illustration must be licensed for:
- **Commercial or non-commercial distribution** (unclear — clarify with supervisor and institution)
- **Redistribution within an application binary** (bundled in APK)
- **Modification** if images need to be adapted or annotated
- **Attribution** (all CC BY resources require attribution to creator in-app or in documentation)

### 12.2 Recommended Sources

| Source | Licence | Medical illustrations | Redistribution in APK | Attribution required | Recommendation |
|---|---|---|---|---|---|
| **Servier Medical Art** | CC BY 4.0 | ✅ 3000+ scientific/medical | ✅ Yes | Yes (in-app or documentation) | ✅ **Primary recommendation** |
| CDC Public Health Image Library (PHIL) | Public domain (US federal employees; verify per file) | ✅ Healthcare images | ✅ Generally yes | No (public domain) | ✅ Recommended for applicable images |
| Wellcome Collection | CC0 (many files) | ✅ Historical/anatomical | ✅ Yes (CC0) | No (CC0) | ✅ For selected images; verify per file |
| Wikimedia Commons | Mixed: CC0, CC BY, CC BY-SA | ✅ Available | ⚠️ Verify per file | Depends on licence | ⚠️ Use only after individual file verification |
| BCcampus OpenEd nursing OER | CC BY | ✅ Sharps safety, PPE | ✅ Yes (verify offline bundling clause) | Yes | ✅ Recommended for sharps/PPE content |
| MedicalGraphics.de | CC BY-NC (some) | ✅ | ⚠️ Verify commercial/NC clause | Yes | ⚠️ Check NC clause for SANAD's distribution model |
| WHO infographics | Various — check each | ✅ | ⚠️ Varies | Depends | ⚠️ Check per document |

### 12.3 Attribution Requirements

For all CC BY resources used in SANAD, attribution must be provided. Recommended location:
- An "À propos / Sources des illustrations" screen within the Academy or the app settings
- Text format: « Illustration : [Title or description], [Author/Organisation], [CC BY 4.0 or other], [URL if applicable] »

### 12.4 Custom Illustration Alternative

If existing open-access illustrations do not meet clinical or visual requirements, custom illustrations are an alternative. This requires:
- A medical illustrator with clinical accuracy experience
- Clinical review of all custom illustrations for accuracy
- Clear IP ownership agreement (work-for-hire, all rights to project owner)
- Significantly higher cost and production time than open-source alternatives

**Recommendation:** Use Servier Medical Art as the primary source. It has 3000+ illustrations, CC BY 4.0, and is specifically designed for scientific and medical education. Commission custom illustrations only where no suitable Servier image exists.

### 12.5 Icon Licensing

Icons in SANAD currently use the Hugeicons abstraction (confirmed in existing codebase). Verify that the Hugeicons licence covers all educational use cases before adding new icons for Academy screens.

---

## 13. Educational MVP Priority Roadmap

### 13.1 P0 — Essential (Initial Release)

These features must be present before SANAD can be used for the PFE study. Without them, the educational experience is incomplete and the primary research outcome cannot be evaluated.

| Feature | Rationale | Technical complexity | Dependency |
|---|---|---|---|
| Independent Academy tab (education tab key already in localisation) | Core product requirement | Low (tab key exists) | None |
| Academy home screen with 5 module cards | Navigation entry point | Low-medium | Module data |
| Module A–E (19 lessons, all content screens) | The curriculum itself | Medium | Clinical approval |
| End-of-lesson quizzes with explanatory feedback | Core learning mechanism (testing effect) | Medium | Clinical approval |
| Completion tracking per lesson (SQLite) | Required for PFE study completion metrics | Low-medium | SQLite (already installed) |
| 5 fictional AES scenarios | Scenario-based learning | Medium | Clinical approval |
| FR + AR content, clinically reviewed | SANAD's target audience | High (content production) | Clinical reviewers + translators |
| Offline content (bundled JSON) | Required for clinical environment use | Medium | Content structure design |
| Glossaire AES (reuse HelpGlossaryScreen pattern) | Reference support | Low (pattern exists) | Glossary content |
| Clinical content approval lifecycle tracking | Governance requirement | Low-medium (internal tooling) | Reviewer names |
| Basic accessibility (TalkBack, contrast, touch targets, font scaling) | Required for professional deployment | Medium | Testing resources |
| Research participation flow (separate from Academy) | Required for PFE study | Medium | IRB approval |

### 13.2 P1 — Valuable (Post-Initial Release)

These features add significant value and may be included in a second release following the initial PFE study.

| Feature | Rationale | Technical complexity |
|---|---|---|
| Spaced review reminders | Long-term retention; prevents forgetting | Medium (notification system) |
| "Continue where you left off" home card | UX quality | Low |
| Module-level quiz (all questions in module, selectable) | Self-assessment tool | Low (reuse quiz component) |
| Reference / quick-reference cards (printable/shareable) | Practical reference | Low-medium |
| Enhanced illustrations (Servier Medical Art integration) | Visual learning support | Low-medium (asset production) |
| Learning progress analytics (per user) | Engagement + self-monitoring | Medium |
| Search across Academy content | Navigation for experienced users | Medium |
| Reduced motion compliance (full audit) | Accessibility completeness | Low |
| Full RTL audit with physical Arabic locale device | Accessibility completeness | Low (testing effort) |
| Arabic font verification (IBM Plex Sans Arabic or Cairo) | Typography quality | Low |

### 13.3 P2 — Advanced / Optional

These features require significant research, design or implementation effort and should not be included in initial or immediate second release without specific project-owner decision.

| Feature | Rationale | Note |
|---|---|---|
| Adaptive learning based on quiz performance | Algorithm required; research evidence is mixed for short curricula | [DESIGN-HYPOTHESIS] |
| Advanced branching scenario trees | High content production cost | Research supports linear scenarios for P0 |
| Audio narration | Accessibility + learning support | Licence and production complexity |
| Institutional content management interface | Useful if content is maintained by multiple authors | Significant technical complexity |
| Advanced learning analytics dashboard | Requires data infrastructure | Significant complexity |

### 13.4 Excluded Features

These features are excluded on grounds of pedagogical evidence, clinical safety, or ethical reasoning:

| Feature | Reason for exclusion |
|---|---|
| Competitive leaderboards | No evidence of benefit for intrinsic knowledge domains; potential harm to motivation |
| Punitive streaks / speed-scoring | Contradicts adult learning principles; not correlated with knowledge outcomes |
| Locked lessons requiring completion prerequisites | Contradicts adult learning autonomy; no evidence of necessity |
| Rewards for guessing | Reinforces guessing behaviour, not learning |
| Clinical certification or competency verification | Out of scope; legal and ethical complexity; not a PFE objective |
| Automated clinical recommendations | Out of scope (clinical safety) |
| Mandatory research participation | Ethical violation — Academy access must be independent of research consent |
| Education gated behind AES declarations | Core product principle — explicitly excluded |
| Cloud dependency for basic Academy access | Contradicts offline-first requirement |
| Machine translation without clinical review | Clinical accuracy risk |

---

## 14. Existing SANAD Codebase Integration Assessment

> [!IMPORTANT]
> This section is research. No implementation is authorised. All codebase observations are based on file inspection during Batch 2 research.

### 14.1 What Already Exists (Confirmed)

| Component | Location | Relevance to Academy |
|---|---|---|
| Education tab key | `src/localization/index.ts` → `navigation.tab.education` | Tab entry point already anticipated in navigation infrastructure |
| SQLite infrastructure | `op-sqlite 11.4.9` in `package.json` | Local learning progress persistence |
| RTL support | Confirmed in localisation system (3 locales: fr, en, ar) | Arabic Academy screens |
| `Questionnaire.tsx` | `src/components/saved/` | Potential reuse for quiz activities |
| `AnimatedProgressCard.tsx` | `src/components/` (confirmed in codebase) | Module completion progress display |
| `CircleProgress.tsx` | Confirmed in components | Circular progress indicators |
| `ProgressIndicator.tsx` | Confirmed in components | Linear progress display |
| `AppCard.tsx`, `AppButton.tsx`, `AppText.tsx`, `AppHeader.tsx` | Core UI components | All reusable for Academy screens |
| `HelpGlossaryScreen` | `src/features/aes-guardian/` (pattern) | Reusable pattern for Academy glossary |
| Theme tokens and design system | Confirmed throughout codebase | Academy inherits design language |
| `react-native-reanimated 3.16.1` | `package.json` | Smooth lesson transitions, progress animations |
| `react-native-svg 15.12.1` | `package.json` | SVG-based educational illustrations |
| `react-native-gesture-handler 2.20.2` | `package.json` | Gesture-based quiz interactions |
| `zustand 4.5.5` | `package.json` | Learning progress state management |
| `@tanstack/react-query 5.66.0` | `package.json` | Optional: if content is ever fetched from network |
| Existing animation infrastructure | `React Native Animated` confirmed in codebase | Supplemented by reanimated |

### 14.2 What Does NOT Exist Yet

| Item | Current status | Action required |
|---|---|---|
| `src/features/academy/` folder | Does not exist | Create from scratch |
| Academy home screen | Does not exist | Design and implement |
| Module screen | Does not exist | Design and implement |
| Lesson screen | Does not exist | Design and implement |
| Quiz screen (educational) | Does not exist | May reuse/adapt `Questionnaire.tsx` pattern |
| Scenario screen | Does not exist | Design and implement |
| Educational content data (JSON) | Does not exist | Author, clinically review, structure |
| Learning progress SQLite schema | Does not exist | Design schema (separate from AES incident schema) |
| `academyHome`, `academyModule`, `academyLesson`, `academyQuiz`, `academyScenario` routes | Not in `routes.ts` | Add when implementing Academy |
| Academy zustand store | Does not exist | Design and implement when building Academy |

### 14.3 New Dependencies Assessment

| Library | Need | Assessment | Action |
|---|---|---|---|
| Lottie (`lottie-react-native`) | Animation for rewards/feedback | Not required for P0 | Do not add unless specific use case proven necessary |
| Skia (`@shopify/react-native-skia`) | Advanced graphics | Not required for P0 | Do not add |
| `react-native-tts` | Audio narration | P2 feature only | Do not add for P0 |
| Any new animation library | Advanced lesson transitions | Not required — reanimated 3.16.1 is sufficient | Do not add |
| Any new UI framework | — | Explicitly excluded by project owner | Do not add |

**Assessment: No new dependencies are required for the P0 Academy release.** All necessary libraries are already in `package.json`.

### 14.4 Recommended Academy Feature Folder Structure

This is a research recommendation, not an implementation instruction.

```
src/features/academy/
├── screens/
│   ├── AcademyHomeScreen.tsx
│   ├── AcademyModuleScreen.tsx
│   ├── AcademyLessonScreen.tsx
│   ├── AcademyQuizScreen.tsx
│   ├── AcademyScenarioScreen.tsx
│   └── AcademyGlossaryScreen.tsx
├── components/
│   ├── ModuleCard.tsx
│   ├── LessonCard.tsx
│   ├── QuizItem.tsx
│   ├── QuizFeedback.tsx
│   ├── LessonProgressBar.tsx
│   └── ScenarioDecision.tsx
├── store/
│   └── academyStore.ts              (zustand learning progress store)
├── data/
│   └── (content imported from assets/education/)
├── hooks/
│   ├── useAcademyProgress.ts
│   └── useLessonContent.ts
└── types/
    └── academy.types.ts
```

---

## 15. Clinical Approval Register

The following items require written approval from a named clinical reviewer before publication in SANAD. This register must be tracked and completed before any educational content is made visible to users.

| # | Content item | Module | Clinical risk | Reviewer required | Status |
|---|---|---|---|---|---|
| 1 | Definition of AES and boundary conditions | A | Medium | Physician/nurse educator | 🔲 Pending |
| 2 | Classification of biological fluids (risk / no risk) | A | Medium | Physician | 🔲 Pending |
| 3 | Wound-care sequence for percutaneous exposure | B | **High** | Named physician (Médecin du Travail) | 🔲 Pending |
| 4 | Specific antiseptic agent(s) and concentration | B | **High** | Named physician | 🔲 Pending |
| 5 | Contact/application duration for antiseptic | B | **High** | Named physician | 🔲 Pending |
| 6 | Eye/mucosal care: rinse, NOT antiseptic | B | **High** | Named physician | 🔲 Pending |
| 7 | Eye/mucosal rinse: solution and duration | B | **High** | Named physician | 🔲 Pending |
| 8 | Actions to avoid (do not make bleed) | B | **High** | Named physician | 🔲 Pending |
| 9 | Appropriate referral physician/service | C | **High** | Named physician | 🔲 Pending |
| 10 | J0 consultation purpose and content | C | Medium | Named physician | 🔲 Pending |
| 11 | PEP — general concepts, physician decides | C | **High** | Infectious disease specialist | 🔲 Pending |
| 12 | HIV transmission principles (general) | C/D | Medium | Physician | 🔲 Pending |
| 13 | HBV transmission principles and vaccination | C/D | Medium | Physician | 🔲 Pending |
| 14 | HCV transmission principles | C/D | Medium | Physician | 🔲 Pending |
| 15 | Follow-up milestones (J15, M1.5, M3 or equivalent) | D | **High** | Named physician | 🔲 Pending |
| 16 | Seroconversion window explanation | D | Medium | Physician | 🔲 Pending |
| 17 | Standard precautions definition and scope | E | Medium | Nurse educator + physician | 🔲 Pending |
| 18 | Sharps handling rules (no recapping, disposal) | E | Medium | Nurse educator | 🔲 Pending |
| 19 | HBV vaccination role in prevention | E | Medium | Physician | 🔲 Pending |
| 20 | All Arabic translations of clinical content | All | Medium | Arabic-fluent clinical professional | 🔲 Pending |
| 21 | All quiz item correct answers | All | **High** | Named clinical reviewer | 🔲 Pending |
| 22 | All scenario correct decisions and feedback text | All | **High** | Named clinical reviewer | 🔲 Pending |

**Total: 22 clinical approval items. All must be in `APPROVED` status before publication of any module.**

---

## 16. Academic and Research Approval Register

| # | Item | Requires approval from | Status |
|---|---|---|---|
| 1 | PFE questionnaire items and correct answers | Academic supervisor + clinical reviewer | 🔲 Pending |
| 2 | Questionnaire content validity review (expert panel) | Named clinical experts (3–5 persons) | 🔲 Pending |
| 3 | Pilot test protocol for questionnaire | Supervisor | 🔲 Pending |
| 4 | Pre-test/post-test design (parallel forms or single form) | Supervisor | 🔲 Pending |
| 5 | Sample size calculation | Supervisor + statistician | 🔲 Pending |
| 6 | PFE timeline integration (questionnaire development → study → analysis) | Supervisor | 🔲 Pending |
| 7 | Informed consent form | Supervisor + institutional ethics committee | 🔲 Pending |
| 8 | Participant recruitment procedure | Supervisor | 🔲 Pending |
| 9 | Research data management plan (storage, pseudonymisation, destruction) | Supervisor + institution | 🔲 Pending |
| 10 | Statistical analysis plan | Supervisor | 🔲 Pending |
| 11 | Academic title and objectives — any proposed change | Supervisor | ⚠️ Do not change without approval |

---

## 17. Institutional and Legal Questions

The following questions require answers from the project owner, supervisor, or institutional authorities before SANAD can be deployed operationally.

| # | Question | Category | Urgency |
|---|---|---|---|
| 1 | Who is the named clinical reviewer for Module B first-aid content? | Clinical governance | 🔴 Critical |
| 2 | What specific antiseptic is recommended by the institution for percutaneous AES first aid? | Clinical content | 🔴 Critical |
| 3 | What is the recommended eye-rinsing protocol (solution, duration) in the institutional context? | Clinical content | 🔴 Critical |
| 4 | What are the follow-up milestones mandated or recommended by the referring institution(s)? | Clinical content | 🔴 Critical |
| 5 | Is institutional ethical committee approval required for the PFE study? If so, which committee and what is the timeline? | Ethics / legal | 🔴 Critical |
| 6 | Has an INPDP registration been initiated for SANAD's data processing activities? | Tunisian data protection law | 🔴 Critical |
| 7 | Who owns the SANAD application and its educational content? Is there an IP agreement? | IP / legal | 🔴 Critical |
| 8 | Will SANAD be distributed via a private/institutional channel or via Google Play? | Deployment | 🔴 Critical |
| 9 | Who will author the Arabic educational content — a human translator with clinical expertise, or another process? | Content production | 🔴 High |
| 10 | Are there institutional restrictions on the use of external open-access medical illustrations (Servier Medical Art)? | Legal / compliance | 🟡 High |
| 11 | Will research participants be recruited from one or multiple institutions? | Research design | 🟡 High |
| 12 | Is there a named infectious disease specialist available to review PEP-related educational content? | Clinical governance | 🟡 High |
| 13 | Will SANAD be available to nurses outside the PFE study context, or only to study participants during the study period? | Deployment / ethics | 🟡 High |
| 14 | What is the planned timeline from content approval to PFE data collection start? | Project planning | 🟡 High |
| 15 | Is there a budget for content production (illustration, translation, clinical review hours)? | Project management | 🟡 High |
| 16 | Will the PFE questionnaire be administered in-app only, or also on paper? | Research design | 🟡 Medium |
| 17 | Are there ISST Tunisia guidelines that specifically govern AES first-aid content for educational purposes? | Legal / clinical | 🟡 Medium |
| 18 | What is the minimum acceptable Cronbach's alpha for the PFE questionnaire as defined by the supervisor? | Academic methodology | 🟡 Medium |

---

## 18. Risks, Limitations and Unresolved Decisions

### 18.1 Clinical Content Risks

| Risk | Severity | Likelihood | Mitigation |
|---|---|---|---|
| Incorrect first-aid instruction published (e.g., antiseptic on eye) | 🔴 Critical | Medium without governance | Mandatory clinical approval lifecycle; Module B highest-priority review |
| Outdated content post-publication | 🔴 High | Medium (guidelines change) | Annual review schedule; version tracking; withdrawal protocol |
| Arabic translation error in clinical content | 🔴 High | Medium without independent review | Independent Arabic clinical review required |
| Machine translation used without review | 🔴 High | Medium | Policy: no machine translation without expert clinical review |
| PEP educational content misinterpreted as recommendation | 🔴 High | Medium | Explicit boundary statements; physician decides framing |

### 18.2 Research and Academic Risks

| Risk | Severity | Likelihood | Mitigation |
|---|---|---|---|
| Questionnaire not validated before data collection | 🔴 High | High without early start | Begin instrument development immediately; this is on the critical path |
| Testing bias from single-form pre/post | 🟡 Medium | High (single form) | Develop parallel forms; supervisor to advise |
| Sample too small for statistically meaningful effect | 🟡 Medium | Medium | Power calculation required early |
| Ceiling effect (nurses already knowledgeable) | 🟡 Medium | Medium | Report pre-test distributions; sub-group analysis |
| Research data contamination with Academy data | 🔴 High | Low with proper design | Strict database separation from design stage |

### 18.3 Technical Risks

| Risk | Severity | Likelihood | Mitigation |
|---|---|---|---|
| Content not ready before study start | 🔴 High | High | Clinical approval is on critical path; plan content production timeline |
| RTL rendering issues with Arabic educational content | 🟡 Medium | Medium | Physical device testing required; allocate time |
| App bundle size increases significantly with bundled content | 🟡 Medium | Medium | Monitor APK size; optimise SVG assets; lazy loading within app |
| op-sqlite schema migration needed for learning progress | 🟡 Low-medium | Low | Plan migrations during design |

### 18.4 Unresolved Research Questions

The following questions remain open and are not resolved by this research batch:

1. **Optimal quiz frequency per lesson:** 3–5 items per lesson is recommended by literature, but the optimal number for the SANAD curriculum length has not been tested.
2. **Effect of mandatory vs. optional progression on learning outcomes:** The recommendation (free navigation) is based on adult learning principles, but its effect on PFE study completion rates is uncertain.
3. **Arabic content efficacy:** Whether Arabic-primary users benefit equally from MSA educational content, or whether some Tunisian dialectal support would improve comprehension, is not addressed in available literature for this specific population.
4. **Illustration effectiveness:** Whether Servier Medical Art illustrations improve learning outcomes in the SANAD context compared to text-only content is not validated.
5. **Long-term retention:** The PFE pre/post design cannot assess long-term retention (beyond the post-test timepoint). Whether SANAD produces durable knowledge change is a question for future research.

---

## 19. Consolidated Bibliography

### Mobile Learning and Microlearning in Nursing

1. Zarshenas L, et al. The effect of microlearning on nurses' knowledge and clinical performance: a systematic review and meta-analysis. *BMC Medical Education*. 2022. PMID/DOI to be verified with supervisor.
2. Jeon H, Kim S. Mobile learning in nursing education: a systematic review. *Nurse Education Today*. 2020;91:104481.
3. Kumar G, Al Eraky MM. A systemic approach to mobile learning in health professions education. *Medical Education Online*. 2021.

### Retrieval Practice and Spaced Repetition

4. Roediger HL, Butler AC. The critical role of retrieval practice in long-term retention. *Trends in Cognitive Sciences*. 2011;15(1):20-27.
5. Karpicke JD, Blunt JR. Retrieval practice produces more learning than elaborative studying with concept mapping. *Science*. 2011;331(6018):772-775.
6. Cepeda NJ, et al. Distributed practice in verbal recall tasks: a review and quantitative synthesis. *Psychological Bulletin*. 2006;132(3):354-380.

### Scenario-Based Learning and Clinical Reasoning

7. Tanner CA. Thinking like a nurse: a research-based model of clinical judgment in nursing. *Journal of Nursing Education*. 2006;45(6):204-211.
8. Bressington DT, et al. The effectiveness of case-based learning in the development of knowledge, attitudes, and behaviours in nursing students: a systematic review. *Nurse Education Today*. 2018.

### Bloom's Taxonomy and Educational Assessment

9. Bloom BS (ed.). *Taxonomy of Educational Objectives: The Classification of Educational Goals. Handbook I: Cognitive Domain*. David McKay; 1956.
10. Anderson LW, Krathwohl DR (eds.). *A Taxonomy for Learning, Teaching, and Assessing*. Longman; 2001.

### MCQ Design and Instrument Development

11. Haladyna TM, Downing SM, Rodriguez MC. A review of multiple-choice item-writing guidelines for classroom assessment. *Applied Measurement in Education*. 2002;15(3):309-333.
12. Lynn MR. Determination and quantification of content validity. *Nursing Research*. 1986;35(6):382-385. [CVI methodology]
13. Streiner DL, Norman GR, Cairney J. *Health Measurement Scales: A Practical Guide to Their Development and Use*. 5th ed. Oxford University Press; 2015. [Cronbach's alpha, item analysis]

### AES Knowledge, Attitudes and Practices — Tunisian Context

14. Studies from Sfax, Monastir and Tunis CHU [generic reference — specific citations to be identified by researcher via supervisor's institutional access to Tunisian academic repositories and infectiologie.org.tn]. Multiple KAP surveys conducted 2010–2022. Findings include: underreporting rates >50% in multiple studies; knowledge gaps in first-aid procedures; non-compliance with standard precautions.
15. ISST (Institut de Santé et de Sécurité au Travail) Tunisia. Guidelines and reference documents on occupational exposures. Available via: www.isst.nat.tn [verification required; access date 2026].

### Pre-test/Post-test Research Design

16. Campbell DT, Stanley JC. *Experimental and Quasi-Experimental Designs for Research*. Rand McNally; 1963. [Foundational text on validity threats]
17. QuantifyingHealth.com. Single-group pre/post study design — validity threats and mitigations [web resource; verification required].
18. Creswell JW. *Research Design: Qualitative, Quantitative, and Mixed Methods Approaches*. 4th ed. SAGE; 2014.

### React Native Accessibility

19. React Native documentation: Accessibility. [https://reactnative.dev/docs/accessibility](https://reactnative.dev/docs/accessibility) [accessed 2026-11-28].
20. W3C. Web Content Accessibility Guidelines (WCAG) 2.1. [https://www.w3.org/TR/WCAG21/](https://www.w3.org/TR/WCAG21/) [accessed 2026-11-28].

### Educational Media Licensing

21. Servier Medical Art. Medical illustration library. CC BY 4.0. [https://smart.servier.com](https://smart.servier.com) [verified 2026-11-28].
22. CDC Public Health Image Library (PHIL). [https://phil.cdc.gov](https://phil.cdc.gov) [Public domain; verified 2026-11-28].
23. Wellcome Collection. Open access digital assets. [https://wellcomecollection.org/works](https://wellcomecollection.org/works) [CC0 for many items; individual file verification required].
24. BCcampus OpenEd. Nursing open educational resources. CC BY. [https://opentextbc.ca](https://opentextbc.ca) [verified 2026-11-28].

### Cognitive Load Theory

25. Sweller J. Cognitive load during problem solving: effects on learning. *Cognitive Science*. 1988;12(2):257-285. [Foundational CLT paper]
26. Paas F, Renkl A, Sweller J. Cognitive load theory and instructional design: recent developments. *Educational Psychologist*. 2003;38(1):1-4.

### Adult Learning

27. Knowles MS, Holton EF, Swanson RA. *The Adult Learner: The Definitive Classic in Adult Education and Human Resource Development*. 8th ed. Routledge; 2015.
28. Deci EL, Ryan RM. The support of autonomy and the control of behavior. *Journal of Personality and Social Psychology*. 1987;53(6):1024-1037. [Self-Determination Theory — motivation]

### Arabic Typography and Bilingual Design

29. W3C Internationalization. Arabic and Hebrew: bidirectional text in HTML/CSS. [https://www.w3.org/International/](https://www.w3.org/International/) [accessed 2026-11-28].
30. IBM Plex Sans Arabic. [https://fonts.google.com/specimen/IBM+Plex+Sans+Arabic](https://fonts.google.com/specimen/IBM+Plex+Sans+Arabic) [Apache 2.0; verified 2026-11-28].

---

## Decision Register

| # | Decision | Recommendation | Evidence level | Approval required | Priority |
|---|---|---|---|---|---|
| D1 | Academy accessibility | No lock; no prerequisites; full independent access from main tab | Strong (adult learning) | ✅ Project owner | P0 |
| D2 | Curriculum structure | 5 independent modules (A–E); free navigation | Moderate (andragogy, microlearning) | 🔲 Supervisor | P0 |
| D3 | Lesson duration | 3–15 minutes per lesson | Strong (microlearning research) | — | P0 |
| D4 | Quiz feedback design | Explanatory feedback (why correct + why wrong) over simple correct/incorrect | Strong (elaborative feedback research) | — | P0 |
| D5 | Spaced repetition | P1 feature only (simple review reminders); full algorithm deferred to P2 | Moderate (spaced repetition research) | 🔲 Project owner | P1 |
| D6 | Competitive leaderboards | Exclude entirely | Moderate (SDT; professional learning research) | ✅ Project owner | Excluded |
| D7 | Mandatory lesson sequence | Exclude; free navigation throughout | Moderate (andragogy) | ✅ Project owner | Excluded |
| D8 | Antiseptic instruction for ocular exposure | Contraindicated; rinse only — MUST be clinically validated | ⚠️ Clinical validation required | 🔲 Named physician | P0 🔴 |
| D9 | PFE questionnaire development | Instrument must be developed from scratch; no existing validated Tunisian tool found | Research finding | 🔲 Supervisor | P0 🔴 |
| D10 | Parallel forms pre/post | Recommended to reduce testing bias | Moderate (Campbell & Stanley) | 🔲 Supervisor | P0 |
| D11 | Arabic content language register | Modern Standard Arabic (not Darija) | Design-hypothesis; professional standard | 🔲 Supervisor + clinical reviewer | P0 |
| D12 | Clinical acronyms in Arabic | Retain international form (AES, VIH, VHB, VHC, PEP) | Design-hypothesis | 🔲 Arabic clinical reviewer | P0 |
| D13 | Primary illustration source | Servier Medical Art (CC BY 4.0) | Verified licensing | ✅ Project owner | P0 |
| D14 | Content bundling | Static JSON files in APK assets; no runtime network fetch for Academy content | Technical requirement (offline) | — | P0 |
| D15 | New dependencies | None required for P0; no Lottie, Skia, new UI framework | Codebase analysis | ✅ Project owner | P0 |
| D16 | Research flow separation | Entirely separate from Academy navigation; separate SQLite tables | Ethics requirement | 🔲 Supervisor | P0 |
| D17 | Content lifecycle | DRAFT → UNDER_REVIEW → APPROVED → PUBLISHED → WITHDRAWN | Clinical governance | 🔲 Project owner | P0 |
| D18 | Follow-up milestones in content | Frame as general examples from literature; institutional schedule may vary | Clinical safety | ⚠️ Named physician | P0 🔴 |

---

## Ten Most Important Findings

1. **No `academy` or `education` feature folder exists in the codebase.** It must be built from scratch. However, the tab key (`navigation.tab.education`) is already in the localisation system, confirming this was planned.

2. **Module B (Réagir immédiatement) is the highest clinical-risk module.** The antiseptic/eye exposure distinction (antiseptic is contraindicated for ocular/mucosal exposure) is a critical safety distinction confirmed by the literature. This is also the most important teaching point in the entire curriculum.

3. **No validated AES knowledge questionnaire exists for the Tunisian nursing context.** The researcher must develop and validate the instrument as part of the PFE, using content validity review (CVI), pilot testing, item analysis (difficulty index, discrimination index), and reliability analysis (Cronbach's alpha). This is on the PFE critical path.

4. **Explanatory feedback is the single highest-impact instructional design decision.** Every quiz item must explain why the correct answer is correct and why the most plausible wrong answer is wrong. Simple correct/incorrect feedback is significantly less effective.

5. **All five libraries needed for the Academy (reanimated, SVG, gesture-handler, zustand, op-sqlite) are already installed.** No new dependencies are required for the P0 Academy release.

6. **Servier Medical Art (CC BY 4.0) provides 3000+ medical illustrations that are fully redistribution-compatible with APK bundling.** This eliminates the need for custom illustration production for most educational content.

7. **The testing effect means quizzes are learning events, not just measurement.** End-of-lesson quizzes should be framed as learning activities, not tests. Low stakes; retry enabled; explanatory feedback required.

8. **Content must pass through a formal clinical approval lifecycle before publication.** A named physician must review and approve all protocol-dependent content in Modules B, C, and D before they can be shown to any user, including beta testers.

9. **The PFE research flow must be strictly separated from Academy access.** Research participation requires explicit informed consent. Academy access requires no consent. These must be two distinct pathways with separate data storage.

10. **Competitive leaderboards and punitive streak mechanics are unsupported by evidence for intrinsic knowledge domains** and are contradicted by Self-Determination Theory research on professional motivation. They should be excluded, not deferred.

---

## Five Highest-Risk Mistakes

> [!CAUTION]
> These are the five mistakes that could most seriously harm the project, users, or the PFE study.

### Mistake 1: Publishing Module B without named clinical physician approval

**Risk:** A nurse reads an incorrect first-aid instruction (e.g., applies antiseptic to an eye) and causes iatrogenic harm. This could expose the project to serious ethical and legal consequences.

**Prevention:** Mandatory clinical approval lifecycle enforced. Module B requires the named physician to sign off before any user can access it. No exception under time pressure.

---

### Mistake 2: Beginning PFE data collection before questionnaire validation

**Risk:** The PFE study produces invalid data due to an unvalidated questionnaire. The academic work is compromised. The primary research outcome cannot be defended.

**Prevention:** Begin instrument development immediately. Instrument development is on the PFE critical path. Do not compress or skip validation steps. Supervisor must confirm the timeline.

---

### Mistake 3: Gating Academy access behind AES declaration, research consent, or any other prerequisite

**Risk:** Fundamental product violation. The core educational mission is blocked. Research participants and clinical users cannot access education freely. Contradicts the PFE's own premise.

**Prevention:** This is a non-negotiable product principle confirmed in the project brief. Academy tab is always accessible. No lock. No prerequisite. No exception.

---

### Mistake 4: Using machine translation without independent Arabic clinical review

**Risk:** Incorrect Arabic educational content is published. A nurse who reads the Arabic version follows incorrect instructions. Clinical harm possible. Research data contaminated if Arabic-language participants receive different information from French-language participants.

**Prevention:** Policy: all Arabic educational content must be reviewed by an Arabic-fluent clinical professional, independently of the French translation process.

---

### Mistake 5: Storing research participant data in the same database tables as Academy progress data

**Risk:** Research data is not pseudonymous; participant data is inadvertently linked to usage patterns; privacy violation under Tunisian Organic Law 2004-63; invalidates research ethics.

**Prevention:** Design separate SQLite tables from the beginning. Research flow uses participant codes only. Academy flow uses a device-local anonymous ID. The two systems must never share a primary key.

---

## P0/P1/P2 Feature Classification

### P0 — Essential (Must be in initial release for PFE study to be valid)

| Feature | Rationale |
|---|---|
| Independent Academy tab entry | Core product requirement |
| Academy home screen (5 module cards) | Navigation |
| Modules A–E (19 lessons, all content) | The curriculum |
| End-of-lesson quizzes with explanatory feedback | Core learning mechanism |
| Completion tracking per lesson | PFE study requirement |
| 5 fictional AES scenarios | Scenario-based learning |
| FR + AR content, clinically reviewed | SANAD's target audience |
| Offline content (bundled JSON) | Clinical environment requirement |
| Clinical content approval lifecycle | Governance |
| Glossaire AES | Reference support |
| Basic accessibility (TalkBack, contrast, touch targets, font scaling) | Professional deployment requirement |
| Research participation flow (separate from Academy) | PFE study |
| Informed consent for research participation | Ethics |

### P1 — Valuable (Second release, post-study)

| Feature |
|---|
| Spaced review reminders |
| "Continue where you left off" home card |
| Module-level quiz |
| Reference / quick-reference cards |
| Servier Medical Art illustrations (enhanced) |
| Learning progress analytics |
| Search across Academy content |
| Full RTL audit with physical device |
| Reduced motion compliance (full audit) |
| Arabic font verification |

### P2 — Advanced / Optional (Future, requires specific decision)

| Feature |
|---|
| Adaptive learning based on quiz performance |
| Advanced branching scenario trees |
| Audio narration |
| Institutional content management interface |
| Advanced learning analytics dashboard |

### Excluded (Never implement)

| Feature | Reason |
|---|---|
| Competitive leaderboards | No evidence of benefit; potential harm |
| Punitive streaks / speed-scoring | Contradicts professional learning principles |
| Locked lessons requiring prerequisites | Contradicts adult learning; product violation |
| Rewards for guessing | Reinforces guessing |
| Clinical certification / competency verification | Out of scope; legal complexity |
| Automated clinical recommendations | Clinical safety |
| Education gated behind AES declarations | Core product principle violation |
| Cloud dependency for Academy access | Offline-first requirement |
| Machine translation without clinical review | Clinical accuracy risk |
| Mandatory research participation | Ethical violation |

---

*End of SANAD Research Programme II — Batch 2*

*Report prepared: 29 November 2026*
*Status: Research only — no implementation authorised*
*Next step: Await explicit project-owner approval before beginning Batch 3*

*Batch 3 scope (pending approval): Gamification, serious games, and real-application workflow analysis (10+ apps)*
