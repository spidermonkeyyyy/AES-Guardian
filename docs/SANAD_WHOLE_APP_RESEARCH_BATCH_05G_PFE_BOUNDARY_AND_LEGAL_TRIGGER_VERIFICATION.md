# SANAD WHOLE-APP RESEARCH — BATCH 05G
## PFE Scope Boundary, Data Classification & Legal Trigger Verification

**Research date:** 2026-12-02. Read-only. Baseline: Batches 05C–05F. No code/DB/UI/config/build/git changes; dirty worktree and prior artefacts preserved.

---

## 1. Two Operation Groups (strict separation)

**Group A — Current SANAD PFE (actual):** Offline-first React Native app; SQLite holds **synthetic demonstration data only**; no hospital server/HIS/institutional auth/cloud sync; no real source-patient identifiers. PFE research instruments (consent, pairing keys, T0/T1, SUS/AIM) are **external/paper**, **not stored in SANAD SQLite**. Academy is local, independent, unlinked from AES/care/research.

**Group B — Hypothetical future institutional deployment:** Identifiable AES declarations; clinical follow-up; OH coordination; administrative review/correction; institutional notifications; hosting/subcontracting/cloud/cross-border transfer.

**Rule:** Scenario C obligations are NOT transferred into current PFE requirements without evidence the processing actually occurs.

---

## 2. PFE Research Data — Field-by-Field Classification

| Field | Personal data? | Health data? | Pseudonymisation effect | Status | Provision |
|---|---|---|---|---|---|
| Participant identity/contact | **Yes** (identifiable) | No | N/A (already identified) | Established | Art. 4 |
| Consent records | **Yes** | No | N/A | Established | Arts. 4, 27 |
| Pairing codes/keys | **Yes** (pseudonymous) | Depends on link | **Does NOT anonymise** — still personal | Established | Arts. 4, 67 |
| Professional/demographic vars | **Yes** | **No** (unless reveals health) | Still personal if singling-out possible | Established (health = conditional) | Art. 4 |
| T0/T1 knowledge responses/scores | **Yes** (if attributable) | **Uncertain** — AES knowledge may reveal health status | Still personal while paired | Conditional | Art. 4; UQ-1 if health |
| SUS/AIM responses/scores | **Yes** (if attributable) | **No** (usability, not health) | Still personal while paired | Established | Art. 4 |
| Anonymous aggregate results | **No** (if irreversibly anonymous) | No | N/A | Established (if truly anonymous) | Art. 4 inverse |
| Clinical/health-status info (if collected) | **Yes** | **Yes** | Still personal/health | Conditional — **must NOT be collected in PFE** | Arts. 14, 62–65 |

**Reasoning:** Not every research response is health data (SUS/AIM, demographics are not); not every dataset is non-health (clinical info is). Pseudonymisation never converts personal data to anonymous (Art. 4/67). T0/T1 health classification is the only genuinely uncertain research category.

---

## 3. Article 67 — Separation Requirement (verified)

Arabic: *"يجب أن تجرد المعطيات الشخصية مما من شأنه الدلالة على هوية المعني بالأمر كلما سمحت مقتضيات البحث العلمي بذلك. ويجب تسجيل المعطيات التي تدل على وضعية شخص طبيعي معرف أو قابل للتعريف بصفة منفصلة ولا يقع تجميعها مع المعطيات الخاصة بالشخص إلا إذا كانت ضرورية للبحث."*

- **What must be separated:** identity-indicating data (status of identified/identifiable person).
- **From what:** the person's research data — must be recorded *separately* (بصفة منفصلة) and *not combined* (لا يقع تجميعها) unless necessary for research.
- **Safeguard type:** separation of identifiers + stripping identity elements when research permits. **Not** a mandate for a specific storage technology.
- **Logical separation:** satisfies the text (separate table, separate encrypted/paper form, or separate DB all qualify).
- **Separate SQLite DB required?** **No.** The text requires separation, not a distinct database. A separate DB is *one* acceptable implementation, not a statutory requirement. 05E/05F "separate SQLite database" wording is an over-specification — corrected here.

---

## 4. Articles 7 & 8 — Actual Triggers

| Operation | Art. 7 declaration | Art. 8 authorization | Basis |
|---|---|---|---|
| Current PFE app (synthetic SQLite) | **Not required** — outside Art. 4 | Not required | No real personal data in app |
| PFE paper research instruments | **Required** (student/controller) | Not required (non-health) | Arts. 4, 7; UQ-1 if health |
| Hypothetical clinical/OH (Group B) | Required (unless Art. 54 ¶1 exempt) | Conditional — UQ-1 (health) | Arts. 14/15, 62–63; Decree 11(d) |
| Physician→research health comm. | N/A | **Required** | Art. 63 ¶2; Decree 11(c) |

**UQ-1 preserved:** Organic Law Art. 15 excludes health data from authorization; Decree Art. 11(d) includes it. Not resolved by inference. No declaration/authorization is labelled "universally required" without controller/data/purpose/operation.

---

## 5. Articles 47 & 68 — Exact Scope

