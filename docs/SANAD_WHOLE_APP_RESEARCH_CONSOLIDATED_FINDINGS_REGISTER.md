# SANAD WHOLE-APP RESEARCH — CONSOLIDATED FINDINGS REGISTER
## Batches 05C–05G | Final Research Synthesis

**Research date:** 2026-12-02. Read-only synthesis. No code/DB/UI/config/build/git changes; dirty worktree and all prior artefacts preserved. This is a practical PFE reference, **not** legal certification or deployment-readiness approval.

---

## 1. Current SANAD PFE Boundary (preserved)

- SANAD is an **offline-first PFE prototype**.
- The app's SQLite demonstration records are **synthetic and non-identifying** — not real patient/staff records and not derived from identifiable real records.
- **No** real hospital server, HIS, institutional authentication, cloud synchronization or cross-border transfer is part of the current prototype.
- PFE research instruments and participant information are **paper/external**; T0/T1 scores remain **outside SANAD SQLite**.
- Academy is **local, independent, unlinked** from AES, care and research participation.
- **No** real clinical AES follow-up data is collected or stored in the current prototype.

Hypothetical institutional deployment is kept in a separate section (§6C); its obligations are **not** converted into current software requirements.

---

## 2. Consolidated Findings Register

Each finding is traceable to its originating batch and source tier (§1.1). Status vocabulary: **established** (verified from authoritative text), **conditional** (depends on a future operation/entity), **unresolved** (legal question preserved), **not established** (insufficient evidence), **rejected** (claim withdrawn). Earlier corrections are preserved, not erased (§7.2).

| ID | Subject / provision | Consolidated conclusion | Applicability | Status | Source (batch / reliability) | Practical implication | Qualification |
|---|---|---|---|---|---|---|---|
| F-01 | Art. 3 vs Art. 4 (scope) | Art. 3 exclusion needs personal/family use + no third-party; correct exclusion basis is Art. 4 (no identifiable person). | Current app (synthetic) | Established | 05E §2/§6; Arabic JORT (independent) | Synthetic app data outside law | Official PDF not directly retrieved |
| F-02 | Art. 4 (identifiability) | Pseudonymised data IS personal data; anonymisation ≠ pseudonymisation. | External research; B | Established | 05E §6.2; 05G §2; Arabic | Keep research data separate; no false anonymity | — |
| F-03 | Arts. 14/15 + Decree 11(d) | Organic law excludes health from Art. 15 authorization; decree includes it. | B health data | **Unresolved** | 05E §3; 05F §4 | Preserve UQ-1; no inference | Requires INPDP/counsel |
| F-04 | Art. 16 | Narrow exception (Arts. 7,8,27,28,31,47) for employer professional-situation + health-monitoring; not student research. | B employment only | Established | 05E §5; Arabic | Not a current PFE basis | UQ-2 on clinical AES |
| F-05 | Arts. 62–63 | Health data only by physicians/professional-secret persons; 5 conditions; physician→research needs INPDP authorization (1-month INPDP decision). | B health; external research if health | Established | 05E §3; 05F §2; Arabic | Full regime only if real health data | UQ-1 for general health |
| F-06 | Arts. 66–68 | Purpose limitation (66), identifier separation (67), publication consent (68) apply to research personal data. | External research; B research | Established | 05E §6.2; 05G §3/§5; Arabic | Research rules apply to paper instruments | Art. 68 = publication only |
| F-07 | Art. 67 separation | Requires separating identifiers from research data; **does NOT mandate a separate SQLite DB** — logical separation suffices. | External research | Established | 05G §3; Arabic | Separate table/paper/encrypted form OK | Corrects 05E/05F over-specification |
| F-08 | Art. 47 | Prohibits communication to third party (الغير) without written consent; internal/recipient access not third-party. | B notifications | Established | 05G §5; Arabic | In-app notifications not Art. 47 | Trigger = external third party |
| F-09 | Art. 68 | Publication/dissemination of research personal data needs consent or necessity; not aggregates/CAPA. | External research | Established | 05G §5; Arabic | Anonymous aggregates outside Art. 68 | CAPA register outside scope |
| F-10 | Arts. 7/8 triggers | Declaration/authorization tied to controller+data+purpose+operation; synthetic app = none. | A (none); external (Art. 7) | Established | 05F §4; 05G §4 | No app feature for hypothetical law | UQ-1 for health |
| F-11 | ANCS Décret-loi 2023-17 | Audit/labeling conditional on **Art. 6 entity status**, not hosting/cloud alone; label facultative. | B hosting | Conditional | 05F §3; local decree text | No current ANCS obligation | Art. 6 entity only |
| F-12 | LDR-011/012 | Universal cloud labeling NOT ESTABLISHED; universal labelled cloud REJECTED. | Neither | Not established / Rejected | 05E §8; 05F §5 | Do not claim universal labeling | — |
| F-13 | Controller identity | Student not automatically controller; actual controller/relationship NOT ESTABLISHED. | External research | Not established | 05G §4 | Do not assign responsibility | Requires institutional evidence |
| F-14 | Governance separation | Data-protection declaration ≠ research approval ≠ institutional authorization ≠ ethics review. | External research; B | Established | 05G §4 | Satisfying one ≠ satisfying others | — |

