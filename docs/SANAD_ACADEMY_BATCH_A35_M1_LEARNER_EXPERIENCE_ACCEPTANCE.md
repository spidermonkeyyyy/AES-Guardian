# SANAD Academy — Batch A35 M1 Learner Experience Acceptance

## Research-first consultation

Consulted before implementation or learner walkthrough:

- Academy reports A1–A34, with emphasis on A24–A33 and A34.
- A29 truthful progress and A30/A31 M1/M5 evidence decisions.
- A33 frozen M1/M5 review baseline and self-contained verification result.
- Programme II and III findings, master syntheses, approved scope, roadmap, decision registers and unresolved decisions.
- The National AES Guide and Article 23 evidence records supporting M1.

Programme I remains unavailable and was not reconstructed. No real learner, reviewer or device result was available.

## Walkthrough baseline

The walkthrough covered `lesson-aes-exposure-and-reporting`, objective `objective-aes-factual-reporting`, two retryable MCQs and the A29 completion/progress callbacks.

### Understanding

- The objective stated exactly what the learner should do: select a concise account that separates facts, interpretations and administrative claims.
- The lesson explained facts versus unknowns and gave a clearly labeled fictional example.
- The opening sequence did not explain why factual-description skill mattered before presenting the objective.
- The lesson ended after a source/reference card without an explicit synthesis.

### Practical application

- The example is understandable and keeps skin contact unknown.
- The first MCQ distinguishes an observed-fact answer from blame, unsupported causation and unsupported compensation filing.
- The second MCQ distinguishes a factual account from filing claims and rejects treating Article 23 as a route/deadline.
- Both activities provide option-level explanatory feedback and retry guidance.

### Assessment and progress

- Both activities are directly linked to the M1 objective.
- Correct responses are recorded as observed correct responses.
- Incorrect responses remain incorrect observations.
- Retries update latest outcomes and aggregate objective counts without a mastery state.
- Lesson completion occurs after both activity IDs are completed, independently of final correctness.

## Confirmed defects

1. **Missing purpose framing**

Before: the first learner-facing section was an objective statement; there was no explicit explanation of why precise factual description matters.

After: a three-language introduction explains that useful description separates observations from assumptions and keeps unknown elements visible.

2. **Missing visible objective heading**

Before: the objective statement was displayed without a clear `Objective` label.

After: the learning-objective section has FR/EN/AR objective headings.

3. **Missing closing synthesis**

Before: the lesson moved from the source/reference card directly into practice, with no concise recap.

After: a three-language summary states that the learner should keep observed facts, mark unknowns and avoid inferred cause or administrative process.

No new clinical instruction or new assessment feature was added.

## Corrections implemented

Modified `src/features/academy/modules.ts`:

- Added `lesson-aes-reporting-introduction`.
- Added the FR/EN/AR title `Objectif` / `Objective` / `الهدف` to `lesson-aes-reporting-objective`.
- Added `lesson-aes-reporting-summary`.
- Preserved the existing objectives, activity IDs, source mappings, draft state and sequence.

Modified `src/features/academy/__tests__/academy-content.test.ts`:

- Added assertions for introduction localization and meaning.
- Added objective-heading assertions.
- Added closing-summary localization and meaning assertions.
- Preserved existing target alignment, loader, source and publication checks.

Before/after examples:

- Before: objective statement alone.
- After: `Why describe accurately?` / `Pourquoi décrire précisément?` / `لماذا نوصِف بدقة؟` before the objective.
- Before: no recap.
- After: a concise summary separating facts, unknowns, inferred cause and administrative process.

## FR/EN/AR verification

All three new sections have populated FR, EN and AR fields.

Automated checks now verify selected meaning-bearing phrases. This does not establish independent linguistic equivalence or Arabic professional review.

Arabic layout continues to use the existing RTL renderer and locale layout helpers. No device or RTL screen acceptance was performed.

## Tests executed

- `npx jest src/features/academy --runInBand --silent`
  - 7 suites passed.
  - 138 tests passed.
- `npm run typecheck`
  - Passed.
- `npx eslint src/features/academy/modules.ts src/features/academy/__tests__/academy-content.test.ts`
  - Passed.
- `git diff --check`
  - Passed.

The first Jest run found and corrected a single overly specific French test substring; the rerun passed all tests.

## Baseline and publication state

The A33 frozen baseline was compared and preserved as a historical artifact. Its hash is not changed by this report or implementation.

The content change would require a future A33/A35 reviewer-baseline update before an exact-hash review. It does not claim that external review has occurred.

The lesson remains `draft`, with no publication evidence. The module and published-only loader boundary remain unchanged.

## Remaining limitations

- No real learner walkthrough or learner-outcome study was performed.
- No independent human bilingual, educational or source reviewer assessed the new text.
- No emulator/device, screen-reader or 200%-font verification was performed.
- The change remains an internal simulated walkthrough improvement, not an approval.

## Recommended next step

Obtain the first independent educational and bilingual/source review for the newly frozen M1 baseline, then update the baseline hash and targeted feedback strings if corrections are accepted.