**Art. 47:** Prohibits *"إحالة المعطيات الشخصية إلى الغير"* (communication to a third party) without explicit written consent, except public-authority tasks. "الغير" (Art. 6) excludes the data subject, beneficiary, controller and processor (المناول). **Ordinary recipient-scoped in-app notifications do NOT qualify** — internal access and disclosure to the data subject/processor are not third-party communication. Art. 47 is **not triggered** by a notification having a recipient.

**Art. 68:** Prohibits *"نشر"* (publication/dissemination) of personal data processed in scientific research without explicit written consent OR necessity to present results on existing events/phenomena. Applies to **research publication/dissemination of personal data only** — **not** to every aggregate or CAPA register. Truly anonymous aggregates are not personal data → Art. 68 does not apply. CAPA register (aggregate, non-research) is outside Art. 68.

---

## 6. Revised LDR Register

| ID | Status | Operation(s) | Trigger/condition | Applies to | Unresolved |
|---|---|---|---|---|---|
| LDR-001 | EXPRESSLY REQUIRED | PFE paper research; B clinical | Real personal data | A (paper) + B | UQ-1 (health) |
| LDR-002 | **UNRESOLVED** | B health data | Art. 15 vs Decree 11(d) | B | UQ-1 |
| LDR-003 | EXPRESSLY REQUIRED | A paper; B all | Real personal data | A + B | — |
| LDR-004 | CONDITIONAL | B hosting | Cross-border transfer | B | — |
| LDR-005 | EXPRESSLY REQUIRED | A paper research; B health | Research/health data | A + B | — |
| LDR-006 | CONDITIONAL | B hosting | **Art. 6 entity status** | B | — |
| LDR-007 | CONDITIONAL | B gov hosting | Art. 6 entity + gov system | B | — |
| LDR-008 | EXPRESSLY REQUIRED | A paper; B all | Real personal data | A + B | — |
| LDR-009 | CONDITIONAL | B | Art. 22 personnel | B | — |
| LDR-010 | RECOMMENDED→REQUIRED(B) | B subcontracting | Art. 20 | B | — |
| LDR-011 | **NOT ESTABLISHED** | — | No universal cloud labeling | Neither | — |
| LDR-012 | **REJECTED** | — | Universal labelled cloud rejected | Neither | — |

UQ-1/2/3 preserved; no conditional finding converted to universal requirement.

---

## 7. Final Applicability Matrices

### Matrix A — Current SANAD PFE (actual)

| Data/operation | In app? | Personal? | Trigger | Status | Current PFE requirement? |
|---|---|---|---|---|---|
| Synthetic demo records | Yes (SQLite) | No | Outside Art. 4 | Established | **None** |
| Academy progress | Yes (local) | No | Outside Art. 4 | Established | **None** |
| Surveillance/CAPA aggregates | Yes (SQLite) | No (anonymous) | Outside Art. 4 | Established | **None** |
| In-app notifications (synthetic) | Yes | No | Not third-party; no real data | Established | **None** |
| Consent forms (paper) | **No** (external) | Yes | Arts. 4, 27 | Established | **Yes** (Art. 7 declaration) |
| Pairing keys (paper) | **No** (external) | Yes | Arts. 4, 67 | Established | **Yes** (Art. 67 separation) |
| T0/T1, SUS/AIM (paper) | **No** (external) | Yes | Arts. 4, 66–68 | Established/Conditional | **Yes** (research rules) |

**Current PFE app = synthetic only = outside Loi 2004-63.** Only the external paper research instruments create current obligations.

### Matrix B — Hypothetical institutional deployment

| Data/operation | Personal? | Health? | Trigger | Status | Current PFE requirement? |
|---|---|---|---|---|---|
| Identifiable AES declaration | Yes | Yes | Arts. 14, 62–65; 7/8 | Conditional (B) | **No** |
| Clinical/OH follow-up | Yes | Yes | Arts. 14, 62–65; 63 ¶1 | Conditional (B) | **No** |
| Admin review/correction | Yes | Yes | Arts. 14, 62–65 | Conditional (B) | **No** |
| Institutional notifications | Yes | Depends | Art. 47 only if external third party | Conditional (B) | **No** |
| Hosting/cloud/transfer | Depends | Depends | Arts. 50–52; ANCS Art. 6/14 | Conditional (B) | **No** |

---

## 8. Source Integrity

Loi 2004-63 Arabic verified via independent JORT archive (official iort.tn PDF not directly accessed — stated limitation). Décret-loi 2023-17 from authoritative local text. No source described as officially verified where the official document was not directly retrieved. No legal advice; no INPDP/ANCS/hospital/counsel approval claimed.

## 9. Recommendation

The desk-research programme (05C–05G) is **sufficiently complete** to consolidate into a single findings register. The current synthetic PFE is legally outside Loi 2004-63; only external paper research instruments carry current obligations (Arts. 7, 27, 66–68). UQ-1/2/3 are genuine legal questions requiring INPDP/counsel/institutional confirmation — **not** further desk research. **No additional research batch is justified**; move to a consolidated findings register and, if Scenario B is ever pursued, seek written INPDP clarification and Tunisian counsel on UQ-1/2/3.