---

## 3. Legal Uncertainty Register (preserved, not resolved)

| ID | Known | Uncertain | Authoritative clarification | Relevant future operation |
|---|---|---|---|---|
| UQ-1 | Organic Art. 15 excludes health from authorization; Decree Art. 11(d) lists health. | Whether decree validly expands organic law; INPDP practical position. | Written INPDP clarification / Tunisian counsel. | Any real health-data processing (B). |
| UQ-2 | Art. 16 ¶2 "health-status monitoring" is broad; ¶1 is employer-context. | Whether it covers clinical AES follow-up or only occupational monitoring. | Tunisian counsel opinion. | Clinical AES follow-up in B. |
| UQ-3 | Public health establishments named in Art. 53 ¶2; ¶1 gets extra Art. 54 exemptions. | Whether a specific hospital is ¶1 or ¶2. | Institutional legal classification + counsel. | Hospital research/clinical processing in B. |

ANCS Art. 6 entity-status condition is explicit (F-11). LDR-011 = NOT ESTABLISHED; LDR-012 = REJECTED.

---

## 4. Research-Controller & Governance Qualification

The **actual controller is NOT ESTABLISHED**. For external paper PFE research, distinguish: student/researcher; academic supervisor; educational institution; any participating healthcare institution; the entity determining purposes and means; any processor/recipient. Do not invent a controller or assign legal responsibility without evidence (F-13).

Separate governance tracks (F-14): (1) data-protection declaration/authorization; (2) research protocol approval; (3) institutional authorization; (4) ethics review / academic governance. Satisfying one does **not** satisfy the others.

---

## 5. Operation-Specific Obligations (LDR-001–012 reconciled)

| LDR | Status | Operation(s) | Trigger | Applies to | Unresolved |
|---|---|---|---|---|---|
| 001 | EXPRESSLY REQUIRED | External paper research; B clinical | Real personal data | A-ext + B | UQ-1 |
| 002 | UNRESOLVED | B health | Art. 15 vs Decree 11(d) | B | UQ-1 |
| 003 | EXPRESSLY REQUIRED | External research; B | Real personal data | A-ext + B | — |
| 004 | CONDITIONAL | B hosting | Cross-border transfer | B | — |
| 005 | EXPRESSLY REQUIRED | External research; B health | Research/health data | A-ext + B | — |
| 006 | CONDITIONAL | B hosting | Art. 6 entity status | B | — |
| 007 | CONDITIONAL | B gov hosting | Art. 6 entity + gov system | B | — |
| 008 | EXPRESSLY REQUIRED | External research; B | Real personal data | A-ext + B | — |
| 009 | CONDITIONAL | B | Art. 22 personnel | B | — |
| 010 | RECOMMENDED→REQUIRED(B) | B subcontracting | Art. 20 | B | — |
| 011 | NOT ESTABLISHED | — | No universal cloud labeling | Neither | — |
| 012 | REJECTED | — | Universal labelled cloud rejected | Neither | — |

Security/destruction (LDR-003/008) attach to actual processing and responsible entity — not blanket SANAD software features. Art. 67 separation (F-07) without mandated separate DB. Art. 47/68 scope per F-08/F-09. T0/T1 health classification uncertain (not all health). No real clinical/health data collected in current PFE.

---

## 6. Final Applicability Summary

