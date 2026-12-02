# SANAD Batch 1: Clinical and Institutional Approval Package

**Audit date:** 2026-11-30  
**Repository:** `C:\Users\User\Desktop\sure\AES-Guardian-phase0.2`  
**Status:** Approval preparation only — no clinical or institutional approval is inferred

## 1. Governing rule

No clinical instruction is authoritative until it has completed:

`draft -> under_clinical_review -> approved -> published`

`withdrawn` is a terminal lifecycle state for obsolete or unsafe content.

Only a named reviewer may approve content. International guidance or historical reports may inform a decision but do not constitute Tunisian institutional approval.

## 2. Consolidated clinical approval register

| ID | Decision question | Current SANAD implementation | Potential consequence | Physician question / evidence required | Status |
|---|---|---|---|---|---|
| CD-01 | Percutaneous first-aid sequence: wash/rinse and antiseptic? | Fixed wash/rinse/antiseptic checklist plus 300-second timer: `NurseJourneyScreens.tsx:394-560`; generic config: `clinicalProtocolConfig.ts:1-29` | Wrong agent/duration or step order | Named physician: confirm sequence, soap/water, agent, concentration and duration; signed protocol | `PENDING_PHYSICIAN_APPROVAL` |
| CD-02 | Eye exposure irrigation fluid and duration? | No branch; fixed timer applies | Delay or inappropriate action | Physician: fluid (water/saline), minimum duration and discontinuation/consultation rule; signed local pathway | `PENDING_PHYSICIAN_APPROVAL` |
| CD-03 | Oral/nasal mucosal exposure? | Exposure type is generic/`other` in nurse capture | Missed mucosal pathway | Physician: distinguish oral/nasal from ocular and define irrigation/consultation | `PENDING_PHYSICIAN_APPROVAL` |
| CD-04 | Non-intact skin exposure? | Classification exists as `percutaneous_exposure`/`other`, no cutaneous pathway | Wrong first aid or overreach | Physician: non-intact skin pathway and wound coverage rule | `PENDING_PHYSICIAN_APPROVAL` |
| CD-05 | Wash/rinse instructions? | Localized generic wash/rinse copy | Incomplete or harmful instructions | Physician + bilingual reviewer: approve exact FR/AR wording | `PENDING_PHYSICIAN_APPROVAL` |
| CD-06 | Antiseptic agent, concentration and duration? | Generic antiseptic state; no named agent | Toxic/incorrect antiseptic use | Physician: prohibited/approved agents and exact duration | `PENDING_PHYSICIAN_APPROVAL` |
| CD-07 | Five-minute countdown? | 300 seconds applies to all first aid in current config | Eye/mucosal or other incorrect duration | Physician: per-exposure timer or no timer; approved duration | `PENDING_PHYSICIAN_APPROVAL` |
| CD-08 | Squeezing or bleeding the wound prohibition? | Warning and prohibited concept exist; Arabic line defects were historically identified | Tissue damage or misleading translation | Physician and Arabic reviewer: approved FR/AR copy | `PENDING_ARABIC_CLINICAL_REVIEW` |
| CD-09 | PEP assessment and urgent consultation? | General in-person orientation exists; no PEP decision engine | Failure to assess urgently or false reassurance | Physician: local timing, referral, medication authority and late-presentation wording | `PENDING_PHYSICIAN_APPROVAL` |
| CD-10 | 72-hour presentation issue/late presentation? | No explicit PEP engine or cutoff presentation | Incorrect cutoff or futile delay framing | Physician: approved 72-hour framing and all later-care actions | `PENDING_PHYSICIAN_APPROVAL` |
| CD-11 | J0 baseline assessment status? | `j0_serology_status` is in migration 12 and nurse UI may update it | Nurse may report clinician-only findings | Physician: which staff may confirm J0 and which tests | `PENDING_PHYSICIAN_APPROVAL` |
| CD-12 | HIV follow-up schedule? | Fixed J0/J15/M1.5/M3 framework | Universal schedule misrepresented | Physician: approved HIV points and clinician override rules | `PENDING_PHYSICIAN_APPROVAL` |
| CD-13 | HBV vaccination, immunity and anti-HBs interpretation? | No complete HBV evidence engine found | Incorrect vaccination or threshold interpretation | Physician: thresholds and vaccine plan | `PENDING_PHYSICIAN_APPROVAL` |
| CD-14 | HCV follow-up? | J15/M1.5/M3 codes exist but no clinical HCV branching | Incorrect testing pathway | Physician: HCV testing and source-dependent conditions | `PENDING_PHYSICIAN_APPROVAL` |
| CD-15 | J15 conditional milestone? | J15 exists as conditional in config | Treated as universal | Physician: indication condition and clinician authority | `PENDING_PHYSICIAN_APPROVAL` |
| CD-16 | M1.5 and M3 milestone points? | Fixed offsets 45/90 days | Clinician discretion displaced | Physician: approve points or require clinician-specific dates | `PENDING_PHYSICIAN_APPROVAL` |
| CD-17 | M6 or extended schedule? | No M6 in config | M6 could be wrongly auto-taught | Master register: M6 is rejected as universal; institution may add conditional rule | `NOT_APPLICABLE` |
| CD-18 | Nurse versus physician authority? | Nurse UI edits J0/consultation; clinician private note exists | Role/privacy breach or unsupported clinical decisions | Physician/owner: authority matrix and database enforcement | `PENDING_INSTITUTIONAL_PROTOCOL` |
| CD-19 | Source-patient contextual information/privacy? | `source_context_status/ref` exists; direct source identifiers are excluded by current database validation | Excessive data collection or missing useful context | Privacy/physician: allowed fields and retention | `PENDING_INSTITUTIONAL_PROTOCOL` |
| CD-20 | French/Arabic clinical terminology? | Extensive translations exist; known terminological disputes remain | Incorrect or inconsistent clinical meaning | Named bilingual reviewer: signed terminology table | `PENDING_ARABIC_CLINICAL_REVIEW` |
| CD-21 | Local consultation/referral pathway? | Generic care orientation without an approved institution pathway | Delay or wrong destination | Institution/physician: service, hours and referral route | `PENDING_INSTITUTIONAL_PROTOCOL` |
| CD-22 | Night-shift/out-of-hours arrangement? | No approved pathway identified | Unavailable or unsafe care routing | Institution/physician: on-call and emergency route | `PENDING_INSTITUTIONAL_PROTOCOL` |
| CD-23 | Ocular/mucosal rinse at least five minutes? | No current branch; 300-second timer is generic | Wrong exposure duration | Physician: ≥5/5-10/10-15 resolution | `CONFLICTING_EVIDENCE` |
| CD-24 | S12 HIV serology resolution? | No HIV serology logic in inspected current source | Contradictory educational message | Physician: resolve contradictory statements | `CONFLICTING_EVIDENCE` |
| CD-25 | Anti-HBs threshold? | No threshold engine found | Incorrect immunity interpretation | Physician: ≥10 versus >100 threshold | `CONFLICTING_EVIDENCE` |

