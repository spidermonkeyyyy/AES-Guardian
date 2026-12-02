# SANAD — RESEARCH PROGRAMME II / BATCH 4
## React Native Game Architecture, Offline Implementation & Technical Feasibility

**Research reference date:** 29 November 2026  
**Project:** SANAD — AES Exposure Documentation, Care Orientation, Follow-up & Independent Prevention Education  
**Target repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Execution phase:** **Batch 4 of 5 — Technical Research, Architecture Assessment & Repository Audit (No Implementation Authorised)**  
**Batch status:** Complete — awaiting explicit project-owner approval before Batch 5  

---

> [!IMPORTANT]
> **Strict Non-Implementation Notice:** Zero source files, package manifests, native Android/iOS files, navigation routes, SQLite schemas/migrations, or localisation files were modified during this audit. No dependencies were installed, no APK was built, and no git state was altered. All architectural designs, schemas, and TypeScript prototypes below are technical recommendations subject to clinical validation, academic supervisor approval, and build/device verification before Batch 5 or implementation.

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Architecture Comparison (Approach A vs Approach B vs Approach C)](#2-architecture-comparison)
3. [Proposed Content Architecture & Schemas](#3-proposed-content-architecture--schemas)
4. [Activity and Scenario Engine Design](#4-activity-and-scenario-engine-design)
5. [Persistence and Progress Model](#5-persistence-and-progress-model)
6. [Reward and Progression Logic](#6-reward-and-progression-logic)
7. [Animation and Dependency Assessment](#7-animation-and-dependency-assessment)
8. [Accessibility and RTL Requirements](#8-accessibility-and-rtl-requirements)
9. [Testing Strategy](#9-testing-strategy)
10. [Existing SANAD Repository Audit Findings](#10-existing-sanad-repository-audit-findings)
11. [Technical MVP and Staged Roadmap (P0 / P1 / P2)](#11-technical-mvp-and-staged-roadmap)
12. [Dependency and Source Verification Register](#12-dependency-and-source-verification-register)
13. [Risks and Unresolved Decisions](#13-risks-and-unresolved-decisions)
14. [Final Decision Register](#14-final-decision-register)

---

## 1. Executive Summary

### 1.1 Headline Technical Verdict

Direct inspection of `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2` confirms that SANAD can deliver its independent educational Academy — mission/module navigation, short micro-lessons, interactive quizzes (MCQ, multi-select, true/false, ordering, matching), short 2–3 node fictional branching scenarios, explanatory feedback, French/Arabic RTL support, accessibility, and 100% offline SQLite progress persistence — **inside the existing React Native CLI `0.76.9` codebase with zero new third-party dependencies at P0** (`Technical best practice`, `Proposed architecture`).

### 1.2 Critical Corrections to Historical Assumptions (Verified Repository State)

Repository inspection refuted several historical baseline notes provided in the research brief:

| Dimension | Historical Brief Note | Verified Actual Repository State (`490a302`) | Impact on Batch 4 Design |
|---|---|---|---|
| **Branch & HEAD** | Historical branch `migration/aes-guardian` | On branch `migration/aes-guardian`, commit `490a302` (`feat(aes-guardian): complete theme migration, RTL/multilingual localization, and durable CAPA workflow`), dirty worktree preserved untouched. | Confirmed active branch; worktree must not be disturbed. |
| **TypeScript** | `5.9.3` | `package.json` declares `^5.7.0`; `node_modules/typescript` resolves **`5.9.3`**. | `strict: true` and `resolveJsonModule: true` already enabled (`tsconfig.json`). |
| **SQLite Schema Version** | Historical schema version `8` | **`CURRENT_SCHEMA_VERSION = 12`** in `AesGuardianDatabase.ts` (migrations `1`–`12`, already including `nurse_incidents`, `care_plans`, `follow_up_milestones`, `care_follow_up_reminders`). | New Academy & research tables must start at **Migration `version: 13+`**, never `9`. |
| **SQLite Engine** | "SQLite-based persistence" | `@op-engineering/op-sqlite` `11.4.9` (JSI SQLite) + `DatabaseService.ts` + real `node:sqlite` (`NativeSQLiteAdapter.ts`) for unit tests + regex Jest mock (`__mocks__/@op-engineering/op-sqlite.js`). | Reuse `DatabaseService`; avoid `ON CONFLICT ... DO UPDATE` if relying on the regex mock, or run persistence tests via `NativeSQLiteAdapter`. |
| **Native Architecture** | Unspecified | `android/gradle.properties` sets **`newArchEnabled=false`** and **`hermesEnabled=true`** (`minSdk 24`, `compileSdk 35`, `targetSdk 35`). | **Critical blocker** against Nitro/Fabric-only dependencies (`react-native-mmkv` v3/v4, `@rive-app/react-native` v0.5+, Reanimated 4.x) without a whole-app architecture migration. |
| **Education Screens** | No Academy yet | Bottom tab `education` already routes to **`NurseEducationHomeScreen`** (currently a single placeholder `ActionCard` opening `HelpGlossaryScreen` restricted to 4 exposure terms in nurse mode). | No new tab bar slot needs to be invented; expand `NurseEducationHomeScreen` into the standalone Academy hub. |
| **Dormant Packages** | Unknown | `@supabase/supabase-js` (`^2.49.1`), `@tanstack/react-query` (`^5.66.0`), and root `<GestureHandlerRootView>` (`react-native-gesture-handler`) have **zero active calls** in `src/`/`App.tsx`. | Confirms 100% offline local operation and cautions against gesture-handler-dependent drag-and-drop without root wiring (and poor TalkBack accessibility). |
| **UI Kitten / Dual Theme** | "UI Kitten / Eva foundation" | `@ui-kitten/components 6.2.1` is wrapped via `SanadUiKittenProvider.tsx` **only** (zero screens import UI Kitten widgets); meanwhile **two** colour layers coexist (`colors.ts` via `useTheme()` vs `aesColors.ts`, bridged via `useAesThemePalette.ts`) alongside **two** button/card suites (`AppButton`/`AppCard` vs `AesButton`/`AesCard`). | Standardise all new Academy screens cleanly on one consistent primitive layer without breaking existing screens or introducing a third UI kit. |

### 1.3 Core Architecture Recommendation

- **Recommended Architecture:** **Approach B — Lightweight Data-Driven Educational Engine inside Native React Native Components** (`Proposed architecture`, `Technical best practice`). Store verified, clinically approved FR/AR modules, lessons, questions, and short finite-node fictional scenarios in **bundled static JSON/TypeScript content packs**, render them through a **thin closed-set TypeScript activity dispatcher** backed by SANAD's existing accessible components, and persist learner progress and isolated PFE study attempts inside **new segregated SQLite tables (Migration v13+)** via `DatabaseService`.
- **What Is Rejected:** Approach C (dedicated game engines, Unity/WebView/Phaser, `@rive-app/react-native`, `lottie-react-native`), `react-native-mmkv` v4, Expo APIs (not an Expo app), XP-as-competence, streaks, leaderboards, and any coupling between educational progress, research data, `nurse_incidents`, or `UrgentFirstAidScreen`.

---

## 2. Architecture Comparison

### 2.1 Candidate Approaches Defined

1. **Approach A — Conventional React Native Screens:** Hand-code a separate screen/component per lesson and activity (`LessonB1Screen.tsx`, `LessonB2Screen.tsx`, hardcoded TSX paragraphs, hardcoded `useState` quiz handlers per screen).
2. **Approach B — Lightweight Data-Driven Educational Engine (Recommended):** Author versioned, clinically approved bilingual modules/lessons/activities/finite-node scenarios as declarative TypeScript/JSON bundles (`resolveJsonModule: true`), paired with reusable module/lesson navigators and a closed union of dedicated accessible RN activity renderers (`mcq`, `multi_select`, `true_false`, `ordering`, `matching`, `scenario_branch`), backed by `zustand` session state + `op-sqlite` persistence.
3. **Approach C — Dedicated Game Engine / High-Interaction Framework:** Embed Unity/WebGL WebView canvas, `@rive-app/react-native`, Skia (`@shopify/react-native-skia`), or bespoke full-screen interactive sprite engines managing animations, physics, and narrative states.

### 2.2 Multi-Criteria Technical Comparison

| Evaluation Criterion | Approach A (Conventional Hand-Coded Screens) | **Approach B (Data-Driven Educational Engine — RECOMMENDED)** | Approach C (Dedicated Game Engine / WebView / Rive / Skia) |
|---|---|---|---|
| **Learning Experience** | Consistent native feel, but slow to build richer feedback/retry/review queues consistently across 19 lessons. | High clinical clarity: fast native cards, consistent explanatory debriefs, interactive ordering/matching/2D branching scenarios, opt-in review queue (`Evidence-supported`: Sim et al., 2022). | High visual flash, **but higher extraneous cognitive load** and unnecessary visual stimulation in ward settings. |
| **Development Effort (19 lessons, FR+AR)** | **High boilerplate:** 19+ screens × bilingual copy × repeated feedback/retry wiring (`O(N)` code growth). | **Optimal (`O(1)` renderers + `O(N)` validated content):** build 1 module list, 1 lesson viewer, and 5–6 reusable activity widgets once. | **Prohibitive for PFE:** native bridge/canvas debugging, custom asset pipelines, shader/WebView lifecycle issues. |
| **Maintainability & Clinical Updates** | Modifying a physician-mandated antiseptic instruction requires editing TSX code and auditing UI logic per screen. | Editing clinical guidance updates **declarative JSON/TS content + `clinicalApprovalStatus` metadata** cleanly audited by physicians and Jest validators. | Worst maintainability: scene timelines or compiled game assets cannot easily be audited or updated for FR/AR medical corrections. |
| **Accessibility (TalkBack, Font Scaling 2×, Contrast)** | Strong if carefully hand-coded on every screen, but inconsistencies creep in quickly across 19 files. | **Highest structural consistency:** fix `accessibilityLiveRegion`, 48dp touch targets, `AppText` scaling, and `useReducedMotion()` **once** in shared activity components. | **High failure risk:** Canvas/WebView/Skia/Rive surfaces lose native TalkBack semantics, focus traversal, and OS dynamic font scaling unless bridged manually. |
| **Offline Feasibility** | 100% offline. | **100% offline:** content bundled directly in Metro JS/assets (`resolveJsonModule: true`), state persisted in `op-sqlite`. | Possible offline, **but** WebView bundles or multi-ABI native C++ engines bloat APK size (e.g., Rive ~2.4 MB/ABI; Unity/Skia heavier). |
| **Internationalisation (FR/AR + RTL)** | High manual RTL risk if each screen reinvents row layouts and strings across `localization/index.ts`. | Content schemas enforce symmetrical `{ fr, ar }` pairs verified at test time; shared layout components reuse `getLayoutRowDirection` / `getLayoutTextAlign`. | Very poor for RTL Arabic: canvas text rendering frequently breaks Arabic ligatures, diacritics, and mixed-direction acronyms (`VIH`, `J15`). |
| **Testing Complexity** | Must test 19 independent screen components separately; high test duplication. | **Highly testable:** pure TypeScript schema validation + pure reducers for scoring/idempotency/scenario transitions + 6 focused RNTL widget suites. | Cannot meaningfully unit-test visual canvas states inside Jest/RNTL; requires heavy end-to-end emulator harnesses. |
| **Performance (Low-End Android)** | Fast native Views. | **Fast native Views** (`FlatList`/card pagination, minimal Reanimated SVG micro-feedback, zero heavy runtime VM). | High RAM, WebView/GL context startup lag, battery drain on older hospital staff Android devices. |
| **Dependency Burden & Build Risk** | Zero new packages. | **Zero new packages required for P0.** Preserves `newArchEnabled=false` and current Gradle build. | Requires RN upgrade / `newArchEnabled=true` / Nitro Modules (`@rive-app/react-native`), native CMake/NDK or WebView tooling. |
| **Compatibility with Existing SANAD App** | Fits, but risks repeating `HelpGlossaryScreen`/`Questionnaire` patterns ad hoc. | **Seamless:** extends `NurseEducationHomeScreen` + reuses `Questionnaire.tsx` semantics, `CircleProgress`, `ProgressIndicator`, `AnimatedProgressCard`, `AppText`, `AppIcon`, `DatabaseService`. | Architectural mismatch against SANAD's clean RN `StyleSheet` + UI Kitten/Eva shell + `op-sqlite` foundation. |
| **Suitability for Constrained PFE Prototype** | Risky if clinical reviewers request late copy changes across 19 TSX screens. | **Optimal:** supports rapid clinical copy iteration without UI re-architecture and isolates PFE test banks cleanly. | Unsuitable: over-engineered, brittle build risk, threatens PFE delivery timeline. |

**Recommendation Justification (`Proposed architecture`):** Adopt **Approach B** kept deliberately **thin and bounded** (avoiding over-engineered CMS interpreters or dynamic scripting). Approach A creates unsustainable TSX duplication across 19 bilingual lessons and fragile clinical auditing, whereas Approach C introduces C++/Nitro/canvas compatibility breakages against `newArchEnabled=false` (`RN 0.76.9`) and cripples TalkBack/Arabic RTL accessibility without improving clinical reasoning outcomes. **No broad rewrite of SANAD is required or recommended.**

---

## 3. Proposed Content Architecture & Schemas

### 3.1 Content Storage Strategy Comparison

| Storage Model | Description | Pros | Cons | Verdict for SANAD |
|---|---|---|---|---|
| **1. Bundled Static JSON / TS Modules Only** | Lessons, quizzes, and scenarios compiled into JS bundle (`src/features/academy/content/`), typed via `tsconfig.json` (`resolveJsonModule: true`); zero SQLite content tables. | Zero SQL seeding overhead; instant synchronous load; TypeScript + Jest validate integrity at build time; updates cleanly with APK version; impossible for partial DB corruption to scramble clinical text. | Cannot edit clinical text dynamically over-the-air without app release (actually a **safety advantage** in PFE so unreviewed edits cannot bypass clinical sign-off!). Progress still needs persistence elsewhere. | **Use for Immutable Educational Content.** |
| **2. Local SQLite Tables Only** | Seed all FR/AR lessons, choices, and scenario branches into SQLite tables on app launch alongside user progress. | Unified SQL queries. | Heavy seeding migrations whenever a physician tweaks one French/Arabic explanation; stale seeded text persists if migration fails or down-syncs awkwardly; mixes static authoring domain with mutable user state. | **Do not store lesson copy in SQLite.** |
| **3. Hybrid Model (Bundled Content Pack + SQLite Progress Tables — RECOMMENDED)** | Immutable versioned **JSON/TS content pack** shipped in bundle (`contentVersion: '1.0.0'`) + mutable **SQLite tables** (`academy_*` & `research_*`) referencing stable immutable `moduleId`, `lessonId`, `activityId`, and `contentVersion`. | Best of both worlds: clinical text stays type-checked, offline, immutable, and approval-gated in Git; learner progress, first-attempt records, review queues, and PFE attempts persist transactionally in SQLite without invalidating safely on minor fixes. | Requires clear separation of `contentVersion` vs schema `version`, and orphan-handling rules if a lesson ID is retired/withdrawn. | ✅ **RECOMMENDED (`Technical best practice`, `Proposed architecture`).** |

### 3.2 Complete Conceptual Content & State Data Model

```typescript
// Illustrative TypeScript contract (research specification only — not implemented)

export type AcademyLocale = 'fr' | 'ar';
export type LocalizedCopy = {
  /** Authoritative source language authored first */
  fr: string;
  /** Independently clinically reviewed Modern Standard Arabic */
  ar: string;
};

export type ClinicalApprovalStatus =
  | 'draft'
  | 'under_clinical_review'
  | 'approved'
  | 'published'
  | 'withdrawn';

export type EpistemicCategory =
  | 'established_standard_principle'
  | 'institutional_protocol_dependent'
  | 'physician_only_decision';

export interface ClinicalApprovalMeta {
  status: ClinicalApprovalStatus;
  epistemicCategory: EpistemicCategory;
  contentVersion: string;           // e.g., '1.0.0'
  clinicalReviewerName: string | null;
  clinicalReviewerRole: string | null;
  reviewedAtIso: string | null;     // ISO 8601 date
  arabicReviewerName: string | null;
  arabicReviewedAtIso: string | null;
  sourceCitations: string[];        // e.g., ['INRS ED 6035', 'WHO IPC']
  withdrawalNotice?: LocalizedCopy; // Shown only if status === 'withdrawn'
}

export interface LearningObjective {
  id: string;                       // e.g., 'OBJ-B2'
  code: string;                     // Maps to Batch 2 domain table (e.g., '2.3')
  bloomLevel: 'remember' | 'understand' | 'apply' | 'analyse';
  statement: LocalizedCopy;
  requiresClinicalValidation: boolean;
}

export interface LessonCard {
  id: string;
  order: number;
  title: LocalizedCopy;
  body: LocalizedCopy;
  /** Semantic callout, never colour-only */
  callout?: {
    tone: 'info' | 'warning' | 'clinical_boundary';
    label: LocalizedCopy;
    text: LocalizedCopy;
  };
  /** Static bundled local SVG key or CC BY 4.0 asset reference — never remote URL */
  illustrationId?: string;
  illustrationAlt?: LocalizedCopy;
}

export type ActivityType =
  | 'mcq'
  | 'multi_select'
  | 'true_false'
  | 'ordering'
  | 'matching'
  | 'scenario_branch';

export interface AnswerChoice {
  id: string;
  label: LocalizedCopy;
  isCorrect: boolean;
  /** Specific misconception feedback shown if learner picks this choice */
  specificFeedback?: LocalizedCopy;
}

export interface OrderingStep {
  id: string;
  label: LocalizedCopy;
  /** Explicit expected 1-based rank among valid steps; null if step belongs in "À exclure / Contra-indication" */
  correctPosition: number | null;
  feedbackIfMisplaced: LocalizedCopy;
}

export interface MatchingPair {
  id: string;
  promptLeft: LocalizedCopy;
  matchRight: LocalizedCopy;
  rationale: LocalizedCopy;
}

export interface ScenarioChoice {
  id: string;
  label: LocalizedCopy;
  safetyClassification: 'safe' | 'suboptimal' | 'unsafe';
  nextNodeId: string | null; // null terminates scenario at Debrief screen
  immediateDebrief: LocalizedCopy;
}

export interface ScenarioNode {
  id: string;
  isStart?: boolean;
  isFictionalNoticeRequired: true; // Enforced at compile/test time
  narrative: LocalizedCopy;
  questionPrompt: LocalizedCopy;
  choices: ScenarioChoice[];
}

export interface ExplanatoryFeedbackBundle {
  summaryCorrect: LocalizedCopy;
  whyIncorrectMatters: LocalizedCopy;
  clinicalBoundaryReminder?: LocalizedCopy; // e.g., physician decides PEP/follow-up
  attributionBadge: EpistemicCategory;
}

export type AcademyActivity =
  | {
      id: string;
      type: 'mcq' | 'true_false';
      objectiveId: string;
      prompt: LocalizedCopy;
      choices: AnswerChoice[];
      feedback: ExplanatoryFeedbackBundle;
      approval: ClinicalApprovalMeta;
    }
  | {
      id: string;
      type: 'multi_select';
      objectiveId: string;
      prompt: LocalizedCopy;
      instructionHint: LocalizedCopy; // e.g., "Sélectionnez toutes les erreurs"
      choices: AnswerChoice[];
      feedback: ExplanatoryFeedbackBundle;
      approval: ClinicalApprovalMeta;
    }
  | {
      id: string;
      type: 'ordering';
      objectiveId: string;
      prompt: LocalizedCopy;
      steps: OrderingStep[];
      feedback: ExplanatoryFeedbackBundle;
      approval: ClinicalApprovalMeta;
    }
  | {
      id: string;
      type: 'matching';
      objectiveId: string;
      prompt: LocalizedCopy;
      pairs: MatchingPair[];
      feedback: ExplanatoryFeedbackBundle;
      approval: ClinicalApprovalMeta;
    }
  | {
      id: string;
      type: 'scenario_branch';
      objectiveId: string;
      scenarioTitle: LocalizedCopy;
      fictionalCaseBanner: LocalizedCopy; // "Cas pédagogique fictif — Formation uniquement"
      nodes: Record<string, ScenarioNode>;
      startNodeId: string;
      finalTakeaway: ExplanatoryFeedbackBundle;
      approval: ClinicalApprovalMeta;
    };

export interface AcademyLesson {
  id: string;                    // Immutable key, e.g., 'lesson_b2_eye_splash'
  moduleId: string;
  order: number;
  title: LocalizedCopy;
  estimatedMinutes: number;      // Target 3–15 min
  objectives: LearningObjective[];
  cards: LessonCard[];
  activities: AcademyActivity[]; // 1–5 end-of-lesson retrieval/scenario items
  approval: ClinicalApprovalMeta;
}

export interface AcademyModule {
  id: string;                    // e.g., 'module_b_react'
  code: 'A' | 'B' | 'C' | 'D' | 'E';
  /** Optional "Mission" framing label preserving completely free non-linear access */
  missionTag: LocalizedCopy;
  title: LocalizedCopy;
  summary: LocalizedCopy;
  iconName: string;              // Maps strictly to verified appIconRegistry
  lessons: AcademyLesson[];
  approval: ClinicalApprovalMeta;
}

export interface AcademyContentPack {
  packId: 'sanad_academy_core';
  contentVersion: string;        // Semantic version: MAJOR.MINOR.PATCH
  compatibleMinSchemaVersion: number;
  builtAtIso: string;
  modules: AcademyModule[];
  /** Optional neutral participation milestones (null/empty if omitted at P0) */
  milestones?: Array<{
    id: string;
    title: LocalizedCopy;
    description: LocalizedCopy;
    requiredModuleIds: string[];
    nonCertificationNotice: LocalizedCopy;
  }>;
}
```

### 3.3 Content Versioning, Clinical Publication Gate & Progress Compatibility Rules

1. **Strict Publication Filter (`published` only):** A single pure selector `getPublishableModules(pack)` filters out any module, lesson, or activity whose `approval.status !== 'published'` OR whose `clinicalReviewerName` / `arabicReviewerName` is null when `requiresClinicalValidation` is true. If an item transitions to `'withdrawn'` in a future release, the UI renders its `withdrawalNotice` instead of broken history.
2. **Semantic Content Versioning Without Silent Progress Loss:**
   - **`PATCH` (`1.0.0` → `1.0.1`):** Typo, wording polish, or accessibility label fix. Completed lessons remain `'completed'`.
   - **`MINOR` (`1.0.x` → `1.1.0`):** New optional lesson/scenario added to a module. Previously completed lessons remain `'completed'`; module numerator updates automatically (`4/4` → `4/5`) without erasing history.
   - **`MAJOR` (`1.x.x` → `2.0.0`):** Material clinical protocol revision (e.g., approved antiseptic update or revised eye irrigation duration in Module B). SQLite stores `completed_content_version` per lesson; when `majorVersion(saved) < majorVersion(current)`, SANAD preserves the nurse's historical completion record while displaying a neutral informational pill (**"Contenu clinique mis à jour — révision conseillée"**) rather than wiping progress or blocking access.
3. **Compile-Time & Test-Time Content Integrity Checks:** Because `tsconfig.json` enables `strict: true` and `resolveJsonModule: true`, importing JSON content or typed `.ts` content modules + running a dedicated Jest validator (`academy-content-integrity.test.ts`) immediately flags: missing Arabic translations, empty strings, missing `clinicalApprovalStatus`, unlinked scenario `nextNodeId` targets, circular scenario graphs, or multiple-choice items without a valid answer key.
4. **Hard Isolation Between Domains:** Educational JSON packs have **zero foreign keys, queries, or references** to `nurse_incidents`, `aes_declarations`, `care_plans`, or `research_study_*` tables.

---

## 4. Activity and Scenario Engine Design

### 4.1 Evaluating Implementation Options

| Engine Pattern | What It Involves | Strengths | Weaknesses / Over-Engineering Risks | Decision for SANAD |
|---|---|---|---|---|
| **1. Generic Form / Scriptable CMS Engine** | Arbitrary JSON layout AST, expression evaluators, dynamic rule DSLs (`"if score > 2 && tag == 'eye'"`). | Infinite theoretical flexibility. | Extreme complexity, brittle accessibility, massive bug surface, embeds pseudo-clinical conditionals inside generic UI scripts. | ❌ **REJECT** |
| **2. Arbitrary Graph-Based Branching Engine** | Cyclic DAG/graph interpreter with inventory variables, character HP/stress meters, multiple converging/diverging endings. | Suits deep RPGs (Model C). | Combinatorial clinical audit explosion; hard for screen readers; high maintenance in FR+AR. | ❌ **REJECT** |
| **3. Thin Activity Dispatcher + Dedicated Accessible Renderers + Finite-Step Linear-Branching Scenario Reducer (RECOMMENDED)** | A small, closed discriminated-union dispatcher (`ActivityRenderer`) delegating to 5 small single-purpose native components (`ChoiceQuestionView`, `OrderingActivityView`, `MatchingActivityView`, `ScenarioBranchView`, plus shared `ExplanatoryFeedbackPanel`), driven by a pure deterministic TypeScript state reducer. | Simple to inspect (~150 lines/component); reuses `Questionnaire.tsx` accessibility & layout conventions; pure unit-testable transitions; zero risk of clinical rules hiding in generic scripts; supports retry & review cleanly. | Adding a radically new 7th activity mechanic later requires adding 1 React component (healthy, explicit friction!). | ✅ **RECOMMENDED (`Proposed architecture`, `Technical best practice`).** |

### 4.2 Handling Every Interaction Type Simply & Accessibly

1. **Multiple Choice & True/False (`mcq`, `true_false`):** Reuse the compound context pattern from existing `src/components/saved/Questionnaire.tsx` (`accessibilityRole="radiogroup"` / `"radio"`, `accessibilityState={{ checked, selected }}`, `minHeight: 48` rows, `getLayoutRowDirection`), **plus** a dedicated *"Valider ma réponse"* / immediate reveal transition that renders the shared `ExplanatoryFeedbackPanel` (`accessibilityLiveRegion="polite"`) without advancing automatically until the learner reads and taps *"Continuer"* or *"Réessayer"*.
2. **Multi-Select / Identify-the-Errors (`multi_select`):** Reuse `Questionnaire`'s checkbox variant (`accessibilityRole="checkbox"`, minimum `48dp` row target) + explicit *"Valider la sélection"* button. Feedback compares selected IDs against `isCorrect` IDs and displays missed items *plus* why any wrong choice was unsafe.
3. **Ordering (`ordering`) — Tap-to-Order + Up/Down Controls (No Drag-and-Drop):** Avoid `PanResponder`/gesture-handler drag-and-drop (requires `<GestureHandlerRootView>` missing in `App.tsx`, fails TalkBack focus, struggles on small screens). Instead:
   - Unplaced step cards appear as 48dp accessible `Pressable` tiles; tapping moves a card into the numbered sequence slot (`1, 2, 3...`).
   - Placed step rows include `48×48dp` **Move Up / Move Down / Remove** icon buttons with explicit labels (e.g., *"Monter étape 2 : Laver à l'eau et au savon"*).
   - If a lesson includes a contraindicated trap card (*"Faire saigner la plaie"*), show an explicit *"Geste à proscrire"* bucket or highlight on check.
4. **Matching (`matching`) — Accessible Two-Column / Sequential Tap-to-Pair:** Learner taps one prompt tile on the start side (highlighted with border + badge `"Sélectionné"`, never colour-only), then taps its matching safeguard tile on the opposite side. Works cleanly in both LTR (`fr`) and RTL (`ar`) row directions, announces paired state to TalkBack, and immediately explains mismatches non-punitively before un-highlighting.
5. **Selection of Relevant Precautions (`multi_select` or contextual `mcq`):** Uses the exact same multi-select or single-select renderer — **zero extra engine code needed**.
6. **Short & Limited Branching Fictional Scenarios (`scenario_branch`):** Pure finite-node directed acyclic flow (`nodes: Record<string, ScenarioNode>`, max depth 2–4 nodes). Each node displays the mandatory *"Cas pédagogique fictif"* badge + concise ward vignette + 2–3 choices. Tapping a choice reveals that specific decision's `immediateDebrief` (explaining safe vs suboptimal vs unsafe rationale without "game-over" shaming) before exposing *"Étape suivante"* or *"Voir la synthèse"*. Note: even after choosing an unsafe branch, the debrief guides the learner cleanly through the clinical correction — never trapping them in a punitive loop.
7. **Explanatory Feedback, Retry & Review:** Handled uniformly by a **single shared `ExplanatoryFeedbackPanel` component** and a **single shared `useActivitySession` reducer** across all 6 activity types.

### 4.3 Core Guardrails Embedded in the Engine Architecture

```typescript
// Illustrative pure activity session reducer (research specification only)

export interface ActivitySessionState {
  activityId: string;
  attemptCount: number;
  firstAttemptSubmitted: boolean;
  firstAttemptCorrect: boolean | null;
  lastAttemptCorrect: boolean | null;
  showingFeedback: boolean;
  flaggedForReview: boolean;
  /** Scenario-specific linear trace */
  currentScenarioNodeId: string | null;
  visitedNodeIds: string[];
}

export type ActivityEvent =
  | { type: 'SUBMIT_ANSWER'; isCorrect: boolean }
  | { type: 'ADVANCE_SCENARIO_NODE'; nextNodeId: string | null; isSafeChoice: boolean }
  | { type: 'REQUEST_RETRY' }
  | { type: 'TOGGLE_REVIEW_FLAG' };

export function reduceActivitySession(
  state: ActivitySessionState,
  event: ActivityEvent,
): ActivitySessionState {
  switch (event.type) {
    case 'SUBMIT_ANSWER': {
      const attemptCount = state.attemptCount + 1;
      return {
        ...state,
        attemptCount,
        firstAttemptSubmitted: true,
        // Lock first-attempt accuracy permanently on attempt #1 (cannot be overwritten by retries)
        firstAttemptCorrect: state.firstAttemptSubmitted ? state.firstAttemptCorrect : event.isCorrect,
        lastAttemptCorrect: event.isCorrect,
        showingFeedback: true,
        // Automatically queue first-attempt misses for optional review (user can unflag anytime)
        flaggedForReview: state.flaggedForReview || (!state.firstAttemptSubmitted && !event.isCorrect),
      };
    }
    case 'REQUEST_RETRY':
      return { ...state, showingFeedback: false };
    case 'TOGGLE_REVIEW_FLAG':
      return { ...state, flaggedForReview: !state.flaggedForReview };
    case 'ADVANCE_SCENARIO_NODE':
      return {
        ...state,
        currentScenarioNodeId: event.nextNodeId,
        visitedNodeIds: event.nextNodeId
          ? [...state.visitedNodeIds, event.nextNodeId]
          : state.visitedNodeIds,
        showingFeedback: false,
      };
  }
}
```

**How this prevents the 6 architectural failure modes:**
- **No excessive abstraction:** Only 1 closed `switch` over 6 `ActivityType` strings and 1 pure state reducer.
- **No duplicated screen logic:** All lessons share one `AcademyLessonScreen` container + one `ExplanatoryFeedbackPanel`.
- **No unnecessary dependencies:** Pure React Native state + Views + `Pressable`.
- **No inconsistent feedback:** Every activity renders through `ExplanatoryFeedbackPanel` requiring `summaryCorrect` and `attributionBadge` in TypeScript.
- **No inaccessible interactions:** Zero drag-and-drop gestures, zero countdown timers, minimum `48dp` buttons.
- **No embedded clinical decision logic:** The engine evaluates static `isCorrect` / `safetyClassification` booleans pre-authored and physician-approved in content JSON — it **never computes risk scores, PEP indications, serology windows, or treatment rules**.

---

## 5. Persistence and Progress Model

### 5.1 Local Storage Options Comparison (Verified Against SANAD Environment)

| Option | Current Repo Status & Checked Version | Maintenance & RN `0.76.9` Compatibility | Architecture (`newArchEnabled=false`) & Native Build Impact | Strengths & Limitations for SANAD Academy | Verdict |
|---|---|---|---|---|---|
| **`@op-engineering/op-sqlite`** | **Already installed (`11.4.9`)** and actively wired in `DatabaseService.ts` + `AesGuardianDatabase.ts` (schema v12) + `NativeSQLiteAdapter.ts`. | Actively maintained MIT package; verified compatible with RN `0.76.9` in SANAD's existing build (`android/`). | Already linked, configured, and tested in SANAD (`PRAGMA journal_mode = WAL`, `PRAGMA foreign_keys = ON`). Zero new native setup or ABI risk. | ACID transactions, relational foreign keys, indexes, fast synchronous/async JSI SQLite queries, clean auditability, supports separate tables for `academy_*` and `research_*`. | ✅ **USE AS PRIMARY PERSISTENCE (`Technical best practice`, `Evidence-supported` in codebase).** |
| **`@react-native-async-storage/async-storage`** | **Already installed (`^1.21.0` declared, `1.24.0` installed)** and mocked in `jest.setup.js`; used in `onboardingStorage.ts` & `localization/index.ts`. | Actively maintained MIT package; verified compatible with RN `0.76.9` (`newArchEnabled=false` & `true`). | Already linked and mocked in Jest. | Key-value string store only; **6 MB default Android SQLite backing limit**; lacks relational integrity/transactions/indexes; unencrypted plain key-value store. Fine only for tiny flags (`@sanad/locale`, optional active learner profile key, first-launch flag). | ⚠️ **Keep strictly for tiny UI/locale/session flags — NOT relational learning/attempt logs.** |
| **`react-native-mmkv`** | **NOT installed.** Latest `v4.x` (`v4.3.2+`) relies on `react-native-nitro-modules` (C++ Nitro). `v3.x` required New Architecture TurboModules; legacy `v2.x` is older. | MIT licence; `v4` requires RN `0.75+` Nitro Modules / modern C++ toolchain. | **High friction / untested in SANAD:** SANAD currently uses **`newArchEnabled=false`** and no `react-native-nitro-modules`. Adding MMKV adds extra C++ native compilation + breaks zero-dependency stability. | Fast sync key-value reads, **but unnecessary**: SQLite via `op-sqlite` already runs locally on JSI and easily handles a ~19-lesson curriculum with sub-millisecond reads! | ❌ **REJECT / DO NOT INSTALL.** |
| **Expo APIs (`expo-sqlite`, `expo-secure-store`, `expo-file-system`)** | **NOT available.** Verified `package.json` contains **zero** `expo` packages and `android/` uses bare `@react-navigation` + `@react-native-community/cli`. | Incompatible without installing `expo` native modules SDK across Android/iOS. | Major unwanted framework intrusion explicitly forbidden by project owner constraints. | N/A | ❌ **INCOMPATIBLE / EXCLUDED.** |

> [!CAUTION]
> **Critical Jest Mock Pitfall Discovered (`__mocks__/@op-engineering/op-sqlite.js`):**
> Direct inspection of `__mocks__/@op-engineering/op-sqlite.js` (lines 197–255) proves that the regex-based mock only parses `INSERT OR IGNORE` and `ON CONFLICT (<col>) DO NOTHING`. It does **NOT** parse SQLite `ON CONFLICT (...) DO UPDATE SET ...` (`UPSERT`) syntax! Any future Academy persistence repository writing `UPSERT` statements would silently misbehave under the default Jest mock unless it uses `INSERT OR IGNORE` + explicit `UPDATE` inside `DatabaseService.transaction(...)` AND runs migration/transaction regression suites through `NativeSQLiteAdapter.ts` (`node:sqlite`), just like existing Wave 8/9 database tests.

### 5.2 Proposed Segregated Database Tables (Illustrative Migration `version: 13`)

**Hard Segregation Rule:** None of the tables below reference `nurse_incidents`, `care_plans`, `aes_declarations`, or `demo_users` health records! Learning progress uses an opaque pseudonymous `learner_key` (e.g., local default `'local_learner_1'` or a quick-switched shared-device profile key, independent of clinical incident ownership), while PFE study evaluations live in strictly separate `research_*` tables keyed only by an anonymous `participant_code`.

```sql
-- Illustrative Schema Extension — Migration v13 (Research Proposal Only — Do Not Apply Yet)

-- 1. Segregated Ordinary Academy Lesson Progress
CREATE TABLE IF NOT EXISTS academy_lesson_progress (
  id                       INTEGER PRIMARY KEY AUTOINCREMENT,
  learner_key              TEXT    NOT NULL DEFAULT 'local_default',
  module_id                TEXT    NOT NULL,
  lesson_id                TEXT    NOT NULL,
  status                   TEXT    NOT NULL CHECK (status IN ('not_started', 'in_progress', 'completed')),
  last_card_index          INTEGER NOT NULL DEFAULT 0,
  completed_content_version TEXT,
  first_completed_at       TEXT,
  last_activity_at         TEXT    NOT NULL,
  updated_at               TEXT    NOT NULL,
  UNIQUE (learner_key, lesson_id)
);
CREATE INDEX IF NOT EXISTS idx_academy_progress_learner
  ON academy_lesson_progress(learner_key, module_id, status);

-- 2. Segregated Activity Attempt Summary (Separating First-Attempt vs Retry & Scenario Completion)
CREATE TABLE IF NOT EXISTS academy_activity_outcomes (
  id                      INTEGER PRIMARY KEY AUTOINCREMENT,
  learner_key             TEXT    NOT NULL DEFAULT 'local_default',
  lesson_id               TEXT    NOT NULL,
  activity_id             TEXT    NOT NULL,
  activity_type           TEXT    NOT NULL CHECK (activity_type IN (
                            'mcq', 'multi_select', 'true_false', 'ordering', 'matching', 'scenario_branch'
                          )),
  content_version         TEXT    NOT NULL,
  first_attempt_correct   INTEGER CHECK (first_attempt_correct IN (0, 1)), -- Immutable once set on attempt #1!
  latest_attempt_correct  INTEGER NOT NULL CHECK (latest_attempt_correct IN (0, 1)),
  attempt_count           INTEGER NOT NULL DEFAULT 1,
  retry_resolved          INTEGER NOT NULL DEFAULT 0 CHECK (retry_resolved IN (0, 1)),
  scenario_completed      INTEGER NOT NULL DEFAULT 0 CHECK (scenario_completed IN (0, 1)),
  idempotency_key         TEXT    NOT NULL UNIQUE, -- Prevents duplicate submission on tap-spam / crash recovery
  first_attempted_at      TEXT    NOT NULL,
  last_attempted_at       TEXT    NOT NULL,
  UNIQUE (learner_key, activity_id)
);
CREATE INDEX IF NOT EXISTS idx_academy_outcomes_learner_lesson
  ON academy_activity_outcomes(learner_key, lesson_id);

-- 3. Optional Self-Directed Review Queue ("À revoir" — Zero Nagging Streaks)
CREATE TABLE IF NOT EXISTS academy_review_queue (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  learner_key         TEXT    NOT NULL DEFAULT 'local_default',
  lesson_id           TEXT    NOT NULL,
  activity_id         TEXT    NOT NULL,
  reason              TEXT    NOT NULL CHECK (reason IN ('missed_first_attempt', 'user_bookmarked', 'content_updated')),
  review_count        INTEGER NOT NULL DEFAULT 0,
  resolved            INTEGER NOT NULL DEFAULT 0 CHECK (resolved IN (0, 1)),
  added_at            TEXT    NOT NULL,
  last_reviewed_at    TEXT,
  UNIQUE (learner_key, activity_id)
);

-- 4. Optional Neutral Participation Milestones (If Retained — Zero Clinical Certification)
CREATE TABLE IF NOT EXISTS academy_milestones (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  learner_key         TEXT    NOT NULL DEFAULT 'local_default',
  milestone_id        TEXT    NOT NULL,
  content_version     TEXT    NOT NULL,
  idempotency_key     TEXT    NOT NULL UNIQUE,
  awarded_at          TEXT    NOT NULL,
  UNIQUE (learner_key, milestone_id)
);

-- 5. Strictly Isolated PFE Research Assessment Table (NEVER joined with academy_* or nurse_incidents)
CREATE TABLE IF NOT EXISTS research_study_attempts (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  participant_code    TEXT    NOT NULL, -- Pseudonymous study code entered per session
  phase               TEXT    NOT NULL CHECK (phase IN ('pre_test', 'post_test', 'delayed_retention')),
  form_variant        TEXT    NOT NULL CHECK (form_variant IN ('A', 'B', 'single')),
  score_raw           INTEGER NOT NULL,
  score_max           INTEGER NOT NULL,
  responses_json      TEXT    NOT NULL, -- Item-level responses without PII
  academy_exposure_at_baseline INTEGER NOT NULL DEFAULT 0, -- Flag if nurse accessed Academy before pre-test!
  idempotency_key     TEXT    NOT NULL UNIQUE,
  completed_at        TEXT    NOT NULL,
  UNIQUE (participant_code, phase)
);
```

### 5.3 Handling Persistence Reliability, Privacy & Lifecycle Edge Cases

- **Idempotency & Duplicate-Reward Prevention:** Every lesson-completion write and milestone check executes inside a single `DatabaseService.transaction(...)` guarded by both deterministic `UNIQUE (learner_key, ...)` constraints and per-action `idempotency_key` (directly following SANAD's existing durable CAPA idempotency pattern in `capa_creation_operations` and `nurse_incidents`).
- **App Restart Recovery & Interrupted Activities:** `last_card_index` saves quietly whenever a learner advances a lesson card (`onCardChange`), so killing the OS process mid-lesson restores the exact card upon reopen. Transient unsaved quiz/scenario selections stay safely in memory unless submitted, avoiding half-corrupted grading rows.
- **Corrupt / Orphaned Progress Recovery:** When hydrating progress from SQLite against the current bundled `AcademyContentPack`, any row referencing a deleted or `withdrawn` `lessonId` is gracefully filtered out from numerator calculations without crashing `Math.min(completed / total, 1)` (`CircleProgress.tsx` already defends against division-by-zero via `usableMax > 0`).
- **Shared-Device Privacy, Data Minimisation & Full Deletion:** Ward tablets shared across hospital shifts expose a lightweight **"Changer d'apprenant / Effacer ma progression locale"** control in Academy settings: users can run under an anonymous device profile or wipe `WHERE learner_key = ?` cleanly via `DELETE FROM` inside a transaction (`academy_lesson_progress`, `academy_activity_outcomes`, `academy_review_queue`, `academy_milestones`) **without touching any hospital `nurse_incidents` or `care_plans` rows**. Research mode prompts for a pseudonymous `participant_code`, persists only upon explicit completion, and clears screen state immediately on exit. Zero names, emails, CIN numbers, phone numbers, or source-patient details are ever collected in Academy tables.

---

## 6. Reward and Progression Logic

### 6.1 Architectural Separation of the Six Distinct Measures

| Construct | Database Column / Representation | Technical Mutation Rule | UI Presentation Rule |
|---|---|---|---|
| **1. Participation** | `academy_lesson_progress.status IN ('in_progress', 'completed')` + `last_activity_at` | Set on opening card 0 of a lesson; updated as cards are read. | Rendered calmly as *"Consulté"* / *"En cours"*. |
| **2. Lesson Completion** | `academy_lesson_progress.status = 'completed'` + `first_completed_at` | Awarded atomically inside a DB transaction only once all lesson cards are read and end-of-lesson activities are submitted (never skipped via back button). | Displayed as neutral numerator `"3 / 4 leçons parcourues"` (`AnimatedProgressCard`). |
| **3. First-Attempt Accuracy** | `academy_activity_outcomes.first_attempt_correct` (`0 \| 1`) | **Write-once:** set exclusively when `attempt_count === 1`; SQL `UPDATE` on retries is **explicitly forbidden** from altering `first_attempt_correct`. | Used strictly for aggregate self-reflection (or optional anonymous study analytics), **never** used to lock content or shame learners. |
| **4. Retry Performance** | `attempt_count > 1`, `latest_attempt_correct = 1`, `retry_resolved = 1` | Increments `attempt_count` on `REQUEST_RETRY` + `SUBMIT_ANSWER`; sets `retry_resolved = 1` when ultimately answered accurately after reading explanatory feedback. | Displayed helpfully as *"Compris après révision"* rather than pretending first-attempt mastery. |
| **5. Scenario Completion** | `academy_activity_outcomes.scenario_completed = 1` | Set only when the terminal node (`nextNodeId === null`) and final debrief screen are reached. | Displayed as *"Scénario exploré"* regardless of which learning mistakes occurred along the path. |
| **6. Delayed Retention** | `academy_review_queue.review_count` + `resolved = 1` (in-app) AND `research_study_attempts (phase = 'delayed_retention')` (PFE only) | Review queue item resolves only when answered accurately on a later distinct session (`last_reviewed_at > added_at`); PFE delayed test stays isolated in `research_study_attempts`. | Surfaced purely as an opt-in *"Notion consolidée"*, never equated with clinical competence. |

### 6.2 Technical Rules on Rewards, XP & Exclusions

- **XP Decision:** **Exclude numeric XP completely at P0 (`Evidence-supported`, `Technical best practice`).** Replacing `"1,250 XP"` with exact domain coverage (`"Module B : 4/4 leçons parcourues"`) prevents trivial grinding, avoids equating point totals with clinical safety competence, and eliminates anti-farming complexity over meaningless numerical scores. *If a future P1 iteration adds a summary counter for any reason, it must represent unique completed items (`completedActivities / totalActivities`), strictly capped at `1` credit per `activity_id` via `UNIQUE (learner_key, activity_id)` so retries/restarts yield zero extra increments.*
- **Mission Completion & Progress Indicators:** Module cards render `CircleProgress` or `ProgressIndicator` driven solely by `completedLessons / totalPublishedLessons`. Finishing all published lessons in a module marks a calm milestone (`academy_milestones`, unique per `(learner_key, milestone_id)`) with explicit copy: *"Module parcouru — repère personnel sans valeur de certification clinique"*.
- **Optional Review Reminders:** Compute due review count purely on app/tab entry (`evaluateAcademyReviewQueue()`), mirroring SANAD's existing deterministic date logic (`care-follow-up-reminders.ts`). Do **not** schedule background OS push alarms for educational content — avoiding push-notification fatigue and protecting urgent clinical reminders (`care_follow_up_reminders`) from dilution.
- **Explicit Exclusions:** Zero **Levels** ("Expert AES"), zero **Streaks** (consecutive days), zero **Leaderboards** (local-first schema does not support peer rankings), zero **speed-based bonuses** (do not store/score response latency as a grade), and zero **content locks** (all 5 modules open freely on day 1).

---

## 7. Animation and Dependency Assessment

### 7.1 Technical Verification of Candidate Options Against SANAD (`RN 0.76.9`, `newArchEnabled=false`, `Hermes=true`)

| Library / Option | Version Checked & Licence | Maintenance & RN `0.76.9` Support | Architecture (`newArchEnabled=false`) & Native Build Impact | Android Performance, Reduced Motion & Accessibility | Inclusion Decision & Classification |
|---|---|---|---|---|---|
| **1. `react-native-reanimated`** | **`3.19.5` installed** (`^3.16.1` in `package.json`) · **MIT** | Actively maintained (Software Mansion). **3.x branch explicitly maintains Legacy Architecture (`newArchEnabled=false`) + RN 0.76.** *(Note: Reanimated `4.0+` drops Legacy Architecture entirely and extracts `react-native-worklets`.)* | **Already installed and configured** (`babel.config.js` includes `'react-native-reanimated/plugin'`). Zero native changes. Wait: do **not** upgrade to v4.0 unless `newArchEnabled=true` is enabled project-wide. | UI-thread JSI worklets (`AnimatedAppIcon.tsx`, `ProgressIndicator.tsx`, `AesToast.tsx`); first-class `useReducedMotion()` hook already verified working in SANAD! | ✅ **KEEP & PRIMARY CHOICE (`Verified compatible`)**. |
| **2. SVG Animations (`react-native-svg` + Reanimated)** | **`15.12.1` installed** · **MIT** | Actively maintained; supports Fabric and Legacy Arch on RN 0.76. | **Already installed** and powers `AppIcon.tsx` (`Hugeicons`), `CircleProgress.tsx`, and `CheckDrawIcon` (`Animated.createAnimatedComponent(Path)`). | Great for crisp small animated ticks (`check-draw`), radial rings (`CircleProgress`), and simple anatomical/PPE vector diagrams. *Android caveat:* avoid massive >100-node inline SVGs inside scrolling lists (`FlatList`) — convert multi-layer complex illustrations to static raster PNG/WebP (`<Image>`) if complex. | ✅ **KEEP for rings, small icons & simple diagrams (`Verified compatible`)**. |
| **3. React Native `Animated` (Core)** | Built into **`react-native 0.76.9`** · **MIT** | Core RN runtime; works identically under Old & New Architecture. | Zero extra build dependencies (`useNativeDriver: true` for opacity/transform). | Good for simple fades/press scales, though less ergonomic than Reanimated for SVG stroke props (`CircleProgress`) and lacks a built-in synchronous `useReducedMotion()` hook unless subscribing to `AccessibilityInfo.isReduceMotionEnabled()`. | ⚠️ **Allowed fallback only; prefer Reanimated 3.19.5 for consistency.** |
| **4. React Native `LayoutAnimation`** | Built into **`react-native 0.76.9`** · **MIT** | Core RN runtime; currently **0 usages** in `src/`. | Under SANAD's `newArchEnabled=false`, requires global Android opt-in (`UIManager.setLayoutAnimationEnabledExperimental(true)`). Also has documented RN 0.76 edge-case regressions on rapid layout mutations. | Harder to guard reliably with `useReducedMotion()` per component compared to Reanimated `FadeIn` / `withTiming`; can interfere with ordering list TalkBack focus stability. | ❌ **AVOID — do not use for interactive ordering/feedback cards.** |
| **5. Existing SANAD Icon & Animation Primitives** | Internal codebase (`AnimatedAppIcon`, `CircleProgress`, `ProgressIndicator`, `AnimatedProgressCard`, `AesToast`, `BreathingAnimation`) | Maintained inline inside repo. | Zero dependencies. `AnimatedAppIcon` already integrates `@hugeicons/react-native 1.0.17` + `react-native-svg` + Reanimated + `useReducedMotion()`. | **One audit bug found:** `BreathingAnimation.tsx` runs infinite `withRepeat` without checking `useReducedMotion()`! All other inspected primitives honour reduced motion properly. | ✅ **REUSE (`Verified compatible`); patch reduced-motion bug in `BreathingAnimation` only if reused.** |
| **6. `lottie-react-native`** | Latest **`v7.x`** (e.g., `7.5.0+`) · **Apache-2.0** | Actively maintained; supports RN 0.76 on both Paper (`newArchEnabled=false`) and Fabric (`true`). | Adds native Airbnb/LottieFiles Android Java/Kotlin dependencies + Gradle build/ProGuard rules + JSON animation authoring burden. | Renders vector JSON offline, **but** requires manual reduced-motion fallback props (`autoPlay={!reducedMotion}` / static frame) and adds native build complexity purely for decorative visuals. Unnecessary when `AnimatedAppIcon` (`check-draw`) & `CircleProgress` already fulfill calm clinical micro-interactions. | ❌ **REJECT at P0/P1 (`Likely compatible but untested` — unnecessary native dependency).** |
| **7. `@rive-app/react-native`** | Latest **`v0.5.0+`** (supersedes legacy `rive-react-native`) · **MIT** (check repo LICENSE) | Active rewrite on Nitro Modules. | **INCOMPATIBLE WITH SANAD BASELINE:** `@rive-app/react-native` v0.5+ requires **RN `0.78+` (`0.79+` recommended) + `react-native-nitro-modules`**, and adds **~2.40 MB download / ~7.03 MB install (`arm64-v8a`) C++ native runtime (`librive-android.so`, `libc++_shared.so`)**. | Interactive state machines are opaque to TalkBack screen readers unless externally duplicated in React Native views; severe overkill for a non-game nursing learning app. | ❌ **REJECT (`Incompatible` with pinned RN `0.76.9` / `newArchEnabled=false` & overkill).** |

---

## 8. Accessibility and RTL Requirements

### 8.1 Shared Component vs Activity-Specific Responsibilities

| Accessibility / Multilingual Requirement | Verified SANAD Foundation vs Audit Gap | Shared Infrastructure Responsibility | Activity-Specific Responsibility |
|---|---|---|---|
| **1. Complete FR & AR Content + RTL Layout** | `src/localization/index.ts` handles `fr`/`en`/`ar` and `resolveLayoutDirection` without restart. **Gap found:** `android/app/src/main/AndroidManifest.xml` omits `android:supportsRtl="true"`. | `App.tsx` wraps `<View style={{ flex: 1, direction: layoutDirection }}>`; shared layout primitives (`AppText`, `AppIcon` directional chevrons, `getLayoutRowDirection`, `getLayoutTextAlign`, `src/localization/search.ts`). | **Ordering & Matching views:** must reverse horizontal prompt/target flex order cleanly (`getLayoutRowDirection`) and wrap mixed Latin clinical abbreviations (`AES`, `VIH`, `VHB`, `VHC`, `OPCT`, `J15`, `M1.5`, `M3`) in Unicode directional isolates (`\u2066...\u2069`) inside Arabic sentences so punctuation stays anchored properly. Verify `supportsRtl` if using any native Android alert/picker. |
| **2. Typography & Dynamic Font Scaling** | `AppText.tsx` auto-selects `IBMPlexSansArabic` / `ReadexPro` / `IBMPlexSans` (`fontAssetsAvailable: true`), leaving `allowFontScaling` default (`true`). **Gap found:** `AesButton.tsx` line 131 enforces fixed **`height: 48`**, and `LiquidGlassNavigation.tsx` line 185 sets `maxFontSizeMultiplier={1.5}`. | All Academy text **must use `AppText`** (never raw React Native `<Text>`). Replace fixed `height` on cards/buttons with `minHeight: 48` + `paddingVertical` so Arabic/French copy wraps vertically at **2.0× OS font scaling** without clipping. | Ordering step cards and matching pairs must size dynamically with `flexWrap: 'wrap'` and avoid single-line `numberOfLines={1}` truncation on clinical instructions. |
| **3. Screen Readers & Semantic Focus** | `Questionnaire.tsx` provides `accessibilityRole="radiogroup" \| "radio" \| "checkbox"` and `accessibilityState`. **Gap found:** inline feedback banners lack `accessibilityLiveRegion`. | `ExplanatoryFeedbackPanel` wraps appeared debrief text in `accessibilityLiveRegion="polite"` (or shifts accessibility focus cleanly on submission) and sets explicit semantic headers (`accessibilityRole="header"`). Decorative SVGs/icons strictly set `decorative` (`importantForAccessibility="no-hide-descendants"`). | **Ordering:** announce `"Étape placée en position N sur M"` via live alert and expose accessible Up/Down/Remove button labels. **Matching:** announce `"Élément sélectionné : ... Choisissez l'élément correspondant"`. **Branching Scenario:** announce node progress (`"Étape 2 sur 3"`). |
| **4. Touch Targets, Contrast & Non-Colour Feedback** | `aesColors.ts` enforces WCAG AA/AAA ratios and explicitly forbids `decorativeMuted` (`#9E9E9E`, 2.68:1) for text; `useAesThemePalette.ts` bridges light/dark tokens. `UrgentFirstAidScreen` & `Questionnaire` enforce `minHeight: 48`. | Theme tokens supply dark/light accessible banner pairs; every semantic state renders **Icon + Explicit Label + Border/Fill** (never colour alone). | Minimum **48×48dp** touch area on every quiz option, ordering Up/Down arrow (`hitSlop` if icon is 20dp), matching chip, and "À revoir" toggle. |
| **5. Reduced Motion, Sound & Visual Calm** | `useReducedMotion()` is wired into `AnimatedAppIcon`, `CircleProgress`, `ProgressIndicator`, `AnimatedProgressCard`, `AesToast`, `LiquidGlassNavigation`, `HelpGlossaryScreen` — **missing** in `BreathingAnimation.tsx`. Zero audio dependencies installed. | Shared Reanimated components disable springs/sliding when `useReducedMotion()` returns true. **Silent by default (no required audio/sound effects in P0)**. | Preserve SANAD's serene hospital-green palette (`#F8F9FA` / `#f8f5f0` & `#1B5E20` / `#2e7d32`); forbid confetti explosions, flashing error alerts, countdown clocks, or repetitive pulsing icons in Academy screens. |

### 8.2 Practical Accessibility Test Checklist (P0 Release Gate)

- **Automated (Jest + RNTL — CI):**
  1. Every interactive element in Academy components exposes `accessibilityRole` (`button`, `radio`, `checkbox`, `tab`, or `header`) and non-empty `accessibilityLabel`.
  2. `Questionnaire` / activity option heights and ordering/matching action targets declare `minHeight >= 48` / `minWidth >= 48`.
  3. Mocking `useReducedMotion()` → `true` renders static completed states without infinite animation loops.
  4. French & Arabic content validator checks 100% key parity and zero empty `illustrationAlt` on non-decorative figures.
- **Manual Device Verification (Android Physical Device / Play Services Emulator — Required before PFE Launch):**
  5. Navigate an entire module (`Home → Education Tab → Module B → Lesson → Ordering + Scenario → Feedback → Retry → Completion`) **eyes-free using Android TalkBack** (verify feedback live-region announcement and no focus traps in `AppNavigator` headers).
  6. Enable **Android Largest Font Size (2.0×) + Bold Text** in both French and Arabic: verify zero truncated choices, clipped buttons (`AesButton` style audit!), or overlapping arrows on compact 360dp-wide screens.
  7. Switch SANAD to **العربية (`ar`)** runtime locale and verify physical tab bar reversal, row reversal in matching/ordering, anchored bidirectional abbreviations (`VIH`, `OPCT`, `J15`), and dark mode contrast across all banners.

---

## 9. Testing Strategy

### 9.1 Layered Verification Matrix

| Test Layer | Specific Scope | Target Tooling & Execution Model | Automated (CI) vs Manual |
|---|---|---|---|
| **1. Unit Tests** | • `reduceActivitySession` state transitions (first-attempt immutability vs retry vs review flag)<br>• Module/lesson progress math & division-by-zero edge cases<br>• Pure finite-node scenario transition reducer<br>• Milestone idempotency check (retry/restart never duplicates awards)<br>• Content pack validator (`clinicalApprovalStatus === 'published'`, non-empty FR/AR copy, valid `nextNodeId`, no cycles, zero duplicate IDs)<br>• `normalizeSearchText` (FR + AR diacritics stripping) | **Jest `29.7.0`** + `tsc --noEmit` (`typescript 5.9.3`) | ✅ **100% Automated (CI)** |
| **2. Component & Integration Tests** | • Independent `education` tab launch without AES incident or login lock (`AesGuardianTabNavigator`)<br>• Module navigation → Lesson cards → Activity submission → Explanatory feedback reveal → Non-punitive retry → Lesson completion<br>• **Real SQLite persistence + Migration v13+ integrity** using `NativeSQLiteAdapter.ts` (`node:sqlite` with `PRAGMA foreign_keys = ON`) — explicitly verifying restart recovery, idempotent retries, shared-device `learner_key` deletion, and `contentVersion` upgrade preservation!<br>• **Dual-adapter test hygiene:** Do not rely solely on `__mocks__/@op-engineering/op-sqlite.js` for new SQL statements without testing on `NativeSQLiteAdapter.ts` (`UPSERT` limitation). | **RNTL `12.9.0`** + **`NativeSQLiteAdapter.ts`** (following `file-backed-workflow-persistence-wave9.test.ts` pattern) | ✅ **100% Automated (CI)** |
| **3. Accessibility Tests** | • Role, label, state, and `accessibilityLiveRegion` assertions in RNTL<br>• `useReducedMotion()` mock verification<br>• 48dp touch-target style checks<br>• Contrast audit on any new Academy surface tokens<br>• TalkBack traversal, 2.0× font scale wrapping, Arabic RTL physical layout | RNTL automated assertions (30–40% structural coverage) + **Manual Android TalkBack & Visual Matrix inspection** | ⚠️ **Hybrid (Structural Automated + Mandatory Manual Device Tests)** |
| **4. Clinical Quality & Research Safety Tests** | • **Clinical Publication Gate Test:** Assert that injected mock items with `status: 'draft' \| 'under_clinical_review' \| 'withdrawn'` are NEVER surfaced by `getPublishableModules`<br>• **No Gamified Urgency / Guessing Rewards Test:** Assert `UrgentFirstAidScreen` renders zero Academy score/XP/quiz hooks, no quiz activity records response time as score, and retries never overwrite `first_attempt_correct = 0`<br>• **Strict Data Segregation Test:** Assert Academy progress wipe (`deleteLearnerProgress`) leaves `nurse_incidents`, `care_plans`, and `research_study_attempts` 100% intact; assert PFE pre-test renders **zero** explanatory feedback and shares **zero** question IDs with Academy JSON packs. | **Jest + `NativeSQLiteAdapter.ts` + RNTL** | ✅ **100% Automated (CI)** |
| **5. Performance & Low-End Device Tests** | • Startup time impact (lazy-load JSON content packs when entering `education` tab rather than evaluating huge strings in `App.tsx`!)<br>• Scroll smoothness & memory footprint on long Arabic/French cards (`FlatList`/pagination vs rendering 100 SVGs at once)<br>• Reanimated 60fps progress transitions on Android `minSdk 24` low-RAM hardware | Manual Metro bundle size check + Android device profiling (Flipper / Android Studio Profiler / cold-start timing on mid/low-tier Android 8–12 phone) | 🔧 **Manual Device Verification (`Requires actual build/device test`)** |

---

## 10. Existing SANAD Repository Audit Findings

> Every finding below was directly inspected during this research session in `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`.

### 10.1 Verified Repository Metadata

- **Branch & Commit:** `migration/aes-guardian` @ `490a302` (*"feat(aes-guardian): complete theme migration, RTL/multilingual localization, and durable CAPA workflow"*). Dirty working tree (pre-existing unstaged/untracked changes across `src/`, `docs/`, `evidence/`, `android/.gradle/`) left strictly untouched.
- **Native Android Configuration (`android/gradle.properties`, `android/app/build.gradle`, `android/app/src/main/AndroidManifest.xml`):** Bare React Native CLI `0.76.9` (`minSdk 24`, `compileSdk 35`, `targetSdk 35`, `hermesEnabled=true`, **`newArchEnabled=false`**). No Expo SDK present. `AndroidManifest.xml` has `android:allowBackup="false"`, `android:usesCleartextTraffic="true"`, and **omits `android:supportsRtl="true"`**.

### 10.2 Component-by-Component Forensic Audit Table

| Audit Domain | Exact File Path & Symbol | Line / Excerpt Evidence | What It Currently Does | Status & Reuse Safety | Specific Integration Risk |
|---|---|---|---|---|---|
| **1. App Entry & Root RTL** | `App.tsx` (`MainApp`, `App`) | L26: `await initializeDatabase();`<br>L60: `<View style={{ flex: 1, direction: layoutDirection }}>` | Wraps `ThemeProvider` → `SanadUiKittenProvider` → `SafeAreaProvider` → `AesToastProvider`; initializes SQLite & locale at mount. | **Confirmed.** Reuse provider stack safely. | Missing `<GestureHandlerRootView>` at root (`package.json` declares `react-native-gesture-handler`, unused). Do **not** import heavy Academy JSON eagerly inside `App.tsx`. |
| **2. Navigation & Independent Education Tab** | `src/navigation/AesGuardianTabNavigator.tsx` (`NURSE_DESTINATIONS`), `src/navigation/routes.ts` (`RootStackParamList`), `src/navigation/AppNavigator.tsx`, `src/navigation/LiquidGlassNavigation.tsx` | `AesGuardianTabNavigator.tsx` L45: `{ key: 'education', labelKey: 'navigation.tab.education', icon: 'book', component: NurseEducationHomeScreen }`<br>L81–82: clinician role renders `<ClinicianModeHomeScreen />` instead of nurse tabs. | Exposes 5 nurse bottom tabs (`home`, `education`, `report`, `care`, `profile`) via floating RTL-aware `LiquidGlassNavigation`; `education` is completely free of AES declaration locks. | **Confirmed.** Reuse `education` tab entry safely; add nested Academy stack routes (`academyModule`, `academyLesson`, etc.) in `RootStackParamList` when implementing. | Note `canAccessClinicianCare` bypasses bottom tabs (verify whether clinicians should also have access to Academy!). Also `LiquidGlassNavigation.tsx` L185 limits labels to `maxFontSizeMultiplier={1.5}` and uses custom dark/light rgba strings. |
| **3. Existing Education Placeholder & Emergency Boundary** | `src/features/aes-guardian/screens/NurseJourneyScreens.tsx` (`NurseEducationHomeScreen`, `UrgentFirstAidScreen`), `clinicalProtocolConfig.ts` | `NurseEducationHomeScreen` L258–289: displays title, `nurse.education.reviewNotice`, and 1 card opening `helpGlossary`.<br>`UrgentFirstAidScreen` L394–578: fixed steps `wash`, `rinse`, `antiseptic` + 300s countdown timer. | Education tab is currently just a placeholder gateway to Glossary. `UrgentFirstAidScreen` sits safely isolated on stack route `urgentFirstAid`. | **Confirmed.** Expand `NurseEducationHomeScreen`; keep `UrgentFirstAidScreen` **strictly separated from gamification**. | **Clinical hazard in existing `UrgentFirstAidScreen`:** presents `antiseptic` unconditionally without percutaneous vs eye/mucosa branching (must stay flagged for separate clinical fix; never teach universal antiseptic in Academy!). |
| **4. Searchable Glossary & Search Helper** | `src/features/aes-guardian/screens/HelpGlossaryScreen.tsx` (`HelpGlossaryScreen`, `GLOSSARY_ITEMS`), `src/localization/search.ts` (`normalizeSearchText`) | `HelpGlossaryScreen.tsx` L112–116: inline `normalizeSearchText` strips `\u0300-\u036f` only; `if (nurseMode && item.categoryGroup !== 'exposure') return false;` (4 items `t1`–`t4`). | Offline searchable glossary with expandable cards & `useReducedMotion()`. | **Confirmed.** Pattern reusable, **but prefer `src/localization/search.ts`** which also strips Arabic diacritics `\u0610-\u06ed`. | Duplicate search normaliser (`HelpGlossaryScreen` ignores Arabic harakat); nurse filter restricts glossary to 4 terms—Academy needs its own expanded AES glossary scope (e.g., adding PEP/TPE concepts, J0/follow-up, standard precautions). |
| **5. Existing Quiz / Questionnaire Component** | `src/components/saved/Questionnaire.tsx` (`Questionnaire`, `QuestionnaireItem`, `QuestionnaireChoices`, `QuestionnaireChoice`, `QuestionnaireProgress`, `QuestionnaireActions`) | L17–22: `{ name, required?, multiple?, disabled? }`<br>L307–320: `Pressable` `minHeight: 48`, `accessibilityRole={active.multiple ? 'checkbox' : 'radio'}`. | Controlled/uncontrolled single-question stepped radio/checkbox runner with RTL alignment, a11y progressbar, and required-field alert validation. | **Confirmed.** Reuse core compound pattern & styling conventions safely. | Lacks immediate explanatory feedback reveal, disabled-after-submit answer lock + retry transition, ordering, matching, and scenario branching. Extend cleanly in `features/academy` rather than mutating shared form validation assumptions. |
| **6. UI Kitten / Eva & Dual Theme / Component Duplication** | `src/theme/SanadUiKittenProvider.tsx`, `ThemeContext.tsx`, `tokens/colors.ts`, `tokens/aesColors.ts`, `useAesThemePalette.ts`, `AppButton.tsx` vs `AesButton.tsx`, `AppCard.tsx` vs `AesCard.tsx` | `rg "@ui-kitten"` hits **only** `SanadUiKittenProvider.tsx` & test.<br>`useAesThemePalette.ts` L47–68 maps `useTheme()` (`colors.ts`) rather than `aesColors.ts`!<br>`AesButton.tsx` L131: fixed **`height: 48`**. | App wraps `@ui-kitten/eva` + maps font families (`body`, `sectionHeading`), yet production screens use StyleSheet wrappers via `useTheme()` and/or `useAesThemePalette()`. | **Confirmed.** Use **`AppText` + `AppButton` (`minHeight: 48`) + `useAesThemePalette()` / `useTheme()`** consistently in new Academy screens. | **Duplicate abstractions conflict:** `aesColors.ts` tokens (`#F8F9FA`, `#1B5E20`) diverge slightly from `colors.ts` (`#f8f5f0`, `#2e7d32`) returned by `useAesThemePalette()`; `AesButton` fixed `height: 48` can clip 2.0× scaled / wrapped Arabic labels. Do **not** build new screens on `@ui-kitten/components` widgets directly (unneeded indirection). |
| **7. Typography & Localization** | `src/components/AppText.tsx`, `src/theme/tokens/fontFamilies.ts`, `src/localization/index.ts` | `fontFamilies.ts` L4–20: `IBMPlexSans`, `IBMPlexSansArabic`, `ReadexPro` (`fontAssetsAvailable: true`).<br>`localization/index.ts`: 4,193 lines, FR/EN/AR, RTL helpers. | Automatic per-locale font switching, dynamic direction switching without native restart, `REQUIRES_VALIDATION` clinical translation notice. | **Confirmed.** Reuse `AppText` & localization helpers safely. | Putting 19 bilingual lessons + 23+ scenarios into flat `localization/index.ts` (already 4,193 lines!) would bloat UI chrome strings; store Academy curriculum inside structured `features/academy/content/` packs and keep only navigation/tab chrome keys in `localization/index.ts`. |
| **8. Animations & Icons** | `src/components/AppIcon.tsx` (`@hugeicons/react-native`), `AnimatedAppIcon.tsx`, `AnimatedProgressCard.tsx`, `CircleProgress.tsx`, `ProgressIndicator.tsx`, `AesToast.tsx`, `BreathingAnimation.tsx` | `AnimatedAppIcon.tsx` L343–347 checks `useReducedMotion()`.<br>`BreathingAnimation.tsx` L21–39 loops `withRepeat(..., -1, true)` **without `useReducedMotion()`**. | Reanimated `3.19.5` + `react-native-svg 15.12.1` + Hugeicons MIT free icons (`^4.4.0`). `AnimatedProgressCard`, `CircleProgress`, `ProgressIndicator` all have full a11y + RTL + reduced motion. | **Confirmed.** Reuse `AppIcon`, `AnimatedAppIcon`, `CircleProgress`, `ProgressIndicator`, `AnimatedProgressCard`, `AesToast` safely! | Patch `BreathingAnimation` if ever touched; do not exceed free Hugeicons licence (`@hugeicons/core-free-icons`). Notice `AppIconRegistry` already contains `'book'`, `'book-open'`, `'check-circle'`, `'shield-check'`, `'target'`, `'sparkles'`, `'alert-triangle'`, `'help-circle'`, `'arrow-up'`, `'arrow-down'`. |
| **9. SQLite Database, Persistence & Offline Mocks** | `src/core/database/DatabaseService.ts`, `AesGuardianDatabase.ts`, `NativeSQLiteAdapter.ts`, `__mocks__/@op-engineering/op-sqlite.js` | `DatabaseService.ts` L10: `@op-engineering/op-sqlite`; L58–61 WAL + FK ON.<br>`AesGuardianDatabase.ts`: **`CURRENT_SCHEMA_VERSION = 12`**, append-only `MIGRATIONS` array. | Mature transactional SQLite wrapper with idempotent migrations, unique constraints, and real SQLite Jest adapter (`node:sqlite`). | **Confirmed.** Extend via `MIGRATIONS` v13+ using `DatabaseService` singleton safely. | **Two pitfalls:** (1) `__mocks__/@op-engineering/op-sqlite.js` lacks `ON CONFLICT DO UPDATE` regex support; (2) `App.tsx` blocks `dbReady` on startup migration — keep v13+ DDL compact (no bulk JSON inserts during migration!) so cold startup stays instant. |
| **10. State Management, Auth & Reminders** | `zustand` `4.5.7` (`use-demo-role.ts`), `boundaries.ts`, `onboardingStorage.ts`, `care-follow-up-reminders.ts` | `use-demo-role.ts` L7–9: synthetic in-memory role context (`userId` scoped); **no real credentials**. `care-follow-up-reminders.ts`: pure date evaluation (`evaluateFollowUpReminders`). | Clean domain-enforced role boundaries (`canAccessNurseWorkspace`, `canAccessClinicianCare`). Local AsyncStorage persists onboarding/locale flags. | **Confirmed.** Model `academyStore` on Zustand pattern + keep review queue evaluation pure like `care-follow-up-reminders.ts`. | **Shared-device hazard:** `useDemoRoleStore` defaults to synthetic `exposed_professional` (`userId: 1`). On shared ward devices without auth, Academy progress needs an explicit `learner_key` session switcher/reset independent of `userId` incident records. |
| **11. Testing Stack** | `jest.config.js`, `jest.setup.js`, `src/features/aes-guardian/__tests__/`, `src/core/database/__tests__/` | `Jest 29.7.0`, `RNTL 12.9.0`, `NativeSQLiteAdapter` tests + component RTL/a11y/theme test suites. | Comprehensive unit, integration, RTL, and SQLite migration regression coverage already established. | **Confirmed.** Mirror existing test conventions (`NativeSQLiteAdapter` for DB, RNTL + ThemeProvider wrappers for UI). | Keep AsyncStorage and Hugeicons mocks compatible when adding new Academy Jest suites. |

### 10.3 Architectural Audit Five-Way Classification

1. **Existing Capabilities to Reuse Safely:**
   - Independent `'education'` bottom tab (`AesGuardianTabNavigator.tsx`) and `NurseEducationHomeScreen` entry point.
   - `AppText`, `AppButton` (`minHeight: 48`), `AppIcon` / `AnimatedAppIcon`, `CircleProgress`, `ProgressIndicator`, `AnimatedProgressCard`, `AesToast`, `AesOptionCard` (carefully respecting theme/text wrapping).
   - `Questionnaire.tsx` accessibility & layout idioms (`radiogroup`/`radio`/`checkbox`, `progressbar`, RTL).
   - `src/localization/index.ts` RTL helpers (`getLayoutRowDirection`, `getLayoutTextAlign`), bundled `IBMPlexSansArabic`/`ReadexPro`, and `src/localization/search.ts` (`normalizeSearchText` with Arabic diacritics!).
   - `DatabaseService.ts` + append-only `MIGRATIONS` (`AesGuardianDatabase.ts`) + `NativeSQLiteAdapter.ts` (`node:sqlite`) for real SQLite testing.
   - `zustand` (`4.5.7`) and `react-native-reanimated` (`3.19.5`) + `react-native-svg` (`15.12.1`).
2. **Duplicate or Conflicting Implementations:**
   - Dual token layer (`colors.ts` via `useTheme()` vs `aesColors.ts`) partially bridged by `useAesThemePalette.ts` (causing subtle primary/canvas colour divergence between screens).
   - Dual widget layer (`AppButton`/`AppCard` vs `AesButton`/`AesCard` where `AesButton` hardcodes fixed `height: 48`).
   - Duplicate search normalisation (`HelpGlossaryScreen.tsx` inline Latin-only normaliser vs `src/localization/search.ts` FR+AR normaliser).
   - Unused UI Kitten wrapper (`@ui-kitten/components` configured in `SanadUiKittenProvider.tsx` with zero screen consumers) and dormant dependencies (`@supabase/supabase-js`, `@tanstack/react-query`, `react-native-gesture-handler`).
3. **Missing Foundations:**
   - Dedicated `src/features/academy/` domain module, typed bilingual JSON/TS curriculum pack, compile-time/Jest clinical-approval & FR/AR validator, `ActivityRenderer` + explanatory feedback/ordering/matching/scenario renderers, SQLite Migration v13+ (`academy_*` & isolated `research_*` tables), shared-device learner reset UX, and `android:supportsRtl="true"` in `AndroidManifest.xml`.
4. **Potential Architectural Conflicts:**
   - `newArchEnabled=false` conflicts with adding modern Nitro/Fabric libraries (`react-native-mmkv` v4, `@rive-app/react-native`, Reanimated 4).
   - `__mocks__/@op-engineering/op-sqlite.js` regex engine breaks `ON CONFLICT ... DO UPDATE` SQL syntax.
   - Nurse-mode filter in `HelpGlossaryScreen.tsx` locks out all glossary categories except 4 `exposure` terms unless carefully extended for Academy terms.
   - `clinicianMode` in `AesGuardianTabNavigator.tsx` hides the bottom tab bar completely — decide explicitly whether physicians/OH clinicians switching roles should also view the Academy.
5. **Areas That Must Remain Untouched (Isolation Boundary):**
   - `UrgentFirstAidScreen` emergency flow logic (never attach Academy quizzes/XP/rewards; any future clinical skin-vs-eye branching belongs solely to a separately physician-approved clinical task!).
   - `nurse_incidents`, `care_plans`, `follow_up_milestones`, `care_follow_up_reminders`, `aes_declarations`, `administrative_reviews`, `oh_coordinations`, `prevention_actions`, `capa_creation_operations`, and `boundaries.ts` RBAC permission functions.

---

## 11. Technical MVP and Staged Roadmap

### Stage P0 — Minimum Educational Foundation (PFE-Ready Offline MVP)

- **Scope:**
  - Expand `NurseEducationHomeScreen` into the standalone **Academy Home** (5 independent module cards + module progress indicators + direct expanded Glossary link; zero declaration/research locks).
  - Add stack routes (`academyModule`, `academyLesson`, `academyGlossary`) preserving `NurseEducationHomeScreen` on the bottom tab.
  - Author & bundle static FR/AR content pack for Batch 2's 5 modules (~19 short micro-lessons) + `ClinicalApprovalMeta` strict publication gate (`status === 'published'`).
  - Build `ActivityRenderer` supporting `mcq`, `multi_select`, `true_false`, accessible tap-to-order `ordering`, tap-to-pair `matching`, and short 2–3 node `scenario_branch`, all backed by unified `ExplanatoryFeedbackPanel` + non-punitive retry.
  - Add SQLite Migration v13+ (`academy_lesson_progress`, `academy_activity_outcomes` with immutable `first_attempt_correct`, and strictly isolated `research_study_attempts` for PFE Pre/Post testing without feedback reveal).
  - Add shared-device "Effacer progression locale / Changer code apprenant" option + `android:supportsRtl="true"` audit.
- **Dependencies:** **Zero new npm packages.** Requires approved FR+AR clinical content + validated PFE MCQ instrument (external blockers).
- **Relative Complexity:** **Moderate** (~6–8 focused components/screens + 1 SQLite migration + JSON content + test suite).
- **Risks:** Delays in physician sign-off of Module B/D clinical guidance; incomplete Arabic RTL verification on physical devices; Jest mock SQL pitfalls.
- **Testing & Approval Requirements:** Full Jest/RNTL suite + `NativeSQLiteAdapter` persistence tests + TalkBack/2.0× font/RTL manual device audit; **requires named clinical reviewer sign-off (`APPROVED`) + supervisor IRB/PFE questionnaire approval** before PFE deployment.
- **Explicitly Deferred from P0:** Optional badges, weekly goals, adaptive algorithms, audio/TTS, push notifications, multi-site cloud sync.

### Stage P1 — Enhanced Learning & Retention Polishing

- **Scope:**
  - Activate `academy_review_queue` UI ("Notions à revoir — 3 questions rapides", strictly opt-in, passive in-app check, zero push alerts).
  - Add optional neutral participation milestones (`academy_milestones`) + "Continuer où vous en êtes" card on Academy Home.
  - Integrate CC BY 4.0 Servier Medical Art static PNG/WebP or lightweight clean SVGs (`<= 30` vector paths/illustration) with explicit attribution screen & full `accessibilityLabel`.
  - Quick-reference summary cards inside Academy (not modifying urgent care).
  - Refactor `AesButton` fixed `height: 48` → `minHeight: 48` (with project-owner sign-off) and resolve `BreathingAnimation` reduced-motion guard.
- **Dependencies:** P0 validated and stable; optional open-media attribution audit (`Servier Medical Art` CC BY 4.0).
- **Relative Complexity:** **Low–Moderate**.
- **Risks:** Bloat of APK size if raster illustrations aren't compressed (`WebP`/optimised PNG).
- **Testing & Approval Requirements:** Memory/scroll profiling on low-end Android; CC BY 4.0 legal attribution review; clinical verification of any visual diagrams.
- **Explicitly Deferred from P1:** Adaptive spacing algorithms (FSRS/SM-2 engine), deeper multi-ending simulations, voice/TTS narration.

### Stage P2 — Optional Post-PFE Future Work (Non-Blocking)

- **Scope (only if future resources & research justify):**
  - Lightweight offline spaced-repetition scheduler (e.g., pure TypeScript SM-2/FSRS interval calculator stored in `academy_review_queue` — zero extra packages needed!) supporting optional 6-week delayed retention research.
  - Multi-establishment protocol variant config (allowing institutional onboarding to pick approved local CHU antiseptics/referrals from a pre-validated schema table).
  - Optional OS TTS Accessibility helper (off/muted by default) if clinical user testing identifies reading literacy demand.
- **Do Not Make P2 a PFE Prerequisite:** None of P2 is required to answer SANAD's primary PFE knowledge-improvement question cleanly.

---

## 12. Dependency and Source Verification Register

### 12.1 Dependency Compatibility & Decision Register

| Package | Version Verified (`node_modules` / Latest) | Latest Status & Licence | RN `0.76.9` & `newArchEnabled=false` Compat | Native Android Build Impact | Decision & Compatibility Tag |
|---|---|---|---|---|---|
| **`react-native`** | `0.76.9` installed | MIT | Baseline target (`hermesEnabled=true`, `minSdk 24`, `targetSdk 35`) | Existing baseline | **Core Baseline (`Verified compatible`)** |
| **`typescript`** | `5.9.3` installed (`^5.7.0` in pkg) | Apache-2.0 | `strict: true`, `resolveJsonModule: true` | None (compile-time) | **Core Baseline (`Verified compatible`)** |
| **`@op-engineering/op-sqlite`** | `11.4.9` installed | MIT · Actively maintained | Supports RN `0.76.9` + already built & migrating v1–v12 in SANAD | Already linked (`JSI` C++ SQLite) | **INCLUDE / REUSE (`Verified compatible`)** |
| **`@react-native-async-storage/async-storage`** | `1.24.0` installed (`^1.21.0` in pkg) | MIT · Actively maintained | Supports RN `0.76.9` (Paper & Fabric) | Already linked & mocked; Android 6 MB cap, unencrypted | **REUSE ONLY for tiny locale/profile keys (`Verified compatible`)** |
| **`react-native-reanimated`** | `3.19.5` installed (`^3.16.1` in pkg) | MIT · v3.19.x stable Legacy-compatible branch *(v4 drops Legacy Arch)* | **3.19.5 supports `newArchEnabled=false`** (`babel.config.js` already wired) | Already linked; do **NOT** bump to `4.x` under `newArchEnabled=false` | **INCLUDE / REUSE (`Verified compatible`)** |
| **`react-native-svg`** | `15.12.1` installed | MIT · Actively maintained | Supports RN `0.76` Paper & Fabric | Already linked; keep SVG path count modest on Android | **INCLUDE / REUSE (`Verified compatible`)** |
| **`@hugeicons/react-native` & `@hugeicons/core-free-icons`** | `^1.0.17` / `^4.4.0` declared | MIT (Free tier) | Uses `react-native-svg` peer dep | Already linked & mocked in `jest.setup.js` | **INCLUDE / REUSE free icons (`Verified compatible`)** |
| **`zustand`** | `4.5.7` installed (`^4.5.5` in pkg) | MIT · v4 stable (v5 exists) | Pure JS store; zero native deps | None | **INCLUDE / REUSE (`Verified compatible`)** |
| **`@ui-kitten/components` & `@ui-kitten/eva`** | `6.2.1` installed | MIT · v6 supports RN modern versions | Wrapped at `App.tsx` via `SanadUiKittenProvider`; **0 direct screen widget uses** | Already linked | **KEEP root wrapper untouched; do NOT add new UI Kitten deps (`Verified compatible`)** |
| **`react-native-mmkv`** | Not installed (latest `v4.3.2+` Nitro) | MIT · Maintained by Margelo | **v4 requires Nitro (`react-native-nitro-modules`) & modern RN/New Arch; incompatible/untested on `newArchEnabled=false`** | Would add new C++ Nitro native build & Gradle risk | ❌ **REJECT (`Incompatible` / `Requires repository verification` & unnecessary)** |
| **`lottie-react-native`** | Not installed (latest `v7.x`, e.g., `7.5.0+`) | Apache-2.0 · Active | v7 supports Paper & Fabric on RN 0.76 | Adds Android native Lottie rendering + Gradle build overhead | ❌ **REJECT at P0/P1 (`Likely compatible but untested` — redundant with Reanimated + SVG ticks)** |
| **`@rive-app/react-native`** | Not installed (latest `v0.5.0+`) | MIT (verify LICENSE file) · Active | **Incompatible with RN `0.76.9`:** docs require RN `0.78+` (`0.79+`) + `react-native-nitro-modules` | Adds ~2.4 MB/ABI C++ `librive-android.so` + Compose + `libc++_shared.so` | ❌ **REJECT (`Incompatible` & massive bloat)** |
| **`@tanstack/react-query` & `@supabase/supabase-js` & `react-native-gesture-handler`** | Installed (`5.66.0`, `2.49.1`, `2.20.2`) | MIT | Unused in `src/`/`App.tsx` (`GestureHandlerRootView` absent) | Already in `package.json` | **LEAVE UNUSED by Academy; avoid drag gestures (`Requires repository verification` if ever enabled)** |

### 12.2 Official Documentation & Technical Sources Verified

1. **React Native Official Documentation — Architecture Overview & LayoutAnimation (`v0.76`):** New Architecture default in 0.76 vs explicit `newArchEnabled=false` compatibility and `setLayoutAnimationEnabledExperimental` behaviour — [https://reactnative.dev/docs/layoutanimation](https://reactnative.dev/docs/layoutanimation) and [https://reactnative.dev/docs/accessibility](https://reactnative.dev/docs/accessibility).
2. **Software Mansion — React Native Reanimated (`3.19.x` vs `4.0` Release Notes):** Reanimated 4 dropping Paper/Legacy Architecture (`react-native-worklets`) while `3.19.x` provides Legacy + transitional support under MIT licence — [https://docs.swmansion.com/react-native-reanimated/](https://docs.swmansion.com/react-native-reanimated/) & NPM registry (`react-native-reanimated`).
3. **OP-Engineering `op-sqlite` Repository & Docs:** JSI SQLite engine (`@op-engineering/op-sqlite`), MIT licence, RN 0.76 compatibility — [https://github.com/OP-Engineering/op-sqlite](https://github.com/OP-Engineering/op-sqlite).
4. **React Native MMKV (`mrousavy/react-native-mmkv`):** v4 Nitro Modules migration (`react-native-nitro-modules`, RN ≥ 0.75, MIT licence) — [https://github.com/mrousavy/react-native-mmkv](https://github.com/mrousavy/react-native-mmkv).
5. **Lottie React Native (`lottie-react-native`):** v7.x Paper/Fabric support, Apache-2.0 licence — [https://github.com/lottie-react-native/lottie-react-native](https://github.com/lottie-react-native/lottie-react-native).
6. **Rive React Native (`@rive-app/react-native`):** v0.5+ Nitro requirement (RN 0.78+), Android ABI footprint (~2.40 MB `arm64-v8a` download / ~7.03 MB install), MIT licence — [https://rive.app/docs/runtimes/react-native/react-native](https://rive.app/docs/runtimes/react-native/react-native).
7. **React Native AsyncStorage & React Native SVG Docs:** AsyncStorage MIT licence, Android 6 MB default cap (`AsyncStorage_db_size_in_MB`), unencrypted store warning; `react-native-svg` v15 MIT licence and Android native view hierarchy performance caveats on complex SVGs.
8. **Akveo UI Kitten v6 (`@ui-kitten/components`):** Maintenance updates and v6 compatibility — [https://www.npmjs.com/package/@ui-kitten/components](https://www.npmjs.com/package/@ui-kitten/components).
9. **Hugeicons React Native (`@hugeicons/react-native`, `@hugeicons/core-free-icons`):** MIT free icon package vs commercial Pro tier — [https://www.npmjs.com/package/@hugeicons/react-native](https://www.npmjs.com/package/@hugeicons/react-native).
10. **W3C Web Content Accessibility Guidelines (WCAG) 2.1 Level AA & Unicode Bidirectional Algorithm:** Touch target, contrast ≥ 4.5:1, non-colour semantics, `accessibilityLiveRegion`, bidirectional isolate characters — [https://www.w3.org/TR/WCAG21/](https://www.w3.org/TR/WCAG21/).
11. **Peer-Reviewed Architecture Anchor:** Sim JJM et al. (2022), *Virtual Simulation to Enhance Clinical Reasoning in Nursing*, *Clinical Simulation in Nursing*, DOI: `10.1016/j.ecns.2022.05.006`, PMID `35754937`, PMCID `PMC9212904` (supporting non-immersive multi-scenario feedback loops in nursing).

---

## 13. Risks and Unresolved Decisions

### 13.1 Technical & Architectural Risks

1. **Android `supportsRtl="true"` & Native Picker/Dialog Risk:** `AndroidManifest.xml` currently omits `android:supportsRtl="true"`. While React Native Yoga respects `direction: layoutDirection`, native Android system overlays or date/alert pickers could display LTR on Arabic devices until verified manually on an Arabic-locale Android build (`Requires compatibility testing`).
2. **Legacy Mock Divergence (`op-sqlite.js` vs `NativeSQLiteAdapter.ts`):** Writing modern SQL (`UPSERT`, subqueries, `CASE WHEN`) in future Academy persistence could pass `NativeSQLiteAdapter` (`node:sqlite`) yet fail inside Jest UI tests backed by `__mocks__/@op-engineering/op-sqlite.js`, or vice versa (`Technical best practice` — mitigate by standard `INSERT OR IGNORE` + `UPDATE` inside `transaction()`).
3. **Clinician Role Navigation Gap:** Currently `canAccessClinicianCare(activeContext)` hides `AesGuardianTabNavigator` and renders `<ClinicianModeHomeScreen />`, cutting off `NurseEducationHomeScreen`. Project owner must confirm whether occupational-health clinicians should also see the Education/Academy button from clinician mode (`Requires repository verification` / product decision).
4. **Fixed Button Height & Font-Scaling Regression (`AesButton.tsx` L131):** Any Academy activity reusing `AesButton` rather than `AppButton` risks text clipping when users enlarge Android system fonts to 1.5×–2.0× on longer French/Arabic labels (`Requires compatibility testing`).
5. **Pre-existing `UrgentFirstAidScreen` Antiseptic Branching Debt:** Although outside Academy scope, leaving `UrgentFirstAidScreen` with unconditional `[wash, rinse, antiseptic]` steps while teaching skin-vs-eye distinction inside Academy Module B would create a dangerous internal contradiction unless clinically aligned before deployment (`Requires clinical approval`).
6. **Reanimated `v4` / New Architecture Lock-In:** Upgrading `react-native-reanimated` beyond `3.19.x` while `newArchEnabled=false` will break Android compilation (`Requires compatibility testing`).

### 13.2 Unresolved Cross-Batch Decisions

- **Q1 (Hardware Profile):** Will Tunisian nurse participants use personal Android phones (BYOD, diverse Android 7–15 screens) or shared department tablets (requiring mandatory shared-device learner reset UX and no cached session leakage)? (`Requires privacy or institutional approval`)
- **Q2 (PFE Study Integration Mechanism):** Will the pre/post test sit inside a protected `"Étude PFE"` stack route triggered by an institutional study code inside Profile/Onboarding, or be administered externally (REDCap/paper) while SANAD runs purely as the educational intervention? (`Requires academic approval`)
- **Q3 (Clinical Reviewer & Protocol Values):** Formal approval of Module B antiseptic agent/contact duration, eye-irrigation fluid/duration, night-shift CHU referral workflow, and J15/M1.5/M3 framing (`Requires clinical approval`).
- **Q4 (INPDP Compliance):** Institutional confirmation under Tunisian Organic Law 2004-63 on whether pseudonymous local `academy_*` and `research_study_attempts` SQLite data require INPDP declaration or IRB exemption (`Requires privacy or institutional approval`).

---

## 14. Final Decision Register

| # | Decision Topic | Batch 4 Recommendation | Classification Label |
|---|---|---|---|
| **D1** | **Implementation Architecture** | Adopt **Approach B (Data-Driven Educational Engine)** via bundled JSON/TS content + thin closed-set React Native renderers; reject Approach A duplication & Approach C game engines. | `Proposed architecture` · `Technical best practice` · `Evidence-supported` |
| **D2** | **Content & Storage Hybrid** | Bundle immutable clinical FR/AR curriculum (`resolveJsonModule: true`) + store mutable learner progress and isolated PFE attempts in **SQLite Migration v13+** via `DatabaseService` (`@op-engineering/op-sqlite`). | `Proposed architecture` · `Technical best practice` |
| **D3** | **Activity & Scenario Engine** | Use a closed discriminated-union `ActivityRenderer` dispatching to dedicated accessible components (`mcq`, `multi_select`, `true_false`, tap-to-order `ordering`, tap-to-pair `matching`, finite-node `scenario_branch`) + shared `ExplanatoryFeedbackPanel` + pure session reducer. Zero drag-and-drop; zero generic clinical scripting. | `Proposed architecture` · `Evidence-supported` · `Technical best practice` |
| **D4** | **Persistence Stack Rejection** | Reject `react-native-mmkv` (`v4` Nitro incompatible with `newArchEnabled=false`) and Expo APIs (not an Expo app). Limit AsyncStorage strictly to tiny locale/flag keys. | `Technical best practice` · `Requires compatibility testing` |
| **D5** | **SQLite Mock & Migration Safety** | Avoid `ON CONFLICT DO UPDATE` in SQL queries unless mock updated; test all v13+ migrations and idempotent transactions via `NativeSQLiteAdapter.ts` (`node:sqlite`). | `Technical best practice` · `Requires repository verification` |
| **D6** | **Progression Construct Segregation** | Store `first_attempt_correct` (write-once), `retry_resolved`, `scenario_completed`, and `academy_lesson_progress` in distinct columns/tables; exclude numeric XP, levels, streaks, speed scoring, leaderboards, and locked lessons. | `Evidence-supported` · `Proposed architecture` |
| **D7** | **Animation & Dependencies** | Keep existing **`react-native-reanimated 3.19.5` + `react-native-svg 15.12.1` + `AnimatedAppIcon` / `CircleProgress` / `ProgressIndicator`** (`useReducedMotion()` required). Reject Rive (`RN 0.78+` incompatible) and Lottie (redundant native build weight). Do not upgrade Reanimated to `v4`. | `Technical best practice` · `Requires compatibility testing` |
| **D8** | **Accessibility, Font Scaling & RTL** | Enforce `AppText` + `AppButton` (`minHeight: 48`, not fixed `height: 48` `AesButton`), `accessibilityLiveRegion="polite"` on feedback, `src/localization/search.ts` FR+AR diacritic normaliser, silent soundless defaults, and verify `android:supportsRtl="true"` on a physical Arabic Android device. | `Technical best practice` · `Requires compatibility testing` |
| **D9** | **UI Token & Primitive Consistency** | Build Academy exclusively with StyleSheet + SANAD theme hooks (`useTheme()` / `useAesThemePalette()`); leave `SanadUiKittenProvider` untouched; avoid pulling `@ui-kitten/components` widgets into Academy. | `Proposed architecture` · `Technical best practice` |
| **D10** | **Clinical Publication Gate & Emergency Separation** | Enforce compile/runtime filter (`approval.status === 'published'` + non-null clinical/Arabic reviewers) and keep `UrgentFirstAidScreen` decoupled from all Academy progression/gamification mechanics; track skin-vs-eye branching clinical gap separately. | `Requires clinical approval` · `Technical best practice` |
| **D11** | **Research Data Segregation & Baseline Integrity** | Isolate PFE `research_study_attempts` from `academy_*` and `nurse_incidents`; disable feedback in Pre-Test mode; use non-identical assessment items; log `academy_exposure_at_baseline`. | `Requires academic approval` · `Requires privacy or institutional approval` |
| **D12** | **Shared-Device Privacy Controls** | Add explicit shared-device local Academy reset / learner-key switcher and clear-on-exit PFE study sessions without touching clinical AES records. | `Requires privacy or institutional approval` · `Proposed architecture` |
| **D13** | **MVP Phasing (P0 / P1 / P2)** | Ship open 5-module offline engine + FR/AR + feedback + isolated study runner in **P0** (zero new packages); defer review queue/Servier illustrations/neutral milestones to **P1** and algorithmic spacing/multi-CHU protocols to **P2**. | `Proposed architecture` · `Requires academic approval` · `Requires clinical approval` |

---

*End of SANAD Research Programme II — Batch 4*  
*Status: Complete — STOPPED awaiting project-owner approval before Batch 5.*
