# SANAD Wave 3-C: Care and Follow-up Authority Audit

## Authority model observed

Care status is split between nurse-owned incident/event recording and clinician-assigned plans. The relevant implementation is in `PersonalCareScreen.tsx`, `ClinicianCarePlanScreens.tsx`, the care-plan projection and mutation methods in `AesGuardianDatabase.ts`, and `migration12-care-plans.test.ts`.

| Data/action | Permitted implementation | Wave 3 verification |
|---|---|---|
| Consultation requested/attended and attendance status | Nurse may record the bounded consultation event for an incident they own; provenance is recorded. | Nurse screen retains the consultation date and yes/no/pending actions. Database owner check remains. |
| J0 serology status/clinical interpretation | Assigned clinician only. | Nurse UI is read-only. `updateJ0SerologyStatus` now takes a clinician identity, requires clinician authority and writes clinician provenance; the database test rejects the nurse and accepts the assigned clinician. |
| Clinical assessment/private note | Clinician-owned and assigned-care-plan scoped. | Nurse projection omits clinician-private note and assigned-clinician fields; clinician screens use clinician-specific reads/writes. |
| Follow-up plan and milestone schedule | Assigned clinician defines an individual plan and changes its milestones. | No universal J0/J15/M1.5/M3 schedule was introduced. Nurse sees the available plan/timeline and conditional status rather than authoring it. |
| PEP/treatment decision | No automated engine or nurse decision path is authorized. | No decision engine, treatment recommendation or drug content added. |

## Implemented correction

Before this wave, nurse care controls could write J0 status and the database mutation did not enforce clinician identity. Wave 3 removed nurse editing while preserving read-only display, narrowed the mutation API to an assigned clinician, and added a regression at `src/core/database/__tests__/migration12-care-plans.test.ts`. Existing clinician controls continue to invoke the mutation with the authenticated demo clinician context.

## Workflow semantics and limitations

- A missing plan or clinical value remains unavailable; the UI does not manufacture a clinical assessment.
- Consultation event status is distinct from J0 serology interpretation. Nurse entry records an event, not a clinical conclusion.
- Clinician-defined follow-up dates and conditional milestones are individual records. Conflicting Tunisian protocol sources remain unresolved in the clinical register.
- A clinician role is locally simulated for this synthetic prototype; it is not institutional identity proof or a production authorization system.
- No clinician, institution, participant or reviewer was contacted, and no clinical validation was initiated.

## Tests

`migration12-care-plans.test.ts` verifies projections, ownership isolation, omitted private fields, rejection of nurse J0 writes and successful assigned-clinician J0 writes. `nurse-phase2.test.tsx` verifies the nurse screen displays J0 without offering an edit control. Both suites passed in the full repository run.