## 3. Conflicting evidence requiring reconciliation

| Topic | Evidence conflict | Requirement |
|---|---|---|
| Percutaneous antiseptic | Guide National AES 2025 is generic; INRS/GERES suggest five-minute Dakin/Javel/Betadine; WHO/CDC warn against caustic agents | Tunisian physician/institution chooses named protocol |
| Ocular rinse | Tunisia ≥5 minutes; 5-10 and 10-15 appear in source comparisons | Physician chooses exact local instruction |
| HIV S12 | Guide National AES 2025 contains contradictory statements | Physician explicitly resolves S12 position |
| Anti-HBs threshold | General ≥10 mUI/ml versus strong HCW >100 UI/L recommendation | Physician defines local threshold and wording |
| Consultation versus declaration | 4-hour consultation versus 24-48-hour administrative declaration | Explain separately; physician confirms local consultation priority |

## 4. Clinical publication lifecycle

### 4.1 Required states

1. **draft** — unreviewed author text.
2. **under_clinical_review** — assigned to named clinical and bilingual reviewers.
3. **approved** — written clinical and bilingual evidence is complete.
4. **published** — released in the verified app bundle.
5. **withdrawn** — removed immediately after invalidation.

### 4.2 Responsibilities

| Role | Responsibility |
|---|---|
| Content author | Draft source-linked educational or clinical text |
| Clinical reviewer | Verify medical accuracy, authority and contraindications |
| French/Arabic equivalence reviewer | Confirm semantic, terminology and bidi equivalence |
| Nursing educator/cognitive reviewer | Confirm comprehension and low-bias wording |
| Product owner | Approve scope and release packaging |
| Institutional approver | Approve local protocol/referral integration |

No repository role or user account should imply external reviewer identity until the approval record is completed.

### 4.3 Revision and withdrawal

