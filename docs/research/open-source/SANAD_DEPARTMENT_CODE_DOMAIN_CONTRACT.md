# SANAD — Department Code Domain Contract Assessment

## Purpose and conclusion

This brief is for domain-owner approval; it does not prescribe a domain decision. Current code implements `department_code` as optional free text, and the SQLite schema stores it as nullable `TEXT` without a catalogue, normalization, or format constraint. Existing checked-in synthetic fixtures use multiple formats and abbreviations. The repository does not establish whether those strings are canonical department identifiers, aliases, or examples of a production contract.

Recommendation: **do not change behavior until domain owners choose and document a contract**. Free-text (A) is the only contract currently implemented. A controlled catalogue (B) or catalogue with custom values (C) needs authoritative ownership, identity and lifecycle rules, and a defined offline distribution process. Do not treat fixture values below as valid catalogue entries.

No live database or real operational records were inspected. Examples in this report are synthetic test/seed values only.

## Current implementation findings

### Entry and validation

`DeclarationFormScreen` presents a localized optional `AppTextInput` labelled as department/unit; the placeholder explicitly allows either a code or a name. The input is LTR-aligned in the form, including Arabic locale, as recorded in the existing RTL implementation report. It is editable in the declaration wizard and its current value is shown in the summary.

The form’s manual step and submit validation checks incident date, incident type, and final attestation. It does not validate `department_code` for presence, allowed characters, length, catalogue membership, case, or uniqueness. There is no separate declaration schema validator or department-specific validation schema in the inspected code. Whitespace-only input is reduced to `null` at the form persistence boundary; a non-empty value is trimmed and otherwise stored as supplied.

### Storage, retrieval, and display

`AesDeclaration.department_code` is typed `string | null` and documented as a synthetic/anonymized facility or department code. SQLite declares the field as nullable `TEXT` in the declaration table; migrations preserve the column and copy existing values without transformation. `createDraft` accepts an optional string and writes it directly; `updateDraft` also accepts arbitrary nullable strings. There is no foreign key to a department table and no canonicalization, alias mapping, or database constraint.

When editing a draft, the form loads the stored value into the same free-text input. Role-authorized declaration retrieval uses the existing declaration authorization rules; the selected value is returned as part of the declaration record. It is shown in the declaration summary and details, and in the admin review queue/action views when present. No label translation or code-to-name lookup is performed. Existing role and data-projection checks remain the governing boundary for who can see it.

### Existing value patterns and reports

Checked-in fixtures and synthetic seeds include short abbreviations such as `URG`, `MED`, `REA`, and `BLOC`; code-like values such as `URG-01`, `CHIR-01`, `CARDIO-02`, and `SURG-01`; and mixed descriptive/abbreviated values such as `MED-TRAV` and `CHIR-ORTHO`. Tests also deliberately use distinct synthetic values including `DEP-1`, `URG-TEST`, and generated `PAGE-01`-style values.

These examples establish that the current fixture set accepts varying strings. They do **not** prove that any pair are aliases, that capitalization/punctuation rules exist, or that those values correspond to real departments. No checked-in evidence establishes historical renames, mergers, or validity dates.

No department-level export or report was found in the inspected application source. Existing surveillance documentation says department distribution is omitted because synthetic seed values lack uniform standard classification; the surveillance metrics aggregate other fields. This is a material data-quality safeguard, not evidence that the underlying values are canonical.

## Contract alternatives

| Contract | Data quality | Usability | Historical compatibility | Offline/localization | Maintenance |
|---|---|---|---|---|---|
| **A. Free text** | Allows spelling and abbreviation variation; avoids unsupported normalization. | Flexible, familiar, and supports unknown units, but has less consistent reporting/search. | Preserves current records and entry behavior with no migration. | Works fully offline; labels remain localized separately from entered values. | Lowest ongoing cost; no catalogue ownership or distribution process. |
| **B. Controlled catalogue** | Strongest consistency if identifiers and lifecycle rules are authoritative and enforced. | Search/select can reduce typing and ambiguity, but an absent/outdated option can block or misdirect a declarant. | Requires mapping/retaining historical values and defining what appears for retired entries. | Requires a locally available, versioned catalogue and localized labels; updates must work without connectivity. | Highest governance and operational burden: ownership, approvals, releases, compatibility, and auditability. |
| **C. Catalogue with governed custom values** | Provides consistency for known entries while preserving a path for unknown units; custom values can still fragment data. | Suggestions plus custom entry are flexible, but the UI must make “catalogue item” versus “custom value” clear. | Requires distinguishing catalog IDs from custom strings and preserving old values and their meaning. | Both catalogue and custom values must be stored locally; labels need FR/EN/AR support, while custom text should not be silently translated. | Requires catalogue governance plus custom-value review, classification, reconciliation, and offline update ownership. |

