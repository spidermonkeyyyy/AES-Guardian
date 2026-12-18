# SANAD Wave 3-I: Additional Improvements and Deferred Work

## Safe improvements completed

1. **Clinical authority enforcement:** removed nurse editing of J0 status and enforced assigned-clinician authorization in the database API, with negative and positive regression tests.
2. **Draft continuity:** prevented care/back navigation from overtaking a failed or pending incident draft save. Added tests for both failed and successful persistence.
3. **Independent Academy access:** added a direct Academy action to clinician-mode home and verified its route, complementing the existing guest and nurse paths.

These are narrow corrections to existing architecture; no dependency, migration, new storage boundary, content approval or policy was added.

## Material remaining work

| Work | Why it matters | Gate |
|---|---|---|
| Decide how the declaration wizard and nurse incident record relate | Two workflows and persistence concepts exist; merging or deleting either without authority could lose intended behavior/data. | Owner/product decision and migration analysis |
| Decide approximate/unknown incident-time and circumstances behavior | Current exact-time and required-circumstance fields can be difficult in the immediate aftermath. | `REQ-P1-07` owner approval |
| Resolve clinical protocol conflicts and validate clinical text | Existing protocol constants and schedules are not universal approvals. | Named clinical authority and register closure |
| Publish core Academy modules | Core curriculum is not currently exposed as published content. | Clinical, educational and bilingual review; do not edit the frozen A40 candidate ad hoc |
| Perform device acceptance | Offline recovery, Arabic RTL, keyboard, storage and screenshot journey have not been tested on device. | Authorized device/emulator; no build/install was performed here |
| Review operational error logging | A few catches pass raw exception objects to console; no sensitive-value disclosure was reproduced. | Define production diagnostics policy and perform authorized device-log review |

## Recommended next operation

Start with a decision-backed declaration/incident boundary specification and `REQ-P1-07` owner decision. In parallel, prepare the authorized device acceptance run in W3-H. Keep clinical content and Academy publication blocked until their corresponding review registers are satisfied.

SANAD is not declared complete by this wave.