**A. Current SANAD application.** The genuinely synthetic, local, non-identifying demonstration data is **outside Loi 2004-63** (Art. 4). The app's SQLite records, Academy progress, surveillance/CAPA aggregates and synthetic notifications involve no real natural person and create no data-protection obligation. **No current app feature should be added solely to satisfy hypothetical hospital processing obligations.** Adding declarations, authorizations, audit logging or ANCS controls to the synthetic app would be legally unnecessary and technically misleading.

**B. External PFE research.** Paper-based instruments (consent forms, pairing keys, T0/T1 responses, SUS/AIM scores) **can involve personal-data processing** (Arts. 4, 27, 66–68; Art. 7 declaration; Art. 67 separation; Art. 45 destruction). These obligations attach to the **responsible research entity**, not to the SANAD app. Controller, institutional relationship and approval status are **not established** — do not assume the student is the controller or that academic approval satisfies data-protection or institutional requirements. Implement via the PFE protocol (separate storage, destruction log, declaration), not via app features.

**C. Hypothetical institutional deployment.** Conditional legal (Arts. 14/15/62–65; UQ-1/2/3), clinical, institutional, hosting (Arts. 50–52) and ANCS (Art. 6 entity) questions must be addressed before real deployment. This is **not current PFE scope** and creates no present obligation.

### 6.1 Quick PFE Reference

| Question | Answer |
|---|---|
| Does the synthetic app need an Art. 7 declaration? | **No** — no real personal data. |
| Do paper research instruments need an Art. 7 declaration? | **Likely yes** — by the responsible entity (controller TBD). |
| Is a separate SQLite DB required by Art. 67? | **No** — logical separation suffices. |
| Are in-app notifications Art. 47 third-party communication? | **No** — internal/recipient access. |
| Does Art. 68 apply to anonymous aggregates/CAPA? | **No** — research publication only. |
| Is ANCS audit required now? | **No** — Art. 6 entity + future deployment only. |
| Should real clinical data be collected in PFE? | **No** — prohibited by scope. |

---

## 7. Source Integrity & Limitations

Loi 2004-63 Arabic verified via **independent JORT archive** (official iort.tn PDF **not** directly retrieved — not upgraded to official verification). Décret-loi 2023-17 from authoritative local text (ANCS PDF retrieval limited). No legal advice, INPDP clarification, ANCS approval, hospital authorization or counsel review claimed. Each conclusion cites originating batch/section. No new legal claims without source.

### 7.1 Batch Traceability

| Batch | Contribution | Reliability |
|---|---|---|
| 05C | Primary-text legal reconstruction baseline | Secondary extracts |
| 05D | Data-protection & ANCS applicability reconstruction | Secondary |
| 05E | Arabic-text reconciliation; 5 corrections; UQ/LDR baseline | Authoritative text (independent) |
| 05F | ANCS scope correction; Art. 67/47/68 precision; 10-op map | Authoritative text + local decree |
| 05G | PFE boundary split; field-by-field classification; matrices A/B | Authoritative text |

### 7.2 Preserved Corrections

- 05D→05E: Art. 3/4 basis, Art. 53 ¶1/¶2 split, Art. 16 new analysis, Scenario B decomposition, LDR-002/005/008 changes.
- 05E→05F: ANCS "hosting/cloud" → "Art. 6 entity"; Art. 63 ¶2 1-month = INPDP decision.
- 05F→05G: Art. 67 separate-DB over-specification removed; Art. 47/68 scope narrowed; current PFE app = outside law.

## 8. Final Recommendation

- **Desk research is complete** for the current PFE scope (05C–05G).
- **No current SANAD implementation requirement is supported** by the research — the synthetic app is outside Loi 2004-63.
- **External paper research** carries current obligations (Arts. 7, 27, 66–68; Art. 67 separation; Art. 45) — implement via PFE protocol, not app features.
- **Remain outside current PFE:** real clinical/health data, hospital hosting, ANCS audit, cross-border transfer.
- **For future confirmation (not desk research):** UQ-1/2/3 via INPDP/counsel/institutional classification.
- **No further broad research batch is justified** absent a material contradiction.
- **Immediate PFE actions (protocol-level, not app):** confirm responsible research entity; file Art. 7 declaration if required; store consent/pairing keys separately from scores (Art. 67); define T1 cutoff and Art. 45 destruction log; restrict any demographics to non-health variables.
- **Do not** add app features, cloud sync, ANCS controls or real clinical capture to the current synthetic prototype.

*End of Consolidated Findings Register — Batches 05C–05G. Practical PFE reference only; not legal certification.*