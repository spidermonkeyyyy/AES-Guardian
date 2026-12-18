# SANAD Wave 3-D: Academy Application Integration

## Integration result

Academy remains an independent educational pillar. It does not require an AES declaration, care record, research role or clinical approval to enter. The public route classification in `src/navigation/academy-access.ts`, guest entry in `AccessScreen.tsx`, and the Academy routes in `AppNavigator.tsx` were checked against the actual screens and loader.

## Access paths

- Access screen: the Academy action enters guest mode, clears demo role selection and opens `academy`.
- Nurse mode: the Education screen links directly to the Academy.
- Clinician mode: this audit found no direct Academy action on the clinician-mode home. A direct, role-independent Academy action was added in `NurseJourneyScreens.tsx`, with coverage in `workspace-screen.test.tsx`.
- Academy route access is not conditioned on a declaration. No route guard was weakened for clinical screens.

## Content, empty state and progress

- Production loading uses the bundled content pack and the published-content loader. Module/lesson rendering filters to published content.
- The learner pack currently exposes one published supplementary lesson, `lesson-active-retrieval` v1.0.0. Core curriculum modules are not available as published learner content.
- When no published core or supplementary content is available, `AcademyLandingScreen.tsx` shows the localized empty state; it does not claim that the full curriculum is available.
- The separate synthetic preview pack is explicitly labeled as preview and contains generic learning-method material, not the unpublished clinical curriculum. It is not a publication of the frozen A40 v1.3.1 candidate.
- Progress is in-memory Zustand state, keyed by content pack/version and cleared by the existing reset action. It is not written to SQLite and is not linked to patient/AES records.
- Constructed-recall entries are kept in the activity component/session path; no persistent learner profile or remote telemetry path was found in the inspected Academy code.

## Work deliberately not repeated

Wave 2/P1 engineering and validation were treated as the baseline. This operation did not rewrite assessment logic, feedback orchestration, supplementary lesson content, source traceability, or the A40 candidate. No core lesson was published and no clinical placeholder was filled.

## Remaining acceptance

Device-based Arabic RTL and end-to-end entry/exit acceptance remain pending because no device was connected. Core curriculum publication remains dependent on the clinical, educational and bilingual review decisions in the existing registers.