These contracts have different data models, UX, and reporting semantics. Selecting one is a domain decision, not a component-library decision. A future catalogue should not silently rewrite an already-submitted declaration; whether and how old values are linked to a new catalogue identity requires explicit approval.

## Questions requiring domain-owner approval

1. Is `department_code` intentionally free-form, or should each declaration reference an authoritative catalogue?
2. Which organization or role owns the catalogue, approves its contents, and resolves disputes?
3. What is the identifier contract: code, unit name, facility-scoped code, or a stable internal catalogue ID? Which values are valid?
4. Are identifiers distinct from French, Arabic, and English display labels, and which localized labels are authoritative?
5. Are abbreviations and spelling variations aliases? Who approves aliases, and should their original entered form be retained?
6. If a department is renamed, merged, split, or removed, how are historical declarations displayed and reported? Are entries effective-dated?
7. May declarants enter values absent from the catalogue? If yes, who reviews and reconciles custom values, and can those values be used before approval?
8. How are approved catalogue changes packaged and distributed to installations that may remain offline? What happens when a device’s catalogue is stale?
9. Is there one catalogue for all establishments, or does each establishment own its own codes and labels?
10. Which roles may create, edit, approve, deactivate, import, or distribute catalogue entries?

No answers are assumed in this report.

## Future `AesCombobox` compatibility assessment

The supplied source is `C:\Users\User\Desktop\sure\sanad-components-library\combobox\sanad-adapted\index.tsx`. It expects a caller-provided array of `{ value, label }`, returns the selected string, and optionally accepts a custom query value. That API could support a future, explicitly approved local catalogue, but does not define the catalogue or its governance. It currently has no catalogue ID/version, validity dates, aliases, or custom-value review state; those may require changing the persistence contract rather than simply connecting the existing string field.

Compatibility findings:

- **Existing `AesSearchBar`:** compatible in principle; it is present and exported, uses `AppTextInput`/`AppIcon`, theme, direction helpers, and requires caller-supplied accessible/localized labels. A future integration must pass all labels in FR/EN/AR and test keyboard/focus behavior.
- **`AppText`, `AppIcon`, theme, and RTL helpers:** the supplied combobox references these SANAD primitives and styles the trigger/list for RTL and theme. The project provides named `AppText` and `AppIcon` exports and the same theme/layout utilities. Source imports/aliases still need to be adapted to this repository’s real paths and export conventions rather than copied blindly.
- **`AesBottomSheet`:** the supplied combobox imports this local component, but no `AesBottomSheet` implementation/export was found in the current app `src` tree. It is therefore **not drop-in compatible** with the present application. A future proposal must either identify/approve a supported existing modal host or separately scope the missing sheet foundation; this assessment does not add one.
- **Localization and accessibility:** options and placeholders are caller-provided, but the source itself does not localize them. It would need translated trigger/placeholder/search/custom-value labels, accessible selected state and dismissal/focus behavior for all three locales. Arabic label strings should remain domain-provided; identifiers should retain the approved directionality behavior.
- **Offline and privacy:** a caller-supplied in-memory/local database catalogue can work offline. The source makes no network call itself. No option list should be sourced from unapproved fixture examples, and search terms/custom values must not be sent to telemetry or widen access to records.
- **Persistence/history:** the current field is persisted as a nullable string. A selection can preserve that representation only if the approved contract says the displayed canonical identifier is stored as that string. Stable IDs, aliases, localized labels, catalogue version, custom-value state, and historical rendering would need explicit mapping and potentially schema changes. The UI component alone cannot resolve those requirements.
- **Dependencies:** the SANAD-adapted file imports local component primitives rather than requiring a new UI library, but the missing bottom sheet blocks direct reuse. No dependency was installed or code copied in this assessment.

