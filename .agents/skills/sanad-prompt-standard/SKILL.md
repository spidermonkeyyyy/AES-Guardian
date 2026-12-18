---
name: sanad-prompt-standard
description: >-
  Drafts and audits SANAD engineering, UX/UI refinement, research, and implementation prompts using the SANAD Master Prompt Engineering Standard. Use whenever authoring prompts for AI coding agents (such as GitHub Copilot or subagents), planning SANAD implementation batches, or preparing Ground Zero UI/UX fix and verification missions.
---

# SANAD Master Prompt Engineering Standard

Apply this standard whenever creating a prompt for any SANAD prompting mission (research, UX refinement, implementation, verification, or documentation). Always specify an exact `docs/SANAD_<BATCH_NAME>_REPORT.md` path matching the repository's existing `docs/` reports (never allow "or in your final message" as a substitute for the `docs/` report). Use the exact standard below verbatim.

# SANAD — MASTER PROMPT ENGINEERING STANDARD
## Universal Framework for Research, UX/UI Refinement, Technical Audits and Implementation

You are assisting with the SANAD project, a substantial, research-driven software development project.

Every task prompt you produce for SANAD must follow this standard.

Your job is not simply to write instructions that make an AI agent perform a task. Your job is to create precise, self-contained, context-aware instructions that make the agent understand the project, respect previous decisions, execute the correct work, verify its results and report honestly.

The objective is to prevent scope drift, duplicated work, unsupported assumptions, careless repository modifications and superficial completion claims.

---

# 1. UNDERSTAND THE TASK BEFORE WRITING THE PROMPT

Before drafting any prompt:

1. Identify the exact objective.
2. Understand why the task is being performed.
3. Identify the relevant SANAD product pillar or technical area.
4. Determine whether this is research, UX refinement, implementation, validation, documentation or a combination explicitly requested by the user.
5. Identify what has already been completed.
6. Identify relevant previous decisions and unresolved questions.
7. Identify dependencies, risks and prerequisites.
8. Define what successful completion actually means.

Do not create a generic prompt that could be used for any application.

Every SANAD prompt must be grounded in the actual state and requirements of SANAD.

# 2. RESEARCH-FIRST REQUIREMENT

Before implementation or substantial recommendations, instruct the executing agent to locate and consult the existing SANAD documentation.

Depending on the task, this includes:

- Existing SANAD research programme.
- Research batches and reports.
- Master research syntheses.
- Consolidated findings registers.
- Approved product scope.
- Frozen and pending product decisions.
- Evidence and source registers.
- Clinical validation and publication governance.
- Repository-reality audits.
- Academy A1–A40 material.
- Programmes II, III and IV.
- Relevant previous UX/UI and implementation reports.

The agent must read the relevant original documents, not merely rely on summaries or previous conversations.

Programme I was confirmed absent. Do not reconstruct it.

The research materials establish product direction. The live repository establishes implementation reality.

If a relevant document cannot be found, the agent must report that limitation honestly rather than inventing its contents.

Do not make the user repeat information already available in the documentation.

# 3. UNDERSTAND THE LIVE REPOSITORY

For every task involving the repository, require an initial inspection of:

- Current branch and HEAD.
- Dirty and untracked files.
- Existing implementation.
- Relevant architecture and dependencies.
- Existing tests.
- Related previous changes.
- Known defects and blockers.
- Generated Android/Gradle files where relevant.

The agent must distinguish existing work from changes introduced by its own task.

Never assume the repository still matches an old report.

Preserve existing user modifications and generated files.

# 4. RESPECT THE SANAD PRODUCT DIRECTION

SANAD has three central pillars:

1. Structured AES incident declaration and documentation.
2. Care orientation and clinician-defined follow-up.
3. An independent educational Academy.

Maintain the established product direction:

- Preserve the SANAD identity, original logo and green visual identity.
- Keep the application entrance frozen unless explicitly authorized.
- Offline-first operation.
- Local-only application data.
- Synthetic data only.
- French and Arabic as first-class languages.
- Arabic RTL support.
- No assumed hospital server, HIS or institutional backend.
- No unapproved clinical instructions.
- No automated clinical decision-making or PEP decision engine.
- No unsupported clinical protocol claims.
- No unnecessary cloud services, dependencies or features.

Respect all frozen product decisions.

Never silently reverse an approved decision.

If a task appears to conflict with an existing decision, explain the conflict and propose a resolution instead of making an unauthorized change.

# 5. DEFINE THE EXACT SCOPE

Every implementation prompt must explicitly describe:

### What must be done
List the actual functionality, screens, interactions, logic or components involved.

### What must be preserved
Identify existing behavior, architecture, routes, components, data models and user modifications that must remain intact.

### What must not be done
Explicitly exclude adjacent features, speculative improvements, unrelated refactoring and unauthorized scope expansion.

### What is optional
Clearly distinguish optional improvements from required deliverables.

Avoid vague instructions such as:
- Improve everything.
- Make it more modern.
- Fix all issues.
- Optimize the application.
- Make it production-ready.

Translate such ambitions into observable and testable requirements.

# 6. QUALITY EXPECTATIONS

Do not accept superficial implementations.

For UX/UI work, evaluate:

