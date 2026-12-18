# SANAD Wave 4-C — Declaration-to-Care Journey Integrity

## Current route and entity integrity

The live app has two paths:

1. `newDeclaration` → `DeclarationFormScreen` → local `aes_declarations` draft/submitted record → declaration review routes.
2. `incidentCapture` → `NurseIncidentCaptureScreen` → owner-scoped `nurse_incidents` draft/recorded event → nurse incident detail / Personal Care → optional clinician-assigned `care_plans` row.

The declaration record has no incident foreign key and cannot be selected as a care-plan target. The clinician queue accepts recorded nurse incidents. This separation is real in schema, navigation and lifecycle; there is no safe basis to treat the records as one identity.

## Ownership and authority findings

| Action/data | Current boundary | Wave 4 disposition |
|---|---|---|
| Create/update a nurse incident | Active nurse context, owner-scoped database operations and draft identity/idempotency key. | Preserved; no owner or mutation change. |
| Read a nurse incident detail | Incident ID plus owner-scoped database lookup; inaccessible records fail closed. | Preserved. |
| Create a care plan | Clinician must be authorized; target must exist and be `recorded`; DB checks incident owner; one care plan per incident is enforced transactionally and by unique `incident_id`. | Preserved; duplicate-plan regression added. |
| Nurse consultation event | Nurse may record the bounded consultation event for their owned plan, with nurse provenance. It is not clinical interpretation. | Preserved. |
| J0 status, clinical assessment, private notes and plan/milestones | Assigned clinician authority. Nurse projection omits clinician-private fields; J0 is read-only to nurses. | Preserved from Wave 3. |
| PEP, diagnosis, automatic risk assessment, fixed universal schedule | Not authorized. | No engine, recommendation or schedule added. |
| Declaration review | Existing declaration role/state path, separate from nurse incident/care path. | Not linked to care or described as clinical assessment. |

## Journey states and edge handling

| State | Expected/current behavior | Integrity assessment |
|---|---|---|
| No incidents | Nurse care area shows its existing empty state. | No record or care plan is fabricated. |
| Draft nurse incident | Visible as a local draft and resumable through capture; not treated as recorded. | Owner-filtered; recorded-only care target query prevents plan creation. |
| Recorded incident, no plan | Incident detail states local recording and no plan; clinician queue can offer that incident for an authorized plan. | No-plan state is explicit; no assessment or timeline is invented. |
| Assigned care plan | Nurse sees the allowed projection. Clinician sees assigned-plan fields. | Owner, clinician assignment and private-field boundaries remain in force. |
| Unavailable or inaccessible incident | Existing error/empty handling is used; screen does not invent data. | Fails closed. |
| Save or route failure | Nurse save queue and `beforeRemove` guard retain current values and prevent navigation on failed writes. Declaration wizard now alerts and blocks Back/external route removal when dirty save fails. | Covered at screen-test level; no Android process-death guarantee. |
| Duplicate plan attempt | Transaction checks for an existing incident plan; schema has unique incident relationship. | Duplicate regression confirms one plan remains. |

## Defects corrected and remaining gaps

- **Corrected in Wave 4:** declaration dirty data previously attempted a silent flush before Back/removal and could leave without confirmed persistence. Back now performs a visible, non-silent save; failed persistence keeps the form open with the existing localized save error. A `beforeRemove` guard protects navigation actions outside the wizard's own Back button. Successful route-removal dispatch follows a confirmed write.
- **Preserved:** declaration-to-care linkage is absent. This is an architectural gap requiring a product decision, not a defect to fix by matching fields or dates.
- **Preserved:** user assignment is a local demo role, not production identity proof. Device authorization and institutional identity remain unverified.
- **Not verified on device:** route timing under Android gestures/process death, actual offline interruption, app restart, keyboard visibility, and date/time interactions.

## Tests and authority evidence

Wave 4 adds or extends tests for declaration failed Back save, failed external removal, successful external removal after save, repeated Save Draft, and duplicate care-plan creation. Existing nurse tests cover restored draft, latest rapid edit before care, care-navigation save failure, failed/successful back removal, pending save before recording, and recorded-save failure. Database tests cover ownership, clinician assignment, private projection and J0 authority. These are synthetic unit/screen/database tests, not clinical validation or device acceptance.

No values, records, migrations or routes were altered to make this journey appear more complete. Academy remains independent; no incident is required to enter it, and no Academy learner state is linked to care.
