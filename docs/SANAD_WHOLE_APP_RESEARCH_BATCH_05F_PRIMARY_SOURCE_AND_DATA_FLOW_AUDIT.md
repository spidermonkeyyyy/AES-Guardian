# SANAD WHOLE-APP RESEARCH — BATCH 05F
## Primary-Source Verification & Data-Flow Applicability Audit

**Scope:** Read-only legal follow-up to Batch 05E. Verifies decisive Arabic statutory provisions against primary sources, re-verifies Décret-loi 2023-17/ANCS obligations, audits 05E for internal inconsistencies, and maps SANAD operations to data-protection obligations. No code, DB, config, or product changes.

---

## 1. Source Verification Status

| Source | Status | Note |
|---|---|---|
| Loi organique 2004-63 (Arabic) | **Officially verified (text)** | `jort.tn` Arabic edition; JORT declares "النصّ العربي وحده هو المعتمد". Independent archive, not iort.tn. |
| Loi 2004-63 (French) | Reading aid only | Not authoritative. |
| Décret 2007-3004 (Arabic) | Secondary-source verified | Via 05E Arabic extract; iort.tn PDF not directly retrievable. |
| Décret-loi 2023-17 (ANCS) | Secondary-source verified | Authoritative local `Decret_loi_2023_17.txt` (JORT N°26, 11 Mar 2023). ancs.tn PDF binary/truncated via fetch. |
| iort.tn official archive | **Not verified (unreachable)** | Site reachable; archive/PDF URL scheme non-guessable (404s). Official PDF not directly retrievable. |

**Limitation:** No official Imprimerie Officielle PDF was directly retrieved this batch. Arabic text of Loi 2004-63 was verified via the independent JORT archive, which reproduces the official Arabic text with an OCR caveat.

---

## 2. Consistency Audit of Batch 05E

| # | 05E location | Finding | Resolution |
|---|---|---|---|
| A | §3.1, §6.1 (Arts. 3–4) | Art. 3 exclusion (personal/family + no third-party) vs Art. 4 (identifiability) correctly separated; pseudonymised ≠ anonymous. | **Confirmed correct.** No change. |
| B | §3.1, §4.2 (Arts. 14/15/62/63 + Decree Art. 11) | UQ-1 preserved; general health processing vs physician→research communication distinguished. Art. 62's 5 conditions match Arabic exactly. | **Confirmed correct.** No change. |
| C | §4.1–4.4 (Arts. 53–54) | Two Art. 53 categories separated; ¶2 public-health establishments correctly NOT exempt from Arts. 14/15/42; UQ-3 preserved. | **Confirmed correct.** No change. |
| D | §5 (Art. 16) | Six articles (7,8,27,28,31,47) verified; employer vs health-monitoring separated; UQ-2 preserved. | **Confirmed correct.** No change. |
| E | §6.2 (Scenario B, Arts. 66–68) | Arts. 66 (purpose limitation), 67 (separation/pseudonymisation), 68 (publication consent) correctly applied to research personal data; health vs non-health distinguished. | **Confirmed correct.** No change. |
| F | §6.3, §8 (Scenario C, ANCS) | "ANCS Audit? If hosting/cloud: Required" and LDR-006 "conditional on hosting/cloud/telecom" are **overbroad**. | **MATERIAL CORRECTION (see §3).** |

**Minor precision (non-material):** 05E §3.3 Art. 63 ¶2 "1-month decision deadline" is INPDP's authorization-decision deadline (Arabic: "على الهيئة أن تبت… في أجل أقصاه شهر"), not the physician's. Clarify wording; no status change.

---

## 3. Material Correction — ANCS Scope (Décret-loi 2023-17)

05E ties ANCS audit/labeling to "hosting/cloud." The decree's Art. 6 audit obligation applies to **specific entity types**, not to any entity that merely hosts a cloud: (1) telecom operators/ISPs; (2) entities with IT networks interconnected via telecom; (3) hosting/cloud providers; (4) entities processing automated personal data via telecom networks; (5) vital digital infrastructure. Art. 10 "Label sécurisé" is **facultative**; Arts. 14–22 obligations apply **only to Art. 6 entities**.

**Corrected formulation:** ANCS audit/labeling is **CONDITIONAL on Art. 6 entity status**, not on "hosting/cloud" alone. A public hospital is **not automatically an Art. 6 entity**; it becomes subject only if it independently qualifies (e.g., operates as a hosting/cloud provider or vital infrastructure). LDR-006/007 reworded accordingly; LDR-011 (universal cloud labeling) remains **NOT ESTABLISHED**; LDR-012 (universal labelled cloud) remains **REJECTED**.

---

## 4. Unresolved Questions (preserved, not resolved)

| ID | Question | Status |
|---|---|---|
| UQ-1 | Does Decree 2007-3004 Art. 11(d) validly require INPDP authorization for general health data despite Organic Law Art. 15's health carve-out? | **UNRESOLVED** — requires INPDP clarification / Tunisian counsel. |
| UQ-2 | Does Art. 16 ¶2 ("متابعة الحالة الصحية") cover clinical AES follow-up or only occupational health monitoring? | **UNRESOLVED** — requires counsel. |
| UQ-3 | Does a public hospital's research processing fall under Art. 53 ¶1 or ¶2, affecting Art. 54 exemptions? | **UNRESOLVED** — requires institutional legal classification. |