- Assign each content item a stable ID and version.
- Store source/protocol, reviewer, date, locale and release manifest.
- Permit authored supersession.
- Withdraw instantly at clinical evidence or institution change.
- Preserve an audit copy outside public learning UI.
- Never label withdrawn content as current guidance.
- Distinguish explanation from instruction; an educational explanation is not a physician-issued PEP prescription.

## 5. Physician review question list

The physician should receive these exact questions:

1. Which percutaneous first-aid sequence is approved for this institution?
2. Which antiseptic, concentration and duration are approved, if any?
3. What ocular and mucosal rinse fluid and duration are approved?
4. Which wound actions are prohibited?
5. What is the urgent consultation target, and how should late presentation be described?
6. What is the exact PEP assessment authority and 72-hour boundary for this institution?
7. Who may mark J0 consultation and serology status?
8. Which J15, M1.5 and M3 actions are indicated?
9. Which HIV, HBV and HCV points are clinically required?
10. What anti-HBs threshold applies in the institution?
11. Is M6 or another extension used, and only for which population?
12. What is the local consultation/referral pathway, including night shifts?
13. What source-patient context may be recorded without unnecessary identifiers?
14. What exact French and Arabic terminology is approved?

## 6. French/Arabic review requirements

Required controls:

- French and Arabic clinical equivalence review.
- Modern Standard Arabic; no Darija.
- Western digits and required bidi isolation for Latin acronyms.
- Approved terms: `التعرض للدم`, `طبيب الشغل` vs `طبيب العمل` only after institutional/clinical decision, `التصريح` vs `البلاغ` decision, `الفحص المصلي`.
- Current historical Arabic defects concerning squeezing, percutaneous and serology terminology require sign-off.
- Explanatory feedback must not use punitive "wrong" language.
- Clinical directives must use physician attribution, not a first-person prescription.
- Every fictitious case must be visibly labelled as a fictional educational vignette.

## 7. PFE approval register

| Approval | Required for | Responsible authority | Status | Evidence |
|---|---|---|---|---|
| Academic title/objectives | PFE protocol | Supervisor | `PENDING_SUPERVISOR_APPROVAL` | Signed protocol |
| Research question | PFE protocol | Supervisor | `PENDING_SUPERVISOR_APPROVAL` | Signed research question |
| Single-group pre/post design | PFE protocol | Supervisor/methodologist | `PENDING_SUPERVISOR_APPROVAL` | Protocol and sample plan |
| Knowledge questionnaire | Knowledge study | Supervisor + physician + bilingual reviewer | `PENDING_SUPERVISOR_APPROVAL` | 25-30 item draft, CVI, pilot report |
| French/Arabic questionnaire equivalence | Bilingual study | Supervisor + bilingual expert | `PENDING_ARABIC_CLINICAL_REVIEW` | Forward/back review and cognitive debrief |
| Cognitive debrief | Instrument clarity | Nursing educator/ethics process | `PENDING_SUPERVISOR_APPROVAL` | Debrief findings |
| Expert content validation | Content validity | Expert panel | `PENDING_CLINICAL_APPROVAL` | Signed CVI panel |
| Pilot | Instrument pilot | Ethics/institution/supervisor | `PENDING_INSTITUTIONAL_PROTOCOL` | Pilot protocol and report |
| Ethics clearance | Participant recruitment | CEI/CEBM/CNEM as applicable | `PENDING_INSTITUTIONAL_PROTOCOL` | Formal clearance |
| ISSI support | Host institution | ISSI/field-authorisation body | `PENDING_INSTITUTIONAL_PROTOCOL` | Note d'appui |
| Hospital DG/DRS permission | On-site access | Director/DRS | `PENDING_INSTITUTIONAL_PROTOCOL` | Written permission |
| Participant information | Recruitment | Supervisor/ethics/institution | `PENDING_INSTITUTIONAL_PROTOCOL` | Approved FR/AR sheets |
| Informed consent | Participation | Ethics/institution | `PENDING_INSTITUTIONAL_PROTOCOL` | Signed approved process |
| Pseudonymisation | Study data | Supervisor/privacy authority | `PENDING_SUPERVISOR_APPROVAL` | SND-XXX code-card procedure |
| Withdrawal/destruction | Data lifecycle | Institution/privacy authority | `PENDING_INSTITUTIONAL_PROTOCOL` | Retention/destruction procedure |
| Data-protection/legal review | Real or pseudonymous participant data | Qualified legal counsel/INPDP | `PENDING_INSTITUTIONAL_PROTOCOL` | Written determination |
| Device acceptance | Participant use | Supervisor/accessibility reviewer | `PENDING_SUPERVISOR_APPROVAL` | TalkBack/font/RTL/target acceptance |