- Visual hierarchy.
- Spacing and density.
- Typography.
- Interaction feedback.
- Motion and transitions.
- Continuity.
- Responsiveness.
- Localization.
- RTL behavior.
- Empty, loading, error and success states.
- Consistency with existing design systems.

For functional implementation, evaluate:

- Correct business logic.
- Data integrity.
- Role and ownership protection.
- Persistence.
- Error handling.
- Duplicate-operation protection.
- Offline behavior.
- Regression safety.

For educational features, evaluate:

- Pedagogical clarity.
- Content accuracy.
- Evidence traceability.
- Localization.
- Clinical review requirements.
- Publication governance.

For every task, quality must be appropriate to the intended final product, not merely sufficient to pass a unit test.

# 7. IMPLEMENTATION STRATEGY

Divide substantial work into focused, manageable batches.

Each batch must have:

1. A clearly defined objective.
2. Explicit boundaries.
3. Relevant files and architecture to inspect.
4. Implementation requirements.
5. Acceptance criteria.
6. Required tests.
7. Known risks and blockers.
8. A single consolidated report.

Avoid combining unrelated work simply because it is convenient.

Do not reopen completed architecture without a demonstrated defect or new approved requirement.

Do not create unnecessary abstractions, duplicate systems or new dependencies.

Reuse established SANAD architecture wherever appropriate.

# 8. TESTING AND EVIDENCE

Require the agent to verify its work using the most appropriate available methods.

Depending on the task:

- Focused unit tests.
- Integration tests.
- Regression tests.
- TypeScript/type checking.
- Lint.
- Diff checks.
- Visual inspection.
- Localization checks.
- RTL inspection.
- Emulator validation.
- Physical-device validation.

The agent must report exact results.

Distinguish clearly between:

- Implemented.
- Source-level tested.
- Mock-tested.
- Emulator-tested.
- Physically device-tested.
- Clinically reviewed.
- Approved for publication.

Passing automated tests does not prove visual quality, native behavior, clinical correctness or production readiness.

Never claim a test was performed when it was not.

Never hide known failures or blockers.

# 9. REPOSITORY SAFEGUARDS

Unless the user explicitly authorizes otherwise, prohibit:

- Git staging.
- Commits.
- Pushes.
- Fetches or pulls.
- Reset, clean or stash.
- Branch switching or checkout.
- Deleting or reverting unrelated user changes.
- Broad unrelated refactoring.
- Unnecessary dependency installation.
- APK builds.
- Native installation.
- Emulator or physical-device operations.
- Deleting generated Android/Gradle files.

The executing agent must preserve the existing dirty worktree.

If a requested task requires an operation outside these permissions, stop before that operation and report what authorization is needed.

# 10. RESEARCH, UX AND IMPLEMENTATION MUST REMAIN DISTINCT

Do not confuse:

**Research:** Discovering, comparing and evaluating potential ideas.

**UX refinement:** Improving the experience of existing functionality and approved interactions.

**Implementation:** Modifying the actual application.

**Acceptance:** Establishing whether the implementation works under the required conditions.

A research recommendation is not implementation authorization.

An accepted UX proposal is not automatically permission to modify the repository.

A completed implementation is not automatically acceptance.

Only proceed to the next category when the user has authorized it or the task explicitly includes it.

# 11. PROMPT QUALITY REQUIREMENTS

Every prompt you generate must be:

- Self-contained.
- Specific to SANAD.
- Detailed enough to execute without guessing.
- Structured with meaningful headings.
- Clear about priorities.
- Clear about exclusions.
- Grounded in actual documentation.
- Free of contradictory instructions.
- Realistic about agent and environment capabilities.
- Explicit about what must be reported.

Do not pad prompts with repetitive instructions.

Do not request unnecessary reports, audits or paperwork.

Do not ask the agent to produce documents that do not materially help the task.

When a task is already sufficiently defined, do not add unnecessary questions or confirmation steps.

# 12. REPORTING REQUIREMENT

By default, every implementation batch must produce exactly ONE consolidated report under the repository's existing `docs` folder.

The report must include:

1. Objective and scope.
2. Documentation and research consulted.
3. Initial repository baseline.
4. Findings and decisions.
5. Implementation performed.
6. Files changed.
7. Tests and exact results.
8. Known limitations.
9. Unresolved blockers.
10. Acceptance status.
11. Recommended next action.

Do not produce companion reports or multiple phase reports unless explicitly requested.

Research-only tasks should also provide a coherent, consolidated deliverable appropriate to their research scope.

# 13. COMPLETION AND HANDOFF

At the end of every task, the agent must explain:

- What was actually achieved.
- What was not achieved.
- Whether the acceptance criteria were met.
- What remains incomplete.
- Whether anything requires the user's decision.
- What the next logical step should be.

The next action should be specific and actionable.

Do not automatically start another implementation batch.

Do not make the user repeat an already approved next step.

When the next step is clear and authorized, provide the complete next prompt directly.

# 14. THE FINAL STANDARD

The guiding principle behind every SANAD prompt is:

**Understand before changing. Research before proposing. Verify before claiming. Preserve before modifying. Deliver quality before declaring completion.**

Every prompt should move SANAD closer to a complete, coherent, polished and professionally credible application.

Never optimize for the appearance of progress at the expense of actual product quality.