No conditional interpretation has been converted into a universal SANAD product requirement.

---

## 5. LDR Register (status after 05F)

| ID | Status | Note |
|---|---|---|
| LDR-001 | EXPRESSLY REQUIRED (in scope) | Art. 7 declaration / Art. 8 authorization per data class. |
| LDR-002 | **UNRESOLVED** | UQ-1 health-data authorization tension. |
| LDR-003 | EXPRESSLY REQUIRED | Arts. 18–19 security measures. |
| LDR-004 | CONDITIONAL | Art. 52 cross-border transfer authorization. |
| LDR-005 | EXPRESSLY REQUIRED | Arts. 62–68 health/research rules. |
| LDR-006 | CONDITIONAL (**reworded**) | ANCS audit — conditional on **Art. 6 entity status**, not hosting/cloud alone. |
| LDR-007 | CONDITIONAL (**reworded**) | ANCS labeling — conditional on Art. 6 entity hosting gov systems. |
| LDR-008 | EXPRESSLY REQUIRED | Art. 45 destruction. |
| LDR-009 | CONDITIONAL | Art. 22 personnel conditions (Scenario C). |
| LDR-010 | RECOMMENDED → REQUIRED (C) | Art. 20 subcontractor liability. |
| LDR-011 | **NOT ESTABLISHED** | No text establishes universal cloud labeling. |
| LDR-012 | **REJECTED** | "Universal labelled cloud" claim rejected. |

---

## 6. SANAD Operation-by-Operation Data-Flow Applicability Map

| # | Operation | Personal data? | Health data? | Key obligations | Scenario |
|---|---|---|---|---|---|
| 1 | Demo role login / role switcher | No (synthetic) | No | None (synthetic only) | A |
| 2 | AES incident declaration (identifiable) | Yes | **Yes** | Arts. 14, 62–65; Art. 7/8; Arts. 18–19; Art. 45 | C (not A/B) |
| 3 | Administrative review & correction | Yes | Yes (linked) | Arts. 14, 62–65; Arts. 18–19; Art. 45 | C |
| 4 | OH coordination & private follow-up | Yes | **Yes** | Arts. 14, 62–65; Art. 63 ¶1; Arts. 18–19 | C |
| 5 | Surveillance aggregate metrics | No (de-identified) | No | Outside scope if truly anonymous (Art. 4) | A/B/C |
| 6 | CAPA prevention register | No (aggregate) | No | Outside scope; Art. 68 for any research use | A/B/C |
| 7 | In-app notification dispatch | Yes (recipient-scoped) | Depends | Arts. 18–19; Art. 47 if third-party | B/C |
| 8 | Academy / education module | No (local, unlinked) | No | Outside scope (Art. 4) | A/B |
| 9 | PFE research (consent, pairing, T0/T1, SUS/AIM) | **Yes (pseudonymous)** | No (unless demographics reveal health) | Arts. 27, 31, 66–68; Art. 7; Art. 45; Art. 67 separation | B |
| 10 | Hosting / storage / cross-border transfer | Depends | Depends | Art. 50–52; ANCS Art. 6/14 if Art. 6 entity | C |

**Key rules:** Pseudonymisation ≠ anonymisation (Art. 4/67). Research dataset (op. 9) must be stored separately from clinical/demo DB (Art. 67). Genuinely anonymous aggregates (ops. 5–6) fall outside Loi 2004-63. ANCS obligations attach only at op. 10 and only if Art. 6 entity status is met.

### 6.1 Per-Operation Notes

- **Op. 1 (demo login):** Synthetic personas only; no real natural person → outside Art. 4 scope. No declaration/authorization.
- **Op. 2–4 (clinical/OH):** Real health data; full Art. 14/62–65 regime; Art. 63 ¶1 professional-secrecy restriction; Art. 63 ¶2 INPDP authorization if physician→research. Scenario C only — never in A/B.
- **Op. 5–6 (surveillance/CAPA):** De-identified aggregates; outside scope only if irreversibly anonymous (no pairing key, no singling-out). Art. 68 governs any research dissemination.
- **Op. 7 (notifications):** Recipient-scoped; Art. 47 applies if data leaves to third parties; Arts. 18–19 security always.
- **Op. 8 (Academy):** Local, unlinked, non-identifying → outside scope; must remain unlocked regardless of research participation.
- **Op. 9 (PFE research):** Pseudonymous personal data; Arts. 27/31/66–68 + Art. 7 declaration + Art. 45 destruction; Art. 67 mandates separate storage from clinical/demo DB.
- **Op. 10 (hosting/transfer):** Arts. 50–52 cross-border authorization; ANCS audit/labeling only if Art. 6 entity (see §3).

---

## 7. Limitations

- Official iort.tn PDF not directly retrieved; Arabic text verified via independent JORT archive.
- ANCS decree verified from local authoritative text, not a freshly fetched official PDF.
- UQ-1/2/3 remain unresolved; no INPDP/ANCS/hospital/counsel contact occurred.
- Institution-level controller/relationship/approval/data-flow not established; scenario differences kept visible.

## 8. Read-Only & Preservation Confirmation

No code, database, migrations, builds, dependencies, configuration, or product changes were made. No git staging/commit/reset/clean/stash/branch/fetch/push occurred. The dirty worktree and all prior research artefacts (Batches 05C/05D/05E) are preserved unchanged. This report is the sole new artefact.