## Recommended decision process

1. Domain owners answer the ten questions and decide whether the field is an identifier, descriptive text, or both.
2. If free text is intentional, record contract A and keep current behavior; improve reporting only with a separately approved data-quality method.
3. If B or C is selected, define a versioned catalogue contract, legacy-value policy, role ownership, offline update method, localization requirements, and audit expectations before specifying database or UI changes.
4. Only then assess a narrow UI implementation. Confirm whether an approved bottom-sheet host exists or scope that prerequisite separately. Do not infer approval from the existence of `AesCombobox`.

## Files inspected and evidence

Application source:
- `src/features/aes-guardian/screens/DeclarationFormScreen.tsx` — optional input, summary, trimming/persistence, draft load, and validation rules.
- `src/core/database/types.ts` — `AesDeclaration.department_code: string | null` and synthetic/anonymized field comment.
- `src/core/database/AesGuardianDatabase.ts` — declaration schema/migrations, `createDraft`, `updateDraft`, retrieval authorization, and surveillance metrics.
- `src/features/aes-guardian/screens/DeclarationDetailsScreen.tsx` — localized label and raw stored value display.
- `src/features/aes-guardian/screens/AdminReviewQueueScreen.tsx` and `AdminReviewActionScreen.tsx` — reviewer display surfaces.
- `src/localization/index.ts` — FR/EN/AR field labels, placeholders, and not-specified labels.
- `src/components/saved/AesSearchBar.tsx`, `src/components/AppText.tsx`, `src/components/AppIcon.tsx`, and `src/components/index.ts` — existing UI primitives and exports.
- Current `src` search for `AesBottomSheet` — no matching implementation/export found.

Synthetic fixtures and documentation:
- `src/features/aes-guardian/__tests__/declaration-workflow.test.tsx`
- `src/features/aes-guardian/__tests__/admin-review-workflow.test.tsx`
- `src/features/aes-guardian/__tests__/admin-review-batch5-acceptance.test.tsx`
- `src/features/aes-guardian/__tests__/declaration-list-details-batch4.test.tsx`
- `src/features/aes-guardian/__tests__/notification-e2e-journeys.test.ts`
- `src/core/database/__tests__/notification-workflow.test.ts`
- `src/features/aes-guardian/__tests__/workspace-integration.test.ts`
- `docs/seed_test_data.sql`
- `docs/AES_GUARDIAN_PHASE2C2_DECLARATION_WORKFLOW_REPORT.md`
- `docs/AES_GUARDIAN_PHASE2C5_SURVEILLANCE_DASHBOARD_REPORT.md`
- `docs/AES_GUARDIAN_PHASE2E0_1_BLUEPRINT_RECONCILIATION_REPORT.md`
- `docs/AES_GUARDIAN_PHASE2E1_BATCH11_2_8_DECLARATION_FORM_RTL_REPORT.md`
- `docs/research/open-source/SANAD_COMPONENT_LIBRARY_MASTER_INVENTORY.md`
- `docs/research/open-source/SANAD_COMPONENT_INTEGRATION_MASTER_ROADMAP.md`
- `docs/research/open-source/SANAD_ARCHITECTURAL_ADAPTATION_NEXT_INTEGRATION_REPORT.md`
- `C:\Users\User\Desktop\sure\sanad-components-library\combobox\sanad-adapted\index.tsx`

The repository-wide source/document search found no department export implementation. Checked-in examples were treated as synthetic; no database was queried and no real personal or clinical data is included.

## Repository preservation

- Repository: `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`
- Branch: `migration/aes-guardian`
- HEAD: `31b5582f113f86b4e609eb292d80d038b2bc5d9a`
- Pre-work complete porcelain-v2 status: 691 entries.
- Final complete status comparison: all 691 pre-work entries are unchanged; the only additional path is the new untracked report `docs/research/open-source/SANAD_DEPARTMENT_CODE_DOMAIN_CONTRACT.md`.
- No application source, tests, configuration, manifests, lockfiles, or behavior were modified. No staging, commit, push, fetch, pull, branch switch, reset, clean, stash, Git-ref change, dependency install, Android build, or live-data query was performed.