## 8. Scenario-specific authorisation boundaries

| Scenario | Permitted current state | Required authorization | Not allowed |
|---|---|---|---|
| A. Synthetic-data academic prototype | Offline demo, fictional records | Basic academic scope only | Claim clinical or participant validity |
| B. PFE evaluation with nurses | Educational intervention and external/paper T0/T1 | Supervisor, ethics, institution, consent, bilingual instruments | Real AES records or in-SANAD scores |
| C. Synthetic-data institutional demonstration | Demonstration only | Local hospital/DRS administrative sign-off | Recording or presenting real participant AES data |
| D. Controlled real-data pilot | None under PFE scope | Data controller designation, INPDP/legal route, institutional ethics, real authentication, clinical ownership | Real AES data until authorisations and safeguards |
| E. Multi-institution deployment | None | National/institutional governance, technical/security and legal approvals | Cross-hospital production |

Approval for Scenario A does not approve B/C/D/E. Approval for B does not approve real institutional AES data.

## 9. Ethics and privacy requirements

- Use voluntary opt-in separate from ordinary Academy access.
- Do not collect real AES incidents during the PFE study.
- Keep T0/T1 questionnaires and scores outside SANAD SQLite.
- Use opaque pseudonymous participant codes, preferably a sealed SND-XXX card system.
- Define and document re-identification access.
- Provide withdrawal and destruction procedures.
- Do not cross-link clinical and research records.
- Record only the minimum participant/study information required.
- Obtain consent for the specified use and locale.
- Seek written legal/INPDP determination when indirect re-identification or small-cohort data may exist.

The Batch 5 privacy research is clear that Law 2004-63 and later reform status require scenario-specific legal confirmation. This register does not claim a legal opinion.

## 10. Proposed approval record template

```text
Content ID:
Content title:
Locale(s):
Clinical source:
Institutional protocol reference:
Draft author:
Clinical reviewer name:
Clinical reviewer institution:
French/Arabic equivalence reviewer:
Nurse/cognitive reviewer:
Approver:
Review date:
Approval evidence path/reference:
Version:
Publication manifest ID:
Withdrawal trigger:
Status: draft | under_clinical_review | approved | published | withdrawn
Signature/equivalent authorization:
```

The actual reviewer identities and signatures must be supplied externally.

## 11. PFE evidence template

```text
Study title:
Supervisor:
Protocol version:
Ethics/CEI/CEBM/CNEM reference:
ISSI support reference:
Hospital DG/DRS permission:
Participant information version:
Consent form version:
Questionnaire version:
FR/AR equivalence report:
CVI/pilot report:
SND-XXX code-card procedure:
T0 storage location:
T1 storage location:
Linkage/destruction procedure:
Data custodian:
Approval status:
```

## 12. Outstanding clinical and institutional risks

1. Named physician approval is absent.
2. No approved percutaneous, ocular or mucosal clinical protocol is linked to the current app.
3. J0/consultation authority is not approved and the current nurse UI is insufficiently constrained.
4. French/Arabic clinical terminology has unresolved institutional terms.
5. The local consultation/referral pathway and night-shift arrangement are unknown.
6. PFE ethics, ISSI, DG/DRS and legal/data-protection determinations are not in hand.
7. T0/T1 separation is not supported by an external instrument/repository policy in the current app.
8. Synthetic demonstration may accidentally be confused with real care content unless all scenario labels remain visible.

## 13. Items blocked by approval

- Publishing first-aid instructions
- Publishing five-minute or per-exposure timers
- Publishing antiseptic recommendations
- Publishing PEP content
- Publishing fixed or universal follow-up schedules
- Teaching anti-HBs interpretation or S12/HCV rules
- Participant recruitment
- T0/T1 execution
- Controlled real-data institutional pilots
- Public release of a participant-ready clinical Academy

## 14. Items not blocked

- Static generic Academy navigation
- Typed content and activity models
- Offline bundling of placeholder or non-clinical content
- Non-clinical UI and accessibility work
- French/Arabic key scaffolding, without clinical publication
- Regression tests
- Approval-record templates and governance documentation

## 15. Batch 1 conclusion

The product scope is frozen and PFE boundaries are clear. Clinical and institutional approval remains external and incomplete. Implementation may proceed only with engineering foundations that cannot publish or imply clinical authority.
