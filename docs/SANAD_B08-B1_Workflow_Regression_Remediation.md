# SANAD B08-B1 — Workflow Regression Remediation

**Disposition:** CORRECTED — READY FOR TARGETED ACCEPTANCE  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Branch / HEAD:** `migration/aes-guardian` / `6613859de9978f0de6ad048cfd758fcd26a70a35`

## Repository state and sources

Initial worktree state was heavily dirty. At the beginning of this remediation the `git status --porcelain=v1 -uall` snapshot contained 1,131 entries. Existing changes and untracked files were preserved as user-owned. No staging, commit, push, fetch, reset, clean, checkout, stash, dependency installation, migration change, historical-record mutation, Android/Gradle/APK/device operation, or B08-C work was performed.

The mandatory sources were read completely before repository inspection:

- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Complete_Software_Engineering_Specification_Implementation_Blueprint.md`
- `C:\Users\User\Desktop\WAZZAAAAA3333\SANAD_Academy_Complete_Master_Compendium_Pillars_I-IV_v2_Binome_Integration.md`

Programme I remains absent and was not reconstructed.

Also consulted:

- `docs/SANAD_B08-B1_Production_Guidance_Fail_Closed_Correction.md`
- `docs/SANAD_B08-B_P6-OQ-012_Persistence_Redesign_Proposal.md`
- `docs/SANAD_B08-B_Independent_Final_Acceptance_Audit_v2.md`
- The application database facade, authorized care-plan transaction tests, startup approval tests, and architecture boundary tests.

## Failing suites and test names

The four previously failing suites were:

1. `src/features/aes-guardian/__tests__/clinician-care-plan-disambiguation.test.tsx`
2. `src/features/aes-guardian/__tests__/workspace-screen.test.tsx`
3. `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`
4. `src/features/aes-guardian/__tests__/n5-interaction-navigation-polish.test.tsx`

Initial rerun: 26 failed tests and 46 passed tests across those four suites.

Representative failures included:

- `jest.spyOn(...).mockResolvedValue` / `mockRejectedValueOnce` / `mockImplementation` not available.
- Nurse care J0 test fixture rejected because recorded detail lacked exact date/time precision and circumstances certainty.
- An obsolete J0 pending-plan test attempted to create a care plan with `PV-7-pending-test`, which is correctly rejected by approval validation.

## Root cause classification

### Application proxy incompatibility

The primary root cause was in `src/core/database/index.ts`. `getDatabase()` exposes an `ApplicationDatabase` built with a `Proxy` over `AesGuardianDatabase`. Public methods are inherited from the implementation prototype. The Proxy returned bound public methods, but did not provide writable/settable own-property descriptors or `set`/`defineProperty` traps for inherited public methods.

Jest `spyOn` failed while installing mock descriptors on the Proxy, so the Jest mock helpers were unavailable. This was an application API test-fixture compatibility defect, not a deliberate invalid test assumption. It affected both existing workflow tests and the new B08-B1 tests.

The proxy correction adds:

- Writable/settable public method support for Jest.
- Synthetic descriptors for inherited public methods.
- Bound public method behavior for normal production calls.
- Explicit forwarding of public method mock definitions to the implementation target.

Private SQL/transaction/fixture members remain hidden and blocked:

- `run`, `execute`, `query`, `transaction`, `get`, `all`
- `insertDemoUser`, `updateDemoUser`, `deleteDemoUser`
- `verifyStartupProtocolApproval`, `initialize`, `close`, `db`, `constructor`

No constructor-name or prototype bypass was introduced.

### Nurse recorded-detail fixture

The recorded-detail fixture omitted migration-13 precision fields and circumstances certainty. The database correctly rejects a recorded incident when exact date/time precision is legacy or circumstances certainty is unanswered. This was a test-fixture compatibility defect introduced by newer validation and was corrected by supplying exact precision and known circumstances certainty.

### Obsolete pending-plan test

The nurse J0 test created a plan with a pending plan version and then asserted that J0 status was available to a nurse. That behavior conflicts with B08-B1 fail-closed guidance and the approved-protocol validation. The test was converted to a pending-guidance regression: it records a genuine incident, verifies the awaiting-approval notice, and confirms pending J0 guidance/schedule is not displayed.

The remaining initial failures were indeterminate only in the sense that the suite output could not separate some fixture assertions from proxy setup failures before the proxy was fixed. The repository evidence establishes the two classes above as the actual root causes.

## Files modified

- `src/core/database/index.ts`
  - Corrected inherited public-method descriptors, assignment, and mock restoration behavior for the application facade.
- `src/core/database/__tests__/architecture-boundary.test.ts`
  - Added a typed application-facing spy test and private SQL/transaction absence assertions.
- `src/features/aes-guardian/__tests__/nurse-phase2.test.tsx`
  - Added migration-13 precision/certainty fields to two recorded fixtures.
  - Replaced the obsolete pending-plan/J0 expectation with the awaiting-approval fail-closed expectation.

No B08-B1 UI file, protocol configuration, migration, or historical record was modified during this remediation.

## Database security implications

The Proxy remains a restrictive application facade. The fix does not expose:

- Raw SQL execution or query methods.
- Arbitrary privileged transaction callbacks or executors.
- Approval or demo-user role mutation methods.
- Internal database handles or constructors.
- Test-only reset/fixture controls through the application barrel.

Typed application-facing spies now work only on test-proxied public domain methods. Internal database fixture controls remain test-only and guarded from production use.

## Clinical-guidance and notification regression findings

The pending protocol remains `pending_physician_approval`, with no active version, reviewer, reviewer role, or approval date. The clinician screen does not expose plan creation or schedule editing. Nurse and Personal Care views hide plan-derived J0/follow-up schedules, and `PV-7-pending-physician-approval` does not activate guidance.

Missing, invalid, mismatched, or unverified approval remains unavailable or awaiting approval. The approved guidance resolver still requires exact startup verification and complete approved/published configuration evidence.

Local notification reconciliation remains disabled: initialization and reconciliation cancel OS reminders, and enabling cannot schedule or request clinical reminder activation. The profile reminder control remains removed. Unrelated notification-center capabilities were not modified.

French and Arabic guidance strings remain available and pending guidance behavior is covered by the workflow suites.

## Validation

- Four previously failing workflow suites: **4 suites passed, 72 tests passed**.
- Focused guidance and notification suites: **3 suites passed, 12 tests passed**.
- Database facade/authorization/security suites: **2 suites passed, 15 tests passed**.
- `npm run typecheck`: **passed**.
- `npm run lint -- --format stylish`: **exit code 0**.
- `git diff --check`: **passed**.

Lint emitted existing repository warnings outside the remediation scope; no new remediation lint error was reported.

## Remaining limitations

Full P6-OQ-012 persistent user-owned milestone/reminder compliance is not established by this batch. Existing historical care-plan and milestone records remain unchanged. The current OS notification behavior is intentionally shutdown-only until an approved protocol and separate persistence model are available.

The broader React Test Renderer suites emit non-failing `act(...)` and theme hydration console warnings. They did not prevent the targeted suites from passing.

No migration 18 or other migration was created. Migrations 1–17 remain unchanged. No historical database record was deleted or rewritten.

This remediation is complete for the four reported workflow suites and the scoped façade/security findings. It does not claim B08-B acceptance.
