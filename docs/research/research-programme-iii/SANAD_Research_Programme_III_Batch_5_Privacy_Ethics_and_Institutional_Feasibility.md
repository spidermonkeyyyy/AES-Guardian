# SANAD — RESEARCH PROGRAMME III / BATCH 5
## Privacy, Research Ethics & Institutional Feasibility in Tunisia

**Research date:** 29 November 2026  
**Project:** SANAD — Educational Support, AES Exposure Documentation, Care Orientation, Follow-up and Prevention (`AES-Guardian-phase0.2`)  
**Programme & Batch:** SANAD Research Programme III — Batch 5 of 5 (Privacy, Research Ethics, Data Protection & Institutional Governance)  
**Status:** Research and governance specification only — **no source code, dependencies, database schemas, Android manifests, or application workflows were modified**  
**Delivery target:** [`docs/SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Research_Programme_III_Batch_5_Privacy_Ethics_and_Institutional_Feasibility.md)

---

> [!CAUTION]
> **Legal, Ethical & Scope Non-Transitivity Notice:**
> 1. **No transitive authorisation:** Approval or feasibility for **Scenario 1** (synthetic academic prototype), **Scenario 2** (nursing PFE educational evaluation), or **Scenario 3** (synthetic hospital demonstration) **does NOT authorise** **Scenario 4** (controlled clinical pilot with genuine AES records) or **Scenario 5** (multi-institution production deployment). Each scenario sits under distinct Tunisian statutory, ethical, occupational-health, and technical regimes.
> 2. **Qualified legal guidance:** This report cites primary Tunisian legislation and implementing decrees retrieved and cross-checked during this investigation, while explicitly flagging every provision whose concrete application to a specific hospital, university, or study design **must be verified in writing by qualified Tunisian legal counsel, an institutional Ethics Committee, or the *Instance Nationale de Protection des Données Personnelles* (INPDP)**.
> 3. **Unapproved draft materials:** All French and Arabic participant-information sheets and informed-consent templates in Sections 7 and 8 are **unapproved working drafts** (`PROJET NON VALIDÉ` / `مسودة أولية غير معتمدة`). No researcher names, academic supervisors, ethics committees, or legal authorisation numbers are invented or presumed.
> 4. **Preserved SANAD product identity:** This governance model preserves SANAD's three-pillar structure (Independent Educational Academy; Option A Structured Personal AES Exposure Documentation; Clinician-Directed Confidential Follow-Up), keeps the Academy freely accessible regardless of AES capture or research participation, maintains the strict separation from statutory occupational-accident/HR filing (*Loi n° 94-28* / *Loi n° 95-56*), and bars source-patient registers and automated clinical prescriptions.

---

## Table of Contents

1. [Executive summary](#1-executive-summary)
2. [Research methodology](#2-research-methodology)
3. [Tunisian legal framework and verified article references](#3-tunisian-legal-framework-and-verified-article-references)
4. [SANAD data inventory and classification](#4-sanad-data-inventory-and-classification)
5. [Five-scenario legal and operational analysis](#5-five-scenario-legal-and-operational-analysis)
6. [PFE participant privacy and pseudonymisation plan](#6-pfe-participant-privacy-and-pseudonymisation-plan)
7. [Draft French participant-information and consent framework](#7-draft-french-participant-information-and-consent-framework)
8. [Arabic adaptation requirements](#8-arabic-adaptation-requirements)
9. [Offline-first security recommendations](#9-offline-first-security-recommendations)
10. [Stakeholder and responsibility matrix](#10-stakeholder-and-responsibility-matrix)
11. [Tunisian institutional feasibility analysis](#11-tunisian-institutional-feasibility-analysis)
12. [Risk register](#12-risk-register)
13. [Three governance checklists](#13-three-governance-checklists)
14. [Unresolved legal and institutional questions](#14-unresolved-legal-and-institutional-questions)
15. [Consolidated bibliography with primary-source links](#15-consolidated-bibliography-with-primary-source-links)

---

## 1. Executive summary

SANAD (*AES-Guardian-phase0.2*) is an offline-first React Native Android application prototype built for academic research within a Tunisian nursing *Projet de Fin d'Études* (PFE). Evaluating SANAD ethically and deploying it safely in Tunisia depends on drawing **hard legal, architectural, and institutional boundaries** between five distinct activities that are frequently conflated in student health-informatics projects.

### 1.1 Headline Determinations Across the Five Scenarios

| Scenario | Nature of Data & Activity | Permissible & Feasible for Current PFE? | Controlling Legal / Ethical Gate |
|---|---|---|---|
| **1. Academic prototype development (synthetic data)** | 100% fictional personas (`NURSE-001`..`ADMIN-TECH`), `is_synthetic = 1` records, no patients, no external network | **Yes — Permissible immediately** | Non-clinical disclaimer + code/APK integrity; *Loi organique n° 2004-63* inapplicable to non-personal fictional data |
| **2. PFE usability & educational evaluation with nurses** | Real human participants answering knowledge tests (`N ≈ 40–60`) + SUS/AIM scales; **zero real AES exposures recorded** | **Feasible within PFE subject to prior approvals** | ISSI Comité PFE validation, Hospital DG / DRS *autorisation d'accès au terrain*, written free & informed consent, CEI/ethics confirmation, Art. 66–68 & Art. 27/31/32 compliance |
| **3. Synthetic-data demonstration in a hospital** | Software demo on hospital premises using fictional records only (`demo:phase3:synthetic-care`) | **Feasible with local administrative sign-off** | Hospital Director / Ward *Surveillant* permission, IT & photography rules; **triggers Scenario 2 research rules** if staff reactions are systematically recorded for thesis analysis |
| **4. Controlled single-hospital pilot (real AES data)** | Genuine nurse blood/fluid exposure records, `care_plans`, serological milestones, `clinician_private_note` | **NO — Blocked beyond current PFE scope** | Employer/controller designation, **prior INPDP authorisation / declaration** (*Art. 7, 15, 62, 63, 65*), **Art. 254 Penal Code** secrecy, SQLCipher encryption at rest, real OS/SSO authentication replacing demo picker, *Médecin du Travail* ownership |
| **5. Multi-institution national/regional deployment** | Cross-hospital coordination, central/federated hosting, public health IT integration | **NO — Long-term institutional programme only** | Inter-hospital conventions, *Décret-loi n° 2023-17* (**ANCS**) security audits, MoH/MESRS governance, Tunisian sovereign hosting, lifecycle maintenance |

### 1.2 Core Verified Findings

1. **Primary Data-Protection Regime Remains Law No. 2004-63:** Although a 2018 reform bill stalled and a new parliamentary proposal (**Proposition de loi organique n° 095/2025**, tabled 14 July 2025) is under parliamentary examination alongside INPDP member-mandate governance constraints, **Organic Law No. 2004-63 of 27 July 2004** and its implementing decrees (**Decree No. 2007-3003** and **Decree No. 2007-3004 of 27 November 2007**) remain the legally enforceable framework in force in Tunisia.
2. **Audit Correction to Earlier Programme Simplifications:** Primary statutory inspection corrects several common oversimplifications:
   - **Article 62** does *not* make explicit consent the sole legal basis for health-data processing; it defines **five distinct permissible grounds** (consent; legal/regulatory obligation; public health protection including disease research; preventive/diagnostic/care/monitoring interest of the person; scientific research in health).
   - **Article 14** imposes a general prohibition on processing sensitive categories (including health as governed by Section II) but **does not textually mandate SQLite/AES-256 encryption by name**; encryption at rest is a **prudent technical control** required in real clinical pilots to meet **Articles 18–20** ("all necessary precautions") and **Article 65** (INPDP-imposed safeguards), rather than a literal statutory phrase in Art. 14, and is excessive for a synthetic-only prototype.
   - **Article 54** covers judicial and criminal-prosecution exemptions (not general cloud rules — cross-border transfers are governed by **Articles 50–52**).
   - Tunisia reviews health research through the **CNEM** (*Comité National d'Éthique Médicale*, established 1995) and institutional/faculty ethics committees (**CEI / CEBM**, e.g. Monastir `CEFMM`, Institut Pasteur `CEBM`), **not** French *Comités de Protection des Personnes* (**CPP**).
3. **Repository Readiness vs. Real-Clinical Gaps (Verified in Code):**
   - **Verified privacy assets already built:** `AesGuardianDatabase.ts` blocks arbitrary `source_context_ref` inputs (`L936–938`), separates `clinician_private_note` from nurse SQL queries (`L1256–1281`), isolates `tech_admin` from clinical views (`boundaries.ts` `L113–117`), avoids background push-notification leakage (`care.reminder.*` in `localization/index.ts` `L1132–1136`), disables Android auto-backup (`android:allowBackup="false"` in `AndroidManifest.xml`), and performs zero live network transmissions in `src/`.
   - **Verified critical gaps blocking real-data use:** `DatabaseService.ts` opens **unencrypted SQLite** (`L53–61`), `boundaries.ts` and `DemoAccountPickerScreen.tsx` implement **password-free demo persona switching** (`L4`, `L30`), `package.json` includes unused **`@supabase/supabase-js` (`^2.49.1`, `L23`)**, `AndroidManifest.xml` keeps **`INTERNET` permission**, **`android:usesCleartextTraffic="true"`**, and **lacks `android:supportsRtl="true"`**, `android/app/build.gradle` sets **`minifyEnabled false` (`L20`)**, and `MainActivity.java` lacks **`FLAG_SECURE`** screenshot protection.
4. **Safe Low-Budget PFE Path:** The PFE should strictly limit runtime usage to **synthetic data + unlocked educational Academy**, keep **pre/post knowledge questionnaires (`25–30` items) and usability scales (`SUS + AIM`) structurally separated using opaque pseudonymous participant codes**, avoid storing real nurses' occupational AES records in the app during the academic project, and document all unresolved institutional/INPDP questions transparently as formal governance deliverables.

---

## 2. Research methodology

### 2.1 Search Strategy & Source Hierarchy

Investigations were executed in **French** (primary Tunisian statutory language), **Modern Standard Arabic** (terminology and participant documentation), and **English** (repository inspection and international bioethics standards). Evidence was weighted according to the strict authoritative hierarchy mandated for Research Programme III Batch 5:

| Priority Rank | Authority Class | Primary Sources Consulted / Verified |
|---|---|---|
| **1** | Tunisian legislation in the *JORT* | *Loi organique n° 2004-63* (27 July 2004), *Loi n° 96-62* / *Code du travail* Art. 153–155, *Loi n° 94-28*, *Loi n° 95-56*, *Loi n° 88-95* (2 Aug 1988), *Code pénal* Art. 254, *Décret-loi n° 2023-17* (11 Mar 2023) |
| **2** | Official Tunisian portals & decrees | `legislation-securite.tn`, `jurisitetunisie.com`, `mtc.gov.tn`, `ins.tn`, `jort.tn`, `social.gov.tn`, *Décret n° 2007-3003*, *Décret n° 2007-3004*, *Décret n° 2000-1985*, *Décret n° 93-1155*, *Décret n° 88-1981*, *Décret n° 90-1401* |
| **3** | Tunisian Data Protection Authority (INPDP) | `inpdp` rules and filing structure under *Décret n° 2007-3004* & Law 2004-63 declaration/authorisation workflow |
| **4** | Tunisian Ministry of Health & OH bodies | *Institut de Santé et de Sécurité au Travail* (`isst.nat.tn`), `social.gov.tn`, *Arrêté du 21 juillet 2009* |
| **5** | Public-health & healthcare authorities | `archives.nat.tn`, *Direction Régionale de la Santé* (DRS) & CHU hospital authorisation circuits |
| **6** | Tunisian university & research-ethics bodies | **CNEM** (1995), Faculty Ethics Committees (`fmm-rnu.tn` — CEFMM), Institut Pasteur de Tunis (`pasteur.tn` — CEBM), ISSI PFE field-authorisation conventions |
| **7** | Institutional policies & legislative reform trackers | *Proposition de loi organique n° 095/2025* (14 July 2025), legal counsel analyses (`bkassocies.tn`, `elair-avocat.com`) |
| **8** | International research-ethics standards | **WMA Declaration of Helsinki** (75th General Assembly, **October 2024 revision**, `wma.net`), **CIOMS / WHO** *International Ethical Guidelines for Health-related Research Involving Humans* (**2016**, `cioms.ch`) |
| **9** | Repository code & specification baseline (direct read) | `src/core/*`, `src/features/aes-guardian/*`, `src/localization/index.ts`, `android/*`, `package.json`, prior SANAD Batch 1–4 deliverables |

### 2.2 Verification Protocol Applied to Every Legal Claim

Every statutory claim in Section 3 explicitly records:
1. Exact statute, decree, or authoritative document;
2. Verified article number;
3. Official / authoritative source verified during this session (`29 November 2026`);
4. Promulgation date, *JORT* publication reference (where verified), and current amendment status;
5. Verbatim or carefully qualified interpretation (never substituting secondary paraphrasing when primary wording was verified);
6. Concrete operational applicability to SANAD across Pillars 1–3 and Scenarios 1–5;
7. Explicit flag stating where authoritative confirmation by Tunisian legal counsel, INPDP, an ethics committee, or the host institution is still required.

### 2.3 Repository Inspection Scope (Read-Only)

Direct read-only code inspection confirmed the exact current technical state of `AES-Guardian-phase0.2` across:
- **Database & Schema:** [`DatabaseService.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/DatabaseService.ts#L53-L61), [`AesGuardianDatabase.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts#L110-L1205) (`CURRENT_SCHEMA_VERSION = 12`, Migrations 1–12, `source_context_ref` rejection `L936–938`, nurse/clinician `care_plans` projection isolation `L1251–1313`, synthetic seed `L5511–5575`, `resetDemoScenario` `L5601–5669`), and [`types.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/types.ts#L7-L309).
- **Access Control & Audit:** [`boundaries.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/auth/boundaries.ts#L4-L118) and [`AuditLogger.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/audit/AuditLogger.ts#L1-L76).
- **UI, Onboarding & Privacy Notices:** [`AccessScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/AccessScreen.tsx#L1-L97), [`PrototypeDisclaimerScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/PrototypeDisclaimerScreen.tsx#L1-L190), [`DemoAccountPickerScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/DemoAccountPickerScreen.tsx#L1-L100), [`NurseIncidentCaptureScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx#L138-L362), [`PersonalCareScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/PersonalCareScreen.tsx#L46-L245), [`ClinicianCarePlanScreens.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx#L1-L455), [`AesGuardianProfileScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/AesGuardianProfileScreen.tsx#L1-L142), [`HelpGlossaryScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/HelpGlossaryScreen.tsx#L1-L100), [`NotificationCentreScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/NotificationCentreScreen.tsx#L1-L95), [`onboardingStorage.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/utils/onboardingStorage.ts#L1-L82), [`care-follow-up-reminders.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/care-follow-up-reminders.ts#L1-L49), and [`src/localization/index.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts#L24-L3974).
- **Android Packaging & Dependencies:** [`package.json`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/package.json#L1-L56), [`AndroidManifest.xml`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/src/main/AndroidManifest.xml#L1-L26), [`android/app/build.gradle`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/build.gradle#L10-L36), [`SanadSecureRandomModule.java`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/src/main/java/com/sanad/SanadSecureRandomModule.java#L1-L37), and [`MainActivity.java`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/src/main/java/com/sanad/MainActivity.java#L1-L19).

---

## 3. Tunisian legal framework and verified article references

### 3.1 Personal Data Protection — Organic Law No. 2004-63 & Current Reform Status

**Binding statute:** *Loi organique n° 2004-63 du 27 juillet 2004 portant sur la protection des données à caractère personnel* (verified via `legislation-securite.tn`, `jurisitetunisie.com`, `mtc.gov.tn`, `ins.tn`).  
**Current amendment status (verified November 2026):** Although a 2018 draft organic law was never enacted and a comprehensive reform bill (**Proposition de loi organique n° 095/2025**, 132 articles tabled by 17 deputies on **14 July 2025** proposing a DPO requirement, 72-hour breach notification, Convention 108+/GDPR alignment, and administrative fines of 3,000–200,000 DT) is under examination at the *Assemblée des représentants du peuple* (ARP), **Law No. 2004-63 remains the legally binding statute in force**, alongside practical governance delays noted around expired mandates within the INPDP (`elair-avocat.com`). **Any hospital pilot or post-PFE deployment must check ARP enactment status of Bill 095/2025 before launch.**

| Law & Article | Official Source & Promulgation | Verified Wording / Qualified Legal Meaning | Applicability to SANAD (Pillars & Scenarios) | Legal / Institutional Confirmation Required? |
|---|---|---|---|---|
| **Loi organique n° 2004-63 — Art. 3** | *JORT* / `legislation-securite.tn` (27 Jul 2004) | *« La présente loi ne s'applique pas au traitement des données à caractère personnel ayant des finalités ne dépassant pas l'usage personnel ou familial à condition de ne pas les transmettre aux tiers. »* | Does **not** exempt a university PFE study (Scenario 2) or institutional hospital deployment (Scenarios 4–5), because data are collected by a researcher or institution beyond private domestic use. Only strictly private individual self-logging never shared with any third party would fall near Art. 3 — and **must not** be assumed for a nurse using a workplace/research app. | Yes — confirm whether personal self-notes ever leave personal sphere |
| **Loi organique n° 2004-63 — Art. 4** | *JORT* / `legislation-securite.tn` (27 Jul 2004) | Defines *données à caractère personnel* as *« toutes les informations quelle que soit leur origine ou leur forme et qui permettent directement ou indirectement d'identifier une personne physique ou la rendent identifiable... »* | **Critical for PFE & AES records:** A nurse AES log with ward + date/time + exposure mechanism, OR a PFE research file with pseudonymous code + narrow demographic strata (e.g., age/ward/seniority) in a small hospital cohort, can render an individual **indirectly identifiable** and therefore counts as **personal data**. Purely fictional synthetic data (`is_synthetic = 1`) with no real person behind them are *not* personal data. | Yes — institutional check on re-identification risk in small ward cohorts |
| **Loi organique n° 2004-63 — Art. 6** | *JORT* / `legislation-securite.tn` / `ictpolicyafrica.org` (27 Jul 2004) | Broadly defines *traitement* to include automated or manual collection, recording, retention, modification, consultation, transmission, distribution, or destruction. | Covers even local offline SQLite writes, paper pre/post questionnaires, Excel/SPSS exports, and manual linkage tables when personal data are present. | No (definition is settled); scope depends on Art. 4 |
| **Loi organique n° 2004-63 — Art. 7 & Art. 8** | *JORT* / `jurisitetunisie.com` / `dpo-consulting.com` (27 Jul 2004) | **Art. 7:** Any personal-data processing is subject to **prior declaration** (*déclaration préalable*) to the **INPDP** via receipt-bearing written filing; silence for **1 month** constitutes tacit acceptance unless opposed. **Art. 8:** Lists mandatory contents of declarations/authorisation dossiers (controller identity, purposes, data categories, recipients, retention duration/location, security measures). | **Not triggered** by Scenario 1 or Scenario 3 (100% fictional data). **Potentially triggered** by Scenario 2 *if* PFE research datasets retain directly or indirectly identifiable participant data (unless university/hospital institutional umbrella covers non-sensitive anonymous/de-identified survey work — must confirm with university/INPDP!). **Mandatory gate** for Scenario 4–5 real AES records (subject to stricter Art. 15 / Art. 63 authorisation rules). | **Yes — Mandatory verification** with ISSI/university legal officer & INPDP for Scenario 2 and 4 |
| **Loi organique n° 2004-63 — Art. 14 & Art. 15** | *JORT* / `legislation-securite.tn` / `novahoster.tn` / `ziwaryx.com` (27 Jul 2004) | **Art. 14:** Prohibits processing sensitive data (racial/genetic origin, beliefs, union membership, health-related data except under statutory regimes). **Art. 15:** Establishes the **prior express authorisation** (*autorisation préalable*) regime before the INPDP for sensitive categories/designated processing; unlike Art. 7, **INPDP silence constitutes refusal** (qualified via procedural commentary). | **Clarification:** Art. 14 classifies health status data as strictly regulated; **it does NOT mention SQLite encryption by name**. For Scenario 4–5 (real AES exposure & serological follow-up), formal **prior INPDP authorisation** under Art. 15 / Art. 62–65 (not mere Art. 7 declaration) must be evaluated with legal counsel before any hospital deployment. | **Yes — Mandatory** before Scenario 4 |
| **Loi organique n° 2004-63 — Art. 18–20** | *JORT* / `legislation-securite.tn` (27 Jul 2004) | Controller (*responsable du traitement*) and any processor (*sous-traitant*) must implement **all necessary technical and organisational precautions** to guarantee security and prevent unauthorised reading, copying, alteration, or destruction, including written/bound processor controls. | Statutory root for technical security obligations in Scenarios 2 (if personal data exist), 4, and 5. Leaves specific ciphers (e.g., SQLCipher AES-256, Keystore) to engineering practice and INPDP conditions under Art. 65. | Institutional IT / DPO interpretation |
| **Loi organique n° 2004-63 — Art. 23** | *JORT* / `bkassocies.tn` (27 Jul 2004) | *(Qualified note: distinct from Art. 77–81 governing INPDP members' secrecy).* Imposes an ongoing **duty of confidentiality** on the controller, processor (*sous-traitant*), and all agents/staff handling personal data, **persisting even after cessation of functions or end of processing**, barring written consent or statutory authorisation. | Directly binds PFE student researchers, academic supervisors (handling raw data), hospital OH clinicians, and IT/technical administrators (`tech_admin` must remain barred from clinical tables, matching [`boundaries.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/auth/boundaries.ts#L113-L117)). | Confirmed legal duty once real data exist |
| **Loi organique n° 2004-63 — Art. 24 & Art. 26** | *JORT* / `jurisitetunisie.com` / `legislation-securite.tn` (27 Jul 2004) | Governs obligations upon **cessation of activity** of a controller/processor (`Art. 24`) and allows data subjects, heirs, interested parties, or prosecutors to petition INPDP for protective conservation or destruction orders (`Art. 26`). | Relevant if a PFE researcher graduates or an institutional pilot concludes/terminates: SANAD pilot agreements must define data handover to the hospital OH service or certified destruction rather than abandonment on a student device. | Yes — PFE closeout & pilot exit clause |
| **Loi organique n° 2004-63 — Art. 27, 29, 30** | *JORT* / `legislation-securite.tn` (27 Jul 2004) | **Art. 27:** Requires **express and written consent** (*consentement exprès et écrit*) outside statutory exceptions; **retractable at any time**. **Art. 29:** Consent is not required when: (1) manifest interest of person & contact impossible, (2) disproportionate effort, or (3) **processing is provided by law or a convention to which the person is a party**. **Art. 30:** Consent for one specific purpose/form **never extends** to other purposes/forms. | **Vital Nuance:** In **Scenario 2** (PFE study), express written consent (`Art. 27`) is required, and **Art. 30** strictly prohibits reusing Academy/PFE consent for clinical tracking or vice versa. In **Scenario 4**, legal counsel must examine whether occupational-health records operate under **Art. 29(3)** / **Art. 62(2)(4)** statutory duties (*Code du travail*) or require supplemental consent, without assuming consent alone makes non-compliant processing lawful. | **Yes — Legal counsel** for Scenario 4; **CEI / Supervisor** for Scenario 2 |
| **Loi organique n° 2004-63 — Art. 31 & Art. 32** | *JORT* / `legislation-securite.tn` / `ins.tn` (27 Jul 2004) | **Art. 31:** Prior written notice must specify: (1) nature of data, (2) purposes, (3) mandatory vs optional answers, (4) consequences of non-response, (5) controller identity, (6) rights of access & withdrawal. **Art. 32:** Right of access, copy, rectification, modification, completion, and erasure of unlawful/inaccurate data. | Directly structured into **Section 7 (Draft French Notice & Consent Form)** for Scenario 2. Crucially requires operational withdrawal/deletion mechanics up to final thesis anonymisation. | Confirmed framework; operationalised in Section 7 |
| **Loi organique n° 2004-63 — Art. 45 & Art. 47** | *JORT* (verified Part 1 / `legislation-securite.tn`) (27 Jul 2004) | **Art. 45:** Procedures for destruction/deletion of personal data with formal written record (*procès-verbal*). **Art. 47:** Communication to third parties requires written consent unless permitted by law. | Requires documented destruction of any Scenario 2 link keys / raw PFE questionnaires after the defined retention window, and strictly blocks sharing nurse research scores or AES details with hospital managers/HR. | Yes — institutional archiving rule confirmation |
| **Loi organique n° 2004-63 — Art. 50, 51, 52** | *JORT* / `legislation-securite.tn` / `jurisitetunisie.com` (27 Jul 2004) | **Art. 50:** Absolute ban on foreign communication/transfer that may harm Tunisia's public security or vital interests. **Art. 51:** Transfer permitted only if destination country provides an **adequate level of protection**. **Art. 52:** Requires **prior INPDP authorisation** (1-month decision period). | **Important qualification:** Cloud hosting or foreign SaaS transfers are **not per se "impossible under any law"**; rather, transferring personal/health data outside Tunisia without meeting Art. 50–52 (adequacy + prior INPDP authorisation) is **illegal and criminally sanctioned (Art. 86)**. Keeping SANAD **100% offline / Tunisian-hosted** avoids this gate entirely for Scenarios 1–3 and mitigates risk in Scenario 4. | **Yes — Legal & INPDP** if any foreign cloud/Supabase sync is ever proposed |
| **Loi organique n° 2004-63 — Art. 54** | *JORT* / `nawaat.org` / primary structure (27 Jul 2004) | Exempts specific judicial, criminal-investigation, and prosecutorial processing (under Art. 53) from ordinary declaration/consent formalities. | **Clarification:** Art. 54 does **NOT** create a general research exemption or cloud rule for SANAD. SANAD must rely on Art. 62–68, not Art. 54. | No (non-applicable judicial exemption) |
| **Loi organique n° 2004-63 — Art. 62** *(Section II — Health Data)* | *JORT* / `jurisitetunisie.com` / `mtc.gov.tn` (27 Jul 2004) | Without prejudice to Art. 14, personal health data may be processed **only** in 5 cases: (1) consent of person/heirs/guardian (Art. 28 if minor); (2) necessity for obligations/purposes prescribed by law/regulations; (3) public health development/protection including medical disease research; (4) treatment manifestly beneficial to health or indispensable for prevention, diagnosis, care, or health monitoring; (5) scientific research in the health field. | **Core legal anchor for Pillars 2–3 in Scenarios 4–5:** Genuine nurse AES exposure follow-up engages health data (`Art. 62`). Scenario 2 **does NOT record real AES health events** in SANAD, and uses **Art. 62(5) + Art. 66–68** *if* educational survey covariates ever cross into personal health status (which SANAD's PFE questionnaire intentionally avoids by testing *knowledge*, not clinical serology). | **Yes — Legal counsel & INPDP** before Scenario 4 |
| **Loi organique n° 2004-63 — Art. 63** *(Section II — Health Data)* | *JORT* / `mtc.gov.tn` / `jurisitetunisie.com` (27 Jul 2004) | **Para. 1 (verbatim verified):** *« Le traitement des données à caractère personnel relatives à la santé ne peut être mis en œuvre que par des médecins ou des personnes soumises, en raison de leur fonction, à l'obligation de garder le secret professionnel. »* **Para. 2:** Physicians may communicate health data in their possession for medical scientific research upon formal request and **prior INPDP authorisation**. | **Decisive architectural rule:** Real AES clinical care plans, `clinician_private_note`, and follow-up serology tracking in Scenarios 4–5 **cannot** be operated by non-secrecy student developers, HR reviewers (`admin_reviewer`), or `tech_admin`. They require the *Médecin du Travail* or bound medical personnel, and any reuse of hospital AES files for research requires formal request + **INPDP prior authorisation**. | **Yes — Mandatory institutional & INPDP confirmation** |
| **Loi organique n° 2004-63 — Art. 64 & Art. 65** | *JORT* / `mtc.gov.tn` / `legislation-securite.tn` (27 Jul 2004) | **Art. 64 (verbatim verified):** *« Le traitement ne peut dépasser la durée nécessaire pour la réalisation du but pour lequel il est effectué. »* **Art. 65:** Authorises INPDP, when granting health-data authorisation, to prescribe specific technical precautions/security measures and to forbid dissemination of health data. | Drives strict retention expiry for Scenario 2 research keys (`Art. 64`), and makes technical hardening (SQLCipher, RBAC, audit logging) subject to any INPDP-prescribed conditions in Scenario 4 (`Art. 65`). | Yes — retention schedule & INPDP authorisation terms |
| **Loi organique n° 2004-63 — Art. 66, 67, 68** *(Scientific Research)* | *JORT* / `mtc.gov.tn` / `ordremedecins-centre.org.tn` (27 Jul 2004) | **Art. 66 (verbatim):** Research data may **only** be processed/used for scientific research. **Art. 67 (verbatim):** Must **not** contain identity-revealing elements when research requirements permit; identifiable status data must be **recorded separately** and combined only if necessary. **Art. 68 (verbatim):** Public dissemination requires express written consent **or** strict necessity for presenting research results. | **Backbone of Scenario 2 PFE design (Section 6):** Requires strict separation between PFE pre/post research tables and ordinary Academy/AES records; mandates pseudonymisation/non-identifiable coding (`Art. 67`), forbids secondary administrative/employer use (`Art. 66`), and limits thesis reporting to **aggregated statistics** (`Art. 68`). | Confirmed statutory research baseline |
| **Loi organique n° 2004-63 — Art. 86–90** *(Sanctions)* | *JORT* / `ins.tn` / `legislation-securite.tn` (27 Jul 2004) | **Art. 86:** 2–5 yrs prison + 5,000–50,000 DT (Art. 50 illegal foreign transfer, attempt punishable). **Art. 87:** 2 yrs + 10,000 DT (Art. 14(1), 27(1), 63(1) unauthorised sensitive/health processing or missing consent). **Art. 88:** 1 yr + 10,000 DT (coerced/fraudulent consent). **Art. 89:** 1 yr + 5,000 DT (profit/harmful disclosure). **Art. 90:** 1 yr + 5,000 DT (processing without Art. 7 declaration / Art. 15 authorisation, or unlawful health-data disclosure). | Demonstrates why **unauthorised Scenario 4 clinical deployment** ("just testing the app on a real ward") carries serious **criminal liability** for individuals and controllers, not merely academic critique. | Legal counsel risk warning |
| **Décrets n° 2007-3003 & n° 2007-3004** | *JORT n° 96* (30 Nov 2007, pp. 4039–4041) / `legislation-securite.tn` / `ilo.org` | Operationalise INPDP governance (`2007-3003`) and establish paper/electronic forms, identity/criminal-record dossier requirements, hearing/withdrawal procedures for **prior declarations & authorisation requests** (`2007-3004`). | Operational manual for filing any Scenario 2 (if required) or Scenario 4 INPDP dossier. | Institutional legal team to check current INPDP filing portal/receipt status |

---

### 3.2 Medical Secrecy, Occupational Health, Compensation, Archives & Cybersecurity Texts

| Law / Decree | Official Source & Date | Verified Key Provisions | SANAD Applicability & Boundaries | Institutional Confirmation Required? |
|---|---|---|---|---|
| **Code pénal tunisien — Art. 254** | Official Penal Code / Tunisian legal portals | Criminalises revealing confidential secrets entrusted by status or profession (**6 months imprisonment + 120 DT fine**), outside cases where law requires or permits disclosure. | Applies independently of Law 2004-63 to physicians, nurses, and medical auxiliaries handling genuine exposure/serology facts in Scenarios 4–5. | Settled law |
| **Décret n° 93-1155** *(Code de déontologie médicale)* | *JORT* (17 May 1993) | Obliges physicians to preserve medical secrecy and **ensure auxiliary personnel respect professional confidentiality**. | Supports strict clinician ownership of `care_plans` and `clinician_private_note` in Scenario 4 (`Médecin du Travail`). | Confirmed medical rule |
| **Code du travail — Art. 153–155** (*Loi n° 96-62*) & **Décret n° 2000-1985** & **Arrêté du 21 juillet 2009** | *JORT n° 76* (22 Sep 2000, pp. 2250–2253) / `isst.nat.tn` / `social.gov.tn` | Mandates preventive occupational-health services (`>= 500` staff autonomous, `< 500` autonomous or *groupement*), individual occupational medical dossier + *fiche de surveillance médicale spéciale*, **minimum 10-year retention post-departure** (longer for long-latency diseases), locked storage, and **employer receives ONLY fitness/aptitude opinion (`fiche d'aptitude`) — NEVER clinical diagnosis or serology**. | Explains *why* SANAD separates clinical follow-up (`oh_professional`) from HR/admin review (`admin_reviewer`), requires locked security before clinical piloting, and prohibits exposing private clinical notes to management. Also highlights a multi-hospital challenge in Scenario 5 (`< 500` establishments use external *groupements*). | **Yes — Hospital OH & Legal** for retention sync in Scenario 4 |
| **Loi n° 94-28** (21 Feb 1994) & **Loi n° 95-56** (28 Jun 1995) | `justice.gov.tn` / `social.gov.tn` | Statutory regimes governing formal compensation and declaration of occupational accidents and diseases in the private (`94-28`, CNAM) and public (`95-56`) sectors (strict 24–48h employer/statutory reporting workflows). | **Hard Option A Boundary:** SANAD exposure records (`nurse_incidents`) do **NOT** constitute legal AT/MP filings. Every screen/consent form must warn exposed staff not to delay official paper/CNAM/HR channels. | Hospital HR / OH workflow verification |
| **Loi n° 88-95** (2 Aug 1988, **Art. 4, 16**) & **Décret n° 88-1981** (13 Dec 1988) | *Archives Nationales* (`archives.nat.tn`) / `legislation-securite.tn` | Public hospital medical dossiers are inalienable/imprescriptible public archives (**Art. 4**); records containing individual medical data carry a **100-year communication restriction from date of birth** (**Art. 16**); formal sorting/elimination calendars required (**Décret 88-1981**). | Directly conflicts with casual "delete whenever you want" mobile prototypes if SANAD were ever used as an official public hospital dossier in Scenarios 4–5. Scenario 4 must clarify whether SANAD is purely a personal temporary aid or integrated into hospital public-archive retention schedules. | **Yes — Crucial unresolved question** for Scenario 4 |
| **Décret-loi n° 2023-17** (11 Mar 2023) *(Cybersécurité)* | `legislation-securite.tn` / `its-box.com` | Establishes the **ANCS** (*Agence Nationale de la Cybersécurité*, replacing ANSI) with mandatory information-system security audits and crisis governance for critical/public infrastructure operators. | Does not govern an offline student PFE APK (`Scenario 1–2`), but **Scenario 4–5 hospital IT deployments** connected to CHU infrastructure may fall under public-sector ANCS audit rules. | **Yes — Hospital IT / ANCS** for Scenario 4–5 |

---

### 3.3 Research Ethics Ecosystem (Tunisian & International)

| Authority / Standard | Scope & Verified Institutional Reality | Application to SANAD Scenario 2 (PFE) vs Scenario 4 |
|---|---|---|
| **Décret n° 90-1401** (3 Sep 1990) & **CNEM** (1995) | National regulatory framing for biomedical experimentation (`90-1401`) and **CNEM** (*Comité National d'Éthique Médicale*, est. 1995, `leaders.com.tn`) providing national ethical norms. | Scenario 2 is an educational intervention (non-clinical/non-pharmacological), not biomedical drug experimentation, yet adheres to Tunisian bioethical principles (dignity, non-coercion, confidentiality). |
| **Institutional / Faculty Ethics Committees (`CEI` / `CEBM`)** | Tunisian faculties of medicine & institutes run registered IRBs — e.g. **CEFMM** (Monastir, `fmm-rnu.tn`, Belmont/Helsinki/OHRP alignment) and **CEBM** (Institut Pasteur de Tunis, `pasteur.tn`). | **Do NOT invent an IRB name.** Student/supervisor must verify whether their **ISSI** routes PFE human-participant studies through its *Comité PFE / Conseil Scientifique* alone OR requires an affiliated university **CEI** clearance. |
| **ISSI — Hospital Field Authorisation Circuit** | Verified Tunisian ISSI nursing PFE pathway (`issig.tn`, `upsat.tn`): (1) Supervisor & ISSI *Comité PFE* pedagogical approval; (2) Official ISSI *note d'appui* + summary protocol + questionnaire/consent instruments; (3) **DRS** (*Direction Régionale de la Santé*) for primary/district care OR Hospital **Bureau d'Ordre / Direction Générale** (CHU / Regional Hospital); (4) Courtesy operational sign-off by *Médecin Chef de Pôle*, *Surveillant Général*, and ward *Surveillants*. | **Mandatory prerequisite before Scenario 2 recruitment** inside any Tunisian public healthcare facility, regardless of whether data are collected via paper or offline device. |
| **WMA Declaration of Helsinki (October 2024 revision)** | Adopted at 75th WMA General Assembly (Helsinki, **October 2024**, `wma.net`): explicitly expands scope to **research involving identifiable human material or data**, requires RECs to scrutinise privacy, cybersecurity/e-consent risks, and expanded/secondary consent. | Governs Scenario 2 questionnaire protocol and requires explicit data-protection scrutiny in the ethics dossier, even where no biospecimens are collected. |
| **CIOMS / WHO International Ethical Guidelines (2016)** | 4th ed. (`cioms.ch`): emphasises social/scientific value (**Guideline 1**), **non-coercion / protection of subordinate healthcare workers & students** in hierarchical relationships (**Guidelines 4, 9, 15**), privacy governance for health-related records, and low-resource feasibility. | Directly shapes Scenario 2 non-coercive recruitment rules (ward *surveillants* and clinical instructors must **never** coerce nurses/students to join). |

---

### 3.4 Audit Clarifications Against Prior SANAD Programme Notes

| Topic | Earlier Programme Note (`Batch 1` / `Batch 2`) | Verified Primary Legal Clarification (Batch 5 Audit) |
|---|---|---|
| **Art. 14 vs Encryption** | Phase II Batch 1 (`L326`) stated *"Article 14 (Sensitive data): All exposure data must be encrypted at rest."* | **Refinement:** Article 14 classifies sensitive personal data subject to prohibition/statutory exemptions. **No statute literally names "AES-256 SQLite encryption at rest."** Encryption at rest is an **essential technical best practice** satisfying **Art. 18–20** security precautions and **Art. 65** INPDP conditions for Scenarios 4–5, not a literal clause of Art. 14. |
| **Health Data Consent Exclusivity** | Phase II Batch 1 (`L325`) summarised Law 2004-63 as requiring explicit consent/vital interest/research. | **Refinement:** **Article 62** lists **five distinct statutory bases** including legal obligation (`62(2)`), public health (`62(3)`), and preventive/diagnostic/care/monitoring interest (`62(4)`). Consent (`62(1)`) is mandatory for PFE research without exemption, **but** consent alone does not waive **Art. 63** (physician/secrecy requirement) or **Art. 15** INPDP authorisation. |
| **French `CPP` vs Tunisian `CEI`** | Programme III Batch 2 (`L1035`) parenthetically mentioned `formal ethics committee (CPP)`. | **Correction:** *CPP* (*Comité de Protection des Personnes*) is a French legal body (`Code de la santé publique`). Tunisia uses **institutional/faculty *Comités d'Éthique* (`CEI` / `CEBM`)**, the **CNEM**, and ISSI *Comités PFE*. |
| **Pseudonymous Code Status** | Programme III Batch 2 (`L1006`) termed a self-generated code *"anonymous if the generation rule is not stored"*. | **Legal Caution:** Under **Art. 4**, a code built from birth day + maternal initials + secondary school letters + ward covariates inside a small Tunisian hospital (`N = 30–60`) may permit **indirect re-identification**. Until covariates are binned/removed and pairing completed, treat paired PFE records as **pseudonymous personal data** governed by **Art. 66–68**. |

---

## 4. SANAD data inventory and classification

All entities verified in [`AesGuardianDatabase.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts#L126-L609), [`types.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/types.ts#L113-L910), [`onboardingStorage.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/utils/onboardingStorage.ts#L13-L75), and [`HelpGlossaryScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/HelpGlossaryScreen.tsx#L1-L77) are classified across SANAD's **three pillars** plus legacy/evaluation layers.

> [!IMPORTANT]
> **Option A Architectural Boundary (Preserved):** `nurse_incidents` and `care_plans` exist for personal exposure documentation and clinician-directed medical follow-up orientation. **SANAD is NOT an official accident-at-work / CNAM / HR declaration platform (`Loi 94-28` / `Loi 95-56`), NOT a source-patient electronic health record, and NOT a diagnostic or PEP-prescribing tool.**

### 4.1 Pillar A — Structured AES Exposure Record (`nurse_incidents` + Legacy `aes_declarations` Context)

| Element / DB Column | Codebase Status & Source | Personal Data? (`Art. 4`) | Sensitive Health Data? (`Art. 14 / 62`) | Necessity & Optionality | Can It Be Recorded Without Direct Identifiers? | Who May Access? | Prototype (`Scen. 1/3`) vs Pilot (`Scen. 4`) Disposition |
|---|---|---|---|---|---|---|---|
| `incident_date`, `incident_time`, `timezone_id`, `timezone_offset_minutes` | Implemented in `nurse_incidents` (`L501–504`); local time policy shown on [`NurseIncidentCaptureScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx#L305-L307) | **Yes (indirectly)** if linked to a small ward or device shift | **Borderline / Health-related context** when tied to occupational exposure care | Necessary for post-exposure clinical urgency window (`<4h` / `<72h`); **approximate time** acceptable if exact minute unknown | Yes — no name/CIN needed, though shift timestamps narrow identity within small units | Nurse owner (`owner_user_id`) + assigned OH clinician (`oh_professional`) | **Allowed Synthetic Only** in Scen. 1/3; **Real Pilot Requires OH Governance** |
| `exposure_type`, `device_or_mechanism`, `anatomical_location`, `nursing_activity` | Implemented (`L505–512`); controlled options (`clinicalProtocolConfig.ts`) | **Indirect** when combined with date/unit | **Yes** (bodily injury / occupational biological risk context) | Necessary for first-aid branching and clinical risk evaluation by physician | Yes — controlled categorical enums minimise free-text leaks | Exposed nurse + assigned OH clinician | **Allowed Synthetic** in Scen. 1/3; **Retain for Pilot** |
| `circumstances` (free text, `maxLength=500`) | Implemented (`L513`, UI `L318–327`) with explicit `incident.privacyNotice` warning against names/CIN/DOB/dossier numbers | **High Risk of Direct/Indirect PII** (users type ward/colleague/patient names in free text!) | **Yes** | Optional or constrained — structured prompts reduce accidental PII vs open narrative | Only if strongly constrained/warned; free text is the #1 accidental PII vector | Exposed nurse + assigned OH clinician | **Synthetic Only** in Scen. 1/3; **Consider replacing/scrubbing free text** before Scen. 4 |
| `first_aid_steps_json` (`wash`, `rinse`, `antiseptic`, timestamp, status) | Implemented (`L517`, validated `L939–955`) | **Indirect** (when linked to user) | **Yes** (care action taken for injury) | Necessary educational/clinical timeline aid | Yes | Exposed nurse + assigned OH clinician | **Allowed Synthetic** in Scen. 1/3; **Protocol branching update recommended** (no antiseptic in ocular exposure) |
| `source_context_status` (`not_recorded`, `unknown`, `context_only`) | Implemented (`L514–515`) | **Third-Party Risk** if linked to identifiable ward/room | **Potentially** (contextual clinical indicator about source patient) | Categorical status (`known`/`unknown`/`abandoned`) useful for OH urgency; no clinical source serology by nurse | Yes if kept strictly categorical (`not_recorded` / `unknown` / `context_only`) | Nurse (status only); clinical details restricted to OH physician (`Art. 63`) | **Allowed Synthetic** in Scen. 1/3; **No source-patient PII ever** |
| `source_context_ref` (`TEXT`) | Column exists (`L516`), **HARD-BLOCKED** at DB validation (`L936–938`: throws error unless `NULL`) | **Extreme Third-Party Personal & Health Risk** | **Yes** (risks becoming an illegal third-party patient index) | **Unnecessary** for SANAD Option A | **No** — references map to real patient charts/MRNs | **No one — keep disabled** unless hospital-approved opaque OH token exists | **EXCLUDED / DISABLED** in Prototype and recommended **removed/locked** even in early Pilot |
| **Source-patient identifiers, source HIV/HBV/HCV lab results, nurse CIN / CNAM / HR AT form** | Legacy `aes_declarations` & `administrative_reviews` exist in Migrations 1–8 (`L139–311`) from pre-Option-A phase | **Direct PII + High-Risk Health Data** | **Yes** | **NOT necessary** under SANAD Option A | No | **Excluded** — formal AT filing (`Loi 94-28` / `95-56`) belongs to Hospital HR/Administration; source charts belong to hospital HIS | **STRICTLY EXCLUDED from SANAD PFE & Clinical Scope** |

---

### 4.2 Pillar B — Care Orientation and Follow-Up (`care_plans`, `follow_up_milestones`, `care_follow_up_reminders`)

> [!NOTE]
> Merely being a registered nurse does **not** legally entitle a healthcare worker or a student-built mobile application to operate a personal occupational-health EHR (`Art. 63` Law 2004-63, `Décret 2000-1985`). Real follow-up management is lawful only under institutional *Médecin du Travail* / medical governance.

| Data Group / Fields | Verified Authority Separation in SANAD | Personal / Health Sensitivity | Nurse vs. Clinician Ownership Boundary | Prototype vs. Pilot Rules |
|---|---|---|---|---|
| **Medical referent contact info & orientation status** (`referent_type`, `orientation_status`, institutional OH contact directory) | `care_plans` (`L542–547`) + `PersonalCareScreen` orientation card | **Institutional directory = non-personal**; `orientation_status` linked to nurse = **Health Data** | Institution publishes general OH service contact (public institutional); OH clinician sets case `referent_type` & orientation status | **Generic local service orientation OK in Academy**; individualized `care_plans` only synthetic in PFE |
| **Medical consultation status & J0 notification** (`consultation_occurred`, `consultation_date`, `j0_serology_status`, `*_provenance`) | Nurse actions in [`PersonalCareScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/PersonalCareScreen.tsx#L110-L142); clinician override in [`ClinicianCarePlanScreens.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx#L341-L358) | **Sensitive Health Data** (confirms occupational health encounter & baseline biological testing) | Nurse may self-record attendance/J0 step (`provenance = 'nurse'`) as a personal reminder aid; **clinician authoritative verification (`provenance = 'clinician'`) supersedes** | **Synthetic only in PFE**; NO serological numerical results/viral loads/diagnoses stored in SANAD! |
| **Clinician-defined follow-up schedule** (`J0`, `J15` conditional w/ `j15_indicated`, `M1_5`, `M3`, `target_date`, `status`) | Enforced by `requireCareClinician` (`oh_professional` only) and `validateCarePlanDraft` (`L1106–1156`) | **Sensitive Health Data** (`j15_indicated` reveals clinical risk indication) | **Strictly clinician-established** (`oh_professional` only). App must NEVER auto-prescribe J15/M1.5/M3 dates or PEP regimens | Must explicitly display *"Schedule established by physician"* in UI; synthetic only in PFE |
| **`clinician_private_note` (`TEXT`, max 1000 chars)** | Explicitly **omitted** from `getNurseCarePlanByIncident` & `listNurseCarePlans` (`L1256–1281`); exclusive to `getClinicianCarePlan` (`L1297–1313`) | **Highest Secrecy (`Art. 254 CP`, `Art. 63`)** | Strictly clinician-only (`oh_professional`) | Excellent architectural boundary — **must NEVER appear in nurse exports, logs, or non-clinical admin screens** |
| **In-app reminders (`care_follow_up_reminders`, `InAppNotification`)** | [`care-follow-up-reminders.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/care-follow-up-reminders.ts#L32-L49); [`localization/index.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts#L1132-L1136) | **Health-related timing metadata** | Generic in-app messages only (*"Un élément de suivi approche"*, zero `"VIH"`/`"J15"`/diagnostic terms, no background OS push alarms) | **Retain privacy-preserving non-clinical wording** across all future versions |
| **Legacy Admin / OH / CAPA / Audit Tables** (`aes_declarations`, `administrative_reviews`, `oh_coordinations`, `prevention_actions`, `audit_events`) | Migrations 1–10 (`L139–495`) + [`AuditLogger.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/audit/AuditLogger.ts#L7-L50) | Mixed: operational + potentially indirect PII if free text leaked | Strictly NOT legally tamper-proof (`types.ts` `L7–8`); `tech_admin` isolated from clinical views (`boundaries.ts` `L113–117`) | Audit `description` must never hold patient/clinical content; do not re-enable HR review as Nurse Option A requirement |

---

### 4.3 Pillar C — Independent Educational Academy & PFE Evaluation Layer

> [!IMPORTANT]
> Currently in `AES-Guardian-phase0.2`, static offline educational reference lives in [`HelpGlossaryScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/HelpGlossaryScreen.tsx#L1-L77) (8 sections, 14 glossary terms); full Academy modules (Programme III Batch 4) and the PFE knowledge/SUS questionnaire (Batch 2) remain in specification design. Both ordinary Academy data and PFE evaluation data are classified here before implementation.

| Data Element | Pillar / Purpose | Personal Data? (`Art. 4`) | Sensitive Health Data? | Separate Storage From AES Records? | Can Academy Run Without Identifying Profile? | Governance Disposition |
|---|---|---|---|---|---|---|
| **Module access, reading progress, formative quiz answers, completion badges, optional XP** | Ordinary Independent Academy (unlocked for all users) | **No** (if strictly local to device & unlinked to name/AES incident) | **No** (educational knowledge, not health status) | **MANDATORY YES** — isolated from `nurse_incidents` / `care_plans` | **YES — Zero sign-in, zero AES capture, zero research consent required** | Permissible offline in PFE & post-PFE without INPDP burden provided purely local & non-identifying |
| **Language (`@sanad/locale`), theme, RTL preference, onboarding flag** | UI Preferences (`AsyncStorage`) | **No** | **No** | Already separate (`AsyncStorage` keys `@sanad/locale`, `@aes_guardian_first_launch_completed_v1`) | **YES** | Low-risk local device preference |
| **PFE Research Consent Flag, Pseudonymous Code (`PFE-XXX`), Pre-test / Post-test Knowledge Responses, SUS (10) & AIM (4) Scores** | PFE Scenario 2 Educational Study ONLY | **Pseudonymous Personal Data (`Art. 4`)** while paired/linked or paired with small-cell demographics | **No** (cognitive knowledge & UX ratings — **unless** demographics ask personal serology/AES history, which **must NOT** be collected without heightened Art. 62 controls!) | **MANDATORY YES** (Batch 2 Sec. 12.4 & Art. 67): separate database/table or decoupled paper/encrypted form | **YES** — declining research MUST leave ordinary Academy **100% unlocked** | Governed by **Section 6** pseudonymisation plan & **Section 7** written informed consent |
| **Optional anonymous usage analytics** | Measuring module completion counts | **No** *only if* truly aggregated locally with zero device fingerprints, IP, IMEI, or timestamps enabling linkability | **No** | Separate count-only structure; **NO external telemetry SDKs** (Firebase/Mixpanel/Amplitude banned by default) | **YES** | Prefer local cohort tally or manual post-test self-report over background telemetry during PFE |

---

## 5. Five-scenario legal and operational analysis

### 5.1 Cross-Scenario Comparison Matrix

| Dimension | Scenario 1: Academic Prototype (Synthetic) | Scenario 2: PFE Evaluation with Nurses | Scenario 3: Synthetic Demo in Hospital | Scenario 4: Single-Hospital Real-AES Pilot | Scenario 5: Multi-Institution Deployment |
|---|---|---|---|---|---|
| **Real human data?** | None (`100%` synthetic) | **Yes — Research participant data** (knowledge, SUS/AIM, minimal demographics) | None entered into app (**Caution:** live staff feedback = research if recorded!) | **Yes — Employee sensitive health data** (real AES events, clinical plans) | **Yes — Multi-site sensitive health data** |
| **Law 2004-63 Applies?** | No (*Art. 4*: no identifiable natural persons) | **Yes, precautionarily as pseudonymous study data** (*Art. 4, 27, 30–32, 66–68*) | No for software; **Yes** if identifiable observation notes recorded | **Yes — Full force** (*Art. 7, 14–15, 18–23, 31–32, 45, 50–52, 62–65, 87–90*) | **Yes — Multi-controller regime** |
| **INPDP Formality** | None | Verify with ISSI/university whether institutional declaration/exemption applies, or file *Art. 7* declaration | None (if purely synthetic demo) | **Mandatory legal check: Art. 15 / Art. 63 prior authorisation** (silence = refusal) + **Art. 65** security conditions | Multiple controllers / joint governance filings + national protocol |
| **Ethics Committee (`CEI` / `CNEM`)** | Academic supervisor oversight only | **Strongly recommended / Institution-dependent** (ISSI Comité PFE + university/hospital CEI review per Helsinki 2024) | Not required for pure software walkthrough; **required** if turning into UX observation study | **Yes** if any pilot evaluation protocol collects research metrics + Hospital Medical/Hygiene board | Formal multi-site clinical & ethics governance |
| **Hospital / ISSI Admin Approval** | ISSI PFE topic registration | **Mandatory:** ISSI *note d'appui* + **DRS / Hospital DG** field authorisation + Nursing *Surveillant Général* | **Mandatory:** Host Hospital DG + IT + Head of Service permission | **Mandatory:** Formal Convention / DG + *Médecin du Travail* + CHST / CLIN + IT / DPO | **Ministry of Health / Multi-CHU Agreements** |
| **Encryption & Auth Standard** | Offline SQLite + clear synthetic disclaimers | Locked supervisor storage / encrypted spreadsheet or separate offline table; code-based pairing | Isolated demo device (`resetDemoScenario` wipe); no hospital Wi-Fi/HIS connection | **Mandatory minimum:** SQLCipher/Keystore at-rest encryption, real institutional/OS auth, `FLAG_SECURE`, audit hardening | Production IAM, **ANCS** audit (*Décret-loi 2023-17*), sovereign Tunisian server hosting |

---

### 5.2 Scenario 1 — Academic Prototype Development with Synthetic Data

- **Scope:** Local engineering, Jest testing, emulator verification, UI/UX design, and PFE thesis defense using fictional users (`NURSE-001`..`ADMIN-TECH`) and synthetic baseline rows (`is_synthetic = 1`, [`AesGuardianDatabase.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts#L5511-L5575)).
- **Why Legal/Ethical Safeguards Still Matter:**
  1. **Software vs. Human Research Boundary:** Writing and testing code with fictional personas is **software engineering**, not human-participant research. However, the moment a nurse, classmate, or hospital tutor completes an evaluable task or gives recorded feedback that will be analysed in the PFE thesis, the activity crosses into **Scenario 2**.
  2. **Preventing Accidental Real Data Contamination:** Evaluators testing an APK on their phone might absent-mindedly enter a real colleague's exposure. Therefore [`PrototypeDisclaimerScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/PrototypeDisclaimerScreen.tsx#L40-L176) and `incident.privacyNotice` ([`NurseIncidentCaptureScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx#L278-L282)) must remain unbypassable on first launch.
  3. **Zero False Clinical Authority:** Under Tunisian medical practice laws and clinical safety principles, an academic prototype must never represent itself as a certified medical device or an emergency replacement.

---

### 5.3 Scenario 2 — PFE Usability and Educational Evaluation Involving Nurses

Evaluates SANAD's educational Academy via a single-group pre-test / intervention (`≥ 2 weeks`) / post-test quasi-experimental study (`N = 40–60` recruited, `30–45` paired complete) plus **SUS (10 items)** and **AIM (4 items)** (`Batch 2`). All ten operational governance questions are addressed below without inventing unverified procedures:

1. **Institutional authorisation (`autorisation d'accès au terrain`):** **Required.** As verified from Tunisian ISSI field-research standards (`issig.tn`, `upsat.tn`), the student must obtain ISSI *Comité PFE* validation, an official ISSI facilitation letter (*note d'appui*), and written permission from the target institution's **Direction Générale** (CHU / Regional Hospital) or **Direction Régionale de la Santé (DRS)** (primary/district facilities), followed by courtesy notice to the *Médecin Chef de Pôle*, *Surveillant Général*, and unit *surveillants*.
2. **Ethics committee review:** **Cannot be assumed exempt merely because it uses a questionnaire.** Under the **WMA Declaration of Helsinki (Oct 2024)** and **CIOMS Guideline 23 (2016)**, non-interventional educational studies involving healthcare personnel and identifiable or linkable pre/post data require ethical scrutiny. In Tunisia, the student and supervisor **must verify locally** whether the parent university's *Comité d'Éthique Institutionnel* (`CEI`, e.g., affiliated Faculty of Medicine) must issue prior approval alongside the ISSI *Comité PFE*, rather than inventing an ad hoc process.
3. **Institutional research agreement (*convention*):** May be satisfied by the ISSI official *note d'appui* + hospital DG written authorisation for a small single-student PFE, **or** require a formal multi-party agreement if installing software on hospital-owned hardware or enrolling across multiple hospitals (confirm with ISSI *Service des Stages et PFE*).
4. **Participant information & informed consent:** **Mandatory (`Art. 27, 30, 31, 68` Law 2004-63; Helsinki 2024).** Written information sheet (Section 7 / 8) and documented written consent (or separate signed paper slip / gated consent screen detached from responses) must precede the pre-test.
5. **Right to decline or withdraw without penalty:** **Absolute.** Nurses may decline participation or withdraw prior to final anonymised data aggregation without explaining why, and withdrawal triggers deletion of their pre/post records via their participant code.
6. **Ban on supervisor / manager recruitment pressure (`CIOMS Guidelines 4, 9`):** Hospital ward *surveillants*, nursing directors, HR officers, or nursing-school clinical tutors **must NEVER personally hand out, collect, or track consent forms or knowledge scores** of subordinates/students, nor observe who opted in. Recruitment must happen via neutral posters, group briefing by the independent student researcher, and opaque drop-boxes or self-directed offline entry.
7. **Preventing perceived employment/academic consequences:** Pre-test/post-test knowledge scores are **never disclosed to hospital management, HR, or school examiners at individual level**, and consent forms explicitly affirm zero impact on performance evaluations, postings, grades, or AES rights.
8. **Handling participants who decline:** Decliners retain **100% unrestricted access to SANAD's Educational Academy** (unlocked education pillar guarantee). Only the research pre/post/SUS module is skipped.
9. **Student PFE institutional ethics pathway:** Must follow the supervisor + ISSI *Service des Stages / Comité PFE* + host Faculty `CEI` pathway; never rely solely on verbal ward permission.
10. **Documenting approvals:** Retain physical/PDF copies of (a) ISSI *Comité PFE* validation, (b) Ethics committee opinion or formal written exemption letter, (c) Hospital DG / DRS signed authorisation, and (d) redacted consent blank templates in the PFE thesis appendices (never attaching signed participant slips!).

---

### 5.4 Scenario 3 — Synthetic-Data Demonstration in a Tunisian Healthcare Setting

Demonstrating SANAD on an Android phone, tablet, laptop emulator, or hospital computer using **synthetic records only** differs fundamentally from collecting nurse evaluation scores, yet creates concrete hospital-facility obligations:
- **Hospital Director & Ward Permission:** Even with 100% synthetic data, bringing a demonstrator onto clinical hospital premises requires written or logged authorisation from Hospital Management / Nursing *Surveillant Général* and scheduling outside urgent clinical care hours.
- **IT & Network Policies (`Décret-loi 2023-17` context):** **Do NOT install unapproved APKs onto hospital workstations** or connect personal demo laptops/phones to restricted hospital intranets or HIS Wi-Fi. Use a dedicated offline evaluator device (`airplane mode` or offline APK) with zero hospital network access.
- **Photography, Screenshots & Audio/Screen Recording:** Hospitals enforce strict patient and staff privacy policies. **Zero clinical ward rooms, patient charts, staff faces, or whiteboards** may appear in demo photographs or screen recordings.
- **Boundary Between Demo & Human-Participant Research:** If clinicians view the demo purely as an informal demonstration, it remains Scenario 3. The moment the student **records clinicians' structured usability ratings, quotes, time-on-task, or expert scores for thesis evidence**, it converts into **Scenario 2** (or formal expert Delphi validation), requiring prior participant information and consent.
- **Post-Demo Hygiene:** Run `resetDemoScenario` ([`AesGuardianDatabase.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts#L5601-L5669)) and inspect tables to ensure no visitor accidentally typed a real exposure scenario during hands-on exploration.

---

### 5.5 Scenario 4 — Controlled Institutional Pilot with Real AES Records

Processing even **one genuine nurse blood exposure record or care plan** transforms SANAD from an academic software project into a regulated **personal health-data information system** under Tunisian law. Scenario 4 is **strictly blocked** until ALL 15 governance pillars below are resolved:

1. **Controller & Processor Roles (*Responsable du traitement / Sous-traitant*, `Art. 4, 18–23`):** A university student **cannot** act as legal controller for real hospital worker health records. The host Healthcare Institution (e.g., CHU / Regional Hospital represented by its *Directeur Général*) must legally assume controller status, with any software vendor/university team bound under written confidentiality and subcontracting terms (`Art. 20, 23`).
2. **Institutional Responsibility:** Requires formal Hospital Medical Board (*Comité Médical*), Hygiene/Infection Prevention Team (*Équipe Opérationnelle d'Hygiène* / CLIN), Occupational Health Service, and CHST/Safety Committee approval.
3. **Legal Basis & Statutory Alignment (`Art. 27, 29, 62, 63` Law 2004-63; `Code du travail Art. 153–155`):** Legal counsel must determine whether real AES clinical recording operates under statutory preventive/occupational-health necessity (`Art. 62(2)/(4)` + `Art. 29(3)`) alongside worker consent (`Art. 62(1)` / `Art. 27`), ensuring explicit non-confusion with `Loi 94-28` / `95-56` formal AT filing.
4. **INPDP Prior Formalities (`Art. 7, 15, 63, 65` & `Décret 2007-3004`):** Confirm and file the mandatory **prior INPDP authorisation dossier** covering sensitive occupational health data, specifying exact data recipients, retention, and security architecture (`Art. 8`). Do not launch without written INPDP clearance (remembering silence on authorisation = refusal).
5. **Medical & Professional Secrecy (`Art. 254 CP`, `Décret 93-1155`, `Art. 63`):** Real clinical notes and follow-up schedules must be readable and writable **only by the *Médecin du Travail* or bound medical staff**, never HR, ward supervisors, or `tech_admin`.
6. **Real Authentication & Access Control:** The prototype [`DemoAccountPickerScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/DemoAccountPickerScreen.tsx#L1-L78) and [`boundaries.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/auth/boundaries.ts#L4-L30) must be replaced with strong real authentication (institutional credentials / hardware-backed PIN/biometrics, inactivity auto-lock, real RBAC enforcement).
7. **Data Minimisation:** Enforce `source_context_ref = NULL` (or hospital-approved opaque OH link), disable unrestricted free-text `circumstances` leaks or restrict them to clinical notes, and keep source-patient identifiers strictly outside SANAD.
8. **Retention & Public Archive Harmonisation (`Art. 64` Law 2004-63 vs `Décret 2000-1985` ≥ 10 yrs vs `Loi 88-95 Art. 16` 100 yrs):** Hospital Legal Affairs and Archives must establish how transient mobile AES records transfer into the official occupational medical dossier (*Arrêté du 21 juillet 2009*) and are purged safely from mobile devices once synced or archived.
9. **Incident & Breach Response:** Written protocol for lost/stolen phones, compromised accounts, or accidental misdirected records (anticipating the 72-hour notification standard already emerging in *Proposition de loi 095/2025*).
10. **Security Assessment (`Décret-loi 2023-17` / ANCS):** Formal penetration test / security audit of both mobile client and any institutional server endpoint before storing live CHU personnel data.
11. **Data Hosting Sovereignty (`Art. 50–52`):** All pilot servers or synchronised repositories (if moving beyond single-device offline) must reside **inside Tunisia** under hospital/state infrastructure control unless explicit `Art. 51–52` INPDP cross-border authorisation is granted.
12. **Secure Backups:** `android:allowBackup="false"` prevents uncontrolled Google Drive cloud backup; a clinical pilot needs a deliberate, encrypted, physician-controlled export/handoff path to the OH dossier rather than ad hoc phone backups.
13. **Staff Responsibilities:** Written SOPs defining when a nurse logs an incident, the mandatory immediate in-person consultation duty, the clinician's SLA to review plans, and strict IT boundary (`tech_admin` zero clinical read/write).
14. **Clinical Governance:** Written sign-off by the named *Médecin du Travail* on every clinical threshold, antiseptic option, urgency copy, and follow-up schedule (`PV-*` versioned approval replacing `PV-7-pending-physician-approval-demo`).
15. **Executive Institutional Sign-Off:** Signed Hospital Pilot Charter / Convention before onboarding a single pilot nurse.

---

### 5.6 Scenario 5 — Future Multi-Institution Deployment

Scaling SANAD across multiple Tunisian CHUs, regional hospitals, or private clinics introduces structural complexities strictly **out of scope for any PFE**:
- **Multiple Independent Controllers:** Each CHU is a distinct public establishment (*Établissement Public de Santé*) with its own Director General, Medical Committee, and *Médecin du Travail*, whereas smaller facilities (`< 500` staff under `Code du travail Art. 153` & `Décret 2000-1985`) rely on external *groupements de médecine du travail*. Data cannot simply flow across entities without clear statutory or inter-institutional data-sharing conventions.
- **No Cross-Institution Nurse Exposure Visibility:** An occupational injury record in Hospital A must never be queried by administrators in Hospital B. Multi-tenant strict logical isolation (`institution_id` + physician-only RBAC) is mandatory.
- **Centralised vs. Local / Federated Hosting:** National Ministry of Health / *Centre Informatique du Ministère de la Santé* (**CIMS**) stewardship vs local hospital servers requires explicit MoH policy, sovereign hosting, and **ANCS** audit certification (*Décret-loi 2023-17*).
- **Interoperability:** Future alignment with national occupational-health reporting (ISST/Ministry surveillance aggregates — **anonymised/aggregated only**, never nominal clinical notes!) without breaking local offline resilience.
- **Long-Term Governance & Support:** Institutional budget for Android OS/SDK upgrades, clinical protocol revisions, helpdesk, device lifecycle, and ongoing compliance once the student researcher graduates.

---

## 6. PFE participant privacy and pseudonymisation plan

This section translates **Law 2004-63 Articles 4, 27, 31–32, 45, 64, 66–68** and **Research Programme III Batch 2** into a feasible, low-budget data governance workflow for **Scenario 2 (Nursing PFE Evaluation)**.

### 6.1 Rigorous Data-Identifiability Taxonomy

| Classification | Strict Legal & Technical Definition (`Art. 4, 67, 68`) | Example in SANAD PFE Context | Law 2004-63 Status |
|---|---|---|---|
| **Anonymous Data** | Cannot be linked to a natural person by the researcher or any third party using all means reasonably likely to be used — no lookup key exists and no narrow demographic combination singles anyone out | Standalone SUS/AIM feedback card with **zero pairing code** and zero ward/age/seniority details, OR final thesis aggregate table (`N = 42`, mean score gain `+31.4%`, all cells `n ≥ 5`) | Outside Law 2004-63 *once irreversibly anonymised* (`Art. 4` inverse reading) |
| **Pseudonymous Data** | Direct identifiers (`name`, `CIN`, `email`, `employee badge`) replaced by a code (`PFE-042`), **but** re-identification remains possible via a retained correspondence sheet, participant-remembered generation rule, or rare demographic attributes | Paired pre-test / post-test datasets containing `participant_code` + hospital + broad seniority bracket (`1–5 yrs`), **especially** during the 2–4 week study window | **STILL Personal Data (`Art. 4, 67`)!** Full Art. 27/31/32/66–68 rules apply until linkage key & singling-out variables are destroyed |
| **Identifiable Personal Data** | Directly identifies a natural person by name, CIN, phone, email, employee number, signature, or photo | Signed paper Informed Consent Forms; optional separate enrollment checklist | **Directly Identifiable (`Art. 4`)** — must be kept **physically locked apart** (`Art. 67`) from research scores |
| **Aggregated Data** | Summary counts, means, medians, SDs, and paired statistical test outputs across sufficient group size (`n ≥ 5` per subgroup cell) | Thesis tables & defense slides comparing pre- vs post-test AES knowledge scores | Permissible for public thesis & publication (`Art. 68`) once individual inference is impossible |

### 6.2 Recommended Pre/Post Pairing Workflow (Minimising Identifiers)

To link each participant's pre-test and post-test responses over a **2-to-4-week Academy interval** (Batch 2, `L629`) without storing names, CINs, or hospital badge numbers inside spreadsheets or SANAD:

- **Primary Recommended Method — Sealed Random Code Card (`PFE-XXX`) + Optional Self-Recovery Hint:**
  1. Prepare `60` pre-printed opaque laminated/paper cards bearing random non-sequential alphanumeric codes (e.g., `SND-48K`, `SND-92M`, excluding ambiguous `0/O/1/I`).
  2. At enrollment after written consent, the participant randomly picks **one** envelope/card themselves. **Neither the student researcher nor any ward *surveillant* records which participant drew which code.**
  3. The signed **Consent Form** goes directly into Sealed Box A (*Consentements — Verrouillés chez l'encadrant / Étudiant*, zero code written on it!).
  4. The participant writes their code `SND-XXX` on their **Pre-Test Questionnaire (T0)** and again **2–4 weeks later** on their **Post-Test + SUS/AIM Questionnaire (T1)** (and optionally photographs/notes their card on their own phone).
  5. **Optional Anti-Forgotten-Code Backup (Only if needed for attrition):** Each card includes a tear-off stub inside a **personal sealed mini-envelope** on which the participant writes *their own chosen nickname or private phone hint* and keeps OR deposits in Sealed Box B (*Enveloppe de secours scellée*), opened **only** by the participant if they lose their card at T1, and shredded immediately after T1 closes.
  6. *Comparison to Batch 2's SGPC (`FA15IB`):* Avoiding fixed birth-day + mother's-name + school formulas on shared answer sheets prevents accidentally leaking quasi-identifiers across nurses; **random sealed code cards (`SND-XXX`)** achieve true decoupling (`Art. 67`) at near-zero cost (`< 10 TND` printing). If SGPC is preferred for fully remote electronic collection, do not store the formula prompt text in the export dataset and suppress small demographic cells.

### 6.3 Mandatory Structural Separation of Datasets (`Art. 66–67` & Batch 2 Sec. 12.4)

```
+-----------------------------------------------------------------------+
| 1. CONSENT VAULT (Locked Physical File — Academic Supervisor Office)  |
|    - Signed French/Arabic Informed Consent Slips (Name + Date + Sign) |
|    - ZERO participant codes (SND-XXX), ZERO pre/post scores           |
+-----------------------------------------------------------------------+
                                   ||  (NO LINK KEY STORED)
+-----------------------------------------------------------------------+
| 2. RESEARCH EVALUATION DATASET (Offline Encrypted Drive / Paper ->    |
|    SPSS/R Local File — Password-Protected, ZERO Names/CIN/Badges)     |
|    - Pseudonymous Code (SND-XXX) + Language Locked (FR or AR)         |
|    - Broad Demographics (Profession student/nurse; Years <2 / 2-5 / >5) |
|    - T0 Knowledge (25-30 MCQs), T1 Knowledge, SUS (10) + AIM (4)      |
+-----------------------------------------------------------------------+
                                   ||  (ZERO DB FOREIGN KEY / TABLE LINK)
+-----------------------------------------------------------------------+
| 3. SANAD ANDROID PROTOTYPE (Offline SQLite + AsyncStorage)            |
|    - Pillar 1: Independent Unlocked Educational Academy               |
|    - Pillar 2/3: Synthetic Demo Only (is_synthetic = 1; NO Real AES)  |
|    - Available identically to decliners & participants alike          |
+-----------------------------------------------------------------------+
```

### 6.4 Minimised Demographics, Withdrawal & Destruction Protocol

- **Minimal Demographics Only (`<= 4` broad variables):** Status (`Étudiant(e) ISSI` vs `Infirmier(ère) diplômé(e)`), general sector category (`Médecine / Chirurgie / Urgences-Réanimation / Autre` — **never** specific narrow unit names if `n < 5`!), broad seniority (`< 2 ans`, `2–5 ans`, `> 5 ans`), prior AES training (`Oui/Non`), and study language (`FR` / `AR` fixed across T0 & T1). **Strictly NO:** full name, CIN, CNAM number, phone, email, exact birth date, employee number, or personal serology/past-AES history unless specifically approved by an Ethics Committee.
- **Handling Withdrawal Without Friction:** While sealed paper or digital T0 forms exist before final lock, a participant wishing to withdraw under **Art. 27 & 32** simply presents their code `SND-XXX` (physically or via anonymous drop message) before the final statistical lock date stated in the consent sheet (`[Date de clôture de collecte]`), and their T0/T1 records are shredded/erased immediately. After final de-identified dataset locking and destruction of any backup stubs, extraction is no longer possible — this exact boundary **must be disclosed upfront** in the consent notice (Section 7).
- **Retention & Destruction (`Art. 45, 64` Law 2004-63):**
  - Any anti-loss backup stubs (Box B): **Destroyed immediately upon completion of T1 data collection**.
  - Paper questionnaires & locked raw Excel/SPSS files (Box A consent + locked numeric dataset): Retained strictly for thesis grading, defense verification, and academic integrity window defined by the ISSI/university (e.g., **[Durée fixée par l'ISSI, ex. 1 à 5 ans post-soutenance]**, aligned with Batch 2 Sec. 12.6), then **cross-cut shredded and securely wiped** with a signed destruction log (*procès-verbal de destruction*, `Art. 45`) signed by student + supervisor.

---

## 7. Draft French participant-information and consent framework

> [!CAUTION]
> **PROJET NON VALIDÉ — DOCUMENT DE TRAVAIL PFE**  
> Les modèles ci-dessous constituent **un projet non approuvé**. Ils **ne doivent en aucun cas** être distribués ni utilisés auprès d'infirmiers ou d'étudiants avant d'avoir été complétés, adaptés et formellement approuvés par : (1) l'encadrant(e) académique, (2) le Comité PFE / la Direction de l'ISSI, (3) le Comité d'Éthique compétent (`CEI`), et (4) la Direction de l'établissement hospitalier ou la DRS d'accueil. Tous les champs `[À compléter : ...]` doivent rester explicitement renseignés avant toute soumission.

### 7.1 Notice d'information aux participants (PFE — Évaluation éducative SANAD)

```markdown
================================================================================
NOTICE D'INFORMATION DESTINÉE AUX PARTICIPANTS — PROJET DE FIN D'ÉTUDES (PFE)
[STATUT : PROJET NON APPROUVÉ — SOUMIS À VALIDATION INSTITUTIONNELLE]
================================================================================

Titre de l'étude :
« SANAD : Conception et évaluation d'une application numérique éducative destinée à
accompagner les infirmiers dans la prise en charge des accidents d'exposition au sang (AES) »

Établissement universitaire : [À compléter : nom de l'ISSI / Université]
Établissement terrain d'étude : [À compléter : nom de l'Hôpital / CHU / Structure]
Étudiant(e) chercheur(se) : [À compléter : Prénom, Nom, Filière]
Encadrant(e) académique : [À compléter : Titre, Prénom, Nom, Fonction]
Référent médical / clinique : [À compléter : Prénom, Nom, Médecin du Travail / Référent]
Avis éthique & autorisations : [À compléter : Réf. Comité d'Éthique (CEI) / Autorisation Direction n° ...]

1. POURQUOI CETTE ÉTUDE EST-ELLE MENÉE ?
Vous êtes invité(e) à participer à un travail académique de Projet de Fin d'Études (PFE) en
sciences infirmières. Cette recherche vise à évaluer si l'application mobile hors ligne SANAD
améliore les connaissances des infirmiers concernant la prévention, les premiers soins immédiats,
l'orientation médicale et le suivi des Accidents d'Exposition au Sang (AES), ainsi que la facilité
d'utilisation de cet outil.

2. QUEL EST LE STATUT DE L'APPLICATION SANAD ?
SANAD est un prototype académique éducatif fonctionnant entièrement hors ligne sur appareil mobile.
- Ce prototype N'EST PAS un dispositif médical certifié et ne prescrit aucun traitement.
- L'application contient des scénarios 100 % synthétiques de démonstration.
- VOUS NE DEVEZ EN AUCUN CAS SAISIR DANS L'APPLICATION DE VRAIES DONNÉES PERSONNELLES OU MÉDICALES
  (aucun nom réel de soignant ou de patient, numéro CIN, téléphone, résultat biologique ou
  dossier hospitalier réel).
- En cas d'AES réel sur votre lieu de travail, suivez immédiatement le protocole d'urgence et la
  déclaration réglementaire de votre établissement (Loi n° 94-28 / Loi n° 95-56) auprès du médecin
  référent / Médecin du Travail. L'usage de SANAD ne remplace jamais une prise en charge réelle.

3. EN QUOI CONSISTE VOTRE PARTICIPATION ET COMBIEN DE TEMPS CELA PRENDRA ?
Si vous acceptez librement de participer, l'étude comporte trois étapes simples :
- Temps 1 (T0 — environ 15 minutes) : lecture de la présente notice, signature du formulaire de
  consentement, attribution d'un code aléatoire, et réponse à un questionnaire initial de
  connaissances sur les AES (en français ou en arabe, langue maintenue pour la suite).
- Période éducative (environ [À compléter : ex. 2 semaines]) : accès libre et autonome aux
  modules pédagogiques de l'Académie SANAD sur votre smartphone ou sur un appareil de démonstration.
- Temps 2 (T1 — environ 20 minutes) : réponse au questionnaire final de connaissances et à un
  court questionnaire d'utilisabilité et d'acceptabilité (SUS / AIM).
Durée totale cumulée estimée : environ 40 à 50 minutes réparties sur deux sessions espacées.

4. PARTICIPATION VOLONTAIRE, DROIT DE REFUS ET RETRAIT SANS CONSÉQUENCE
Votre participation est strictement libre et volontaire :
- Aucun supérieur hiérarchique, surveillant(e) de service ou enseignant n'est informé de votre
  acceptation, de votre refus ou de vos scores individuels.
- Votre décision de refuser ou d'accepter n'aura AUCUNE conséquence sur votre emploi, votre
  évaluation professionnelle, votre stage ou vos notes académiques.
- Si vous refusez de participer à l'étude PFE, vous conservez néanmoins un accès complet et libre
  aux contenus éducatifs de l'Académie SANAD si vous le souhaitez.
- Conformément à l'article 27 de la Loi organique n° 2004-63, vous pouvez retirer votre
  consentement et quitter l'étude à tout moment, sans justification ni préjudice, jusqu'au
  [À compléter : date limite de clôture et d'agrégation définitive des données].

5. QUELLES DONNÉES SONT COLLECTÉES ET COMMENT VOTRE VIE PRIVÉE EST-ELLE PROTÉGÉE ?
Conformément aux articles 4, 31, 66 et 67 de la Loi organique n° 2004-63 du 27 juillet 2004 :
- Aucun nom, prénom, numéro CIN, matricule administratif, numéro de téléphone, adresse e-mail ou
  antécédent sérologique personnel n'est enregistré dans la base d'analyse de la recherche.
- Le couplage entre vos réponses T0 et T1 repose uniquement sur un code participant aléatoire
  (ex. SND-XXX) conservé séparément de ce formulaire de consentement signé. Tant que les codes
  restent appariés avec des caractéristiques générales (statut, grand pôle d'exercice, tranche
  d'ancienneté), ces données sont traitées comme des données pseudonymisées protégées par la loi.
- Seuls l'étudiant(e) chercheur(se) et son encadrant(e) académique (tenus au strict secret et à
  l'obligation de confidentialité persistante prévue à l'article 23) auront accès aux réponses
  brutes codées, stockées hors ligne sur support protégé par mot de passe, sans aucun transfert sur
  des serveurs étrangers ni messagerie grand public.
- Les réponses de recherche sont strictement séparées des écrans de démonstration AES de SANAD.

6. CONSERVATION, SUPPRESSION ET PUBLICATION DES RÉSULTATS
- Droit d'accès, de rectification et d'effacement (Art. 32, Loi 2004-63) : vous pouvez demander
  l'accès ou la suppression de vos réponses codées avant la date d'agrégation finale en présentant
  votre code participant à l'équipe de recherche.
- Conservation : les formulaires papier signés et les fichiers codés seront conservés sous clé
  pendant [À compléter : durée précise approuvée par l'ISSI, ex. jusqu'à la soutenance + X années],
  puis définitivement détruits avec procès-verbal de destruction (Art. 45 et 64).
- Publication : le mémoire PFE et toute éventuelle publication scientifique présenteront
  EXCLUSIVEMENT des résultats statistiques globaux et agrégés (Art. 68), sans qu'aucun service
  ou participant ne puisse être identifié.

7. PERSONNES À CONTACTER POUR TOUTE QUESTION OU RÉCLAMATION
- Questions sur l'étude : [À compléter : Nom étudiant(e), Tél. / Email institutionnel]
- Encadrement scientifique : [À compléter : Nom encadrant(e), Email institutionnel ISSI]
- Comité d'éthique / Direction d'établissement : [À compléter : Coordonnées officielles]
- Autorité nationale (données personnelles) : Instance Nationale de Protection des Données
  Personnelles (INPDP) — [À compléter : coordonnées officielles actuelles lors du dépôt]
```

### 7.2 Formulaire de consentement libre, éclairé et écrit (Draft)

```markdown
================================================================================
FORMULAIRE DE CONSENTEMENT LIBRE, ÉCLAIRÉ ET ÉCRIT (Art. 27 & 30, Loi 2004-63)
[STATUT : PROJET NON APPROUVÉ — NE PAS UTILISER SANS VISA ÉTHIQUE ET INSTITUTIONNEL]
================================================================================

Code participant (NE PAS INSCRIRE SUR CE FEUILLET AFIN DE PRÉSERVER LA SÉPARATION ART. 67)
[Aucun code inscrit ici — Feuillet classé séparément dans l'enveloppe scellée des consentements]

Je soussigné(e) (Prénom et Nom) : ___________________________________________________

Déclare librement :
[ ] Avoir lu et compris la Notice d'information relative au PFE « SANAD » (version du [Date]) et
    avoir pu poser toutes mes questions en français ou en arabe.
[ ] Avoir compris que SANAD est un prototype académique hors ligne utilisant uniquement des cas
    synthétiques, et m'engager à ne saisir aucune donnée réelle d'identité ou de santé dans
    l'application.
[ ] Accepter de participer volontairement à l'évaluation pédagogique (T0, accès à l'Académie
    SANAD, T1, questionnaires d'utilisabilité SUS/AIM), tout en sachant que ma participation ou
    mon refus n'ont aucune incidence professionnelle ou académique.
[ ] Avoir été informé(e) de mon droit de retrait sans motif et de mes droits d'accès et de
    suppression avant la clôture statistique du [À compléter : Date] (Art. 27 et 32, Loi 2004-63).
[ ] Autoriser uniquement le traitement de mes réponses pseudonymisées à des fins exclusives de
    recherche scientifique PFE (Art. 30 et 66) et la diffusion de résultats strictement agrégés
    (Art. 68).

Fait à [À compléter : Ville], le ____ / ____ / 202__

Signature du/de la participant(e) :                 Signature de l'étudiant(e) chercheur(se) :
___________________________________                 _________________________________________
(Document établi en deux exemplaires originaux : un conservé par le/la participant(e), un conservé
sous clé séparément des questionnaires par l'équipe académique)
```

### 7.3 Alignment With In-App Prototype Disclaimer (`PrototypeDisclaimerScreen.tsx`)

The existing onboarding terms in [`src/localization/index.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts#L1985-L1992) (`onboarding.disclaimer.p1–p4`) and [`NurseIncidentCaptureScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx#L276-L282) (`incident.disclaimer`, `incident.privacyNotice`) already establish the academic, non-medical-device, offline-SQLite, and no-PII guardrails cleanly. In **Scenario 2**, any future in-app study entry flow **must NEVER reuse the `PrototypeDisclaimerScreen` acceptance checkbox as research consent** (`Art. 30` specificity principle + Batch 2 Sec. 12.1): Ordinary Academy access proceeds after the prototype notice, while Scenario 2 evaluation remains behind a **separate explicit informed-consent step** (paper signed form preferred for low-budget verification, or dedicated e-consent gated only for consenting study volunteers).

---

## 8. Arabic adaptation requirements

### 8.1 Mandatory Linguistic, Legal & Technical Standards for Tunisian Arabic Adaptation

1. **Register Choice — Accessible Modern Standard Arabic (*الفصحى المبسطة*) Matching French Legal Precision:** While French remains the primary working language of Tunisian statutory texts and hospital nursing curricula, many participants feel safer signing consent and answering questions in Arabic (`Batch 2`, `Batch 3`, `Batch 4`). The Arabic notice and consent sheet **must NOT** be machine-translated, nor rely on overly archaic legal phrasing or informal regional dialect (*دارجة*) that weakens statutory clarity under **Art. 27 & 31** (*Loi 2004-63*). Use clear, short MSA sentences paired with the exact French legal reference number (`القانون الأساسي عدد 63 لسنة 2004`) where helpful.
2. **Same-Language Stability Rule (`Batch 2`, `L600`):** Participants who sign and complete T0 in Arabic **must complete T1 in Arabic** to preserve measurement equivalence. Both French and Arabic notices must therefore exist side by side before enrollment begins.
3. **Verified Android RTL Technical Gap (`AndroidManifest.xml`):** Inspection of [`AndroidManifest.xml`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/src/main/AndroidManifest.xml#L1-L26) confirmed that `android:supportsRtl="true"` is **not currently declared** in the `<application>` tag (even though JS components read [`useLayoutDirection`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx#L241)). Any future in-app Arabic consent screen or questionnaire build must test physical device RTL checkbox/scroll rendering and ensure native `supportsRtl` compliance.
4. **Independent Bilingual Review & Cognitive Debriefing:** Before field use, both Arabic and French notices require review by: (a) a bilingual Tunisian nursing educator, (b) the supervising *Médecin du Travail* (for medical/AES terms aligned with Batch 4), and (c) legal/ethics review to verify equivalent rights wording across languages.

### 8.2 Verified Bilingual Legal-Ethical Terminology Register

| French Statutory / Ethical Term | Verified MSA Equivalent | Usage Context & Nuance |
|---|---|---|
| **Données à caractère personnel** | معطيات ذات صبغة شخصية / معطيات شخصية | Official Tunisian statutory term (*القانون الأساسي عدد 63 لسنة 2004*); avoid loose words like *معلومات عامة* |
| **Données relatives à la santé** | معطيات صحية / معطيات تتعلق بالصحة | Protected health category (`الفصل 62`) |
| **Secret professionnel / Secret médical** | السر المهني / السر الطبي | Protected under `الفصل 254 من المجلة الجزائية` and `الفصل 63` |
| **Consentement libre, exprès et écrit** | موافقة حرة وصريحة وكتابية | `الفصل 27` — specify explicitly it is revocable at any time |
| **Droit d'accès, de rectification et de retrait** | حق النفاذ والتصحيح والحذف وسحب الموافقة | `الفصلان 27 و32` |
| **Pseudonymisation (données codées)** | التشفير بالرمز المستعار / الترميز | Distinct from irreversible anonymisation! Do NOT falsely translate pseudonymised codes as *مجهولة الهوية تماماً* (`Art. 67`) |
| **Anonymisation irréversible / Données agrégées** | إخفاء الهوية التام / معطيات مجمّعة (إحصائية إجمالية) | For thesis aggregate output (`الفصل 68`) |
| **Instance Nationale de Protection des Données Personnelles (INPDP)** | الهيئة الوطنية لحماية المعطيات الشخصية | Official Arabic statutory title in Tunisia |
| **Accident d'Exposition au Sang (AES)** | حادث التعرض للدم (أو للسوائل البيولوجية) | Standardised per Batch 4 register |
| **Prototype académique (données synthétiques)** | نموذج أولي أكاديمي (بمعطيات اصطناعية) | Aligned with existing `localization/index.ts` `onboarding.disclaimer.*` |

### 8.3 Draft Arabic Participant Notice & Consent Framework (Unapproved Illustrative Draft)

> [!WARNING]
> **[مسودة أولية غير معتمدة — تتطلب المراجعة اللغوية المتخصصة والاعتماد الأخلاقي والقانوني المؤسسي قبل أي استعمال]**  
> La version arabe ci-dessous est fournie **uniquement à titre de cadre de travail préparatoire** pour l'équipe PFE. Elle ne peut être diffusée avant révision linguistique par un(e) professionnel(le) bilingue tunisien(ne) et validation formelle par les instances compétentes.

```markdown
================================================================================
إعلام للمشاركين واستمارة موافقة حرة ومستنيرة — مشروع تخرج (PFE)
[مسودة أولية غير معتمدة — تستوجب المراجعة اللغوية والأخلاقية والقانونية قبل الاستعمال]
================================================================================

عنوان البحث :
« SANAD : تصميم وتقييم تطبيق رقمي تعليمي لمرافقة الممرضين في التكفل بحوادث التعرض للدم (AES) »

المؤسسة الجامعية : [يُستكمل : اسم المعهد العالي لعلوم التمريض / الجامعة]
المؤسسة الاستشفائية المستقبِلة : [يُستكمل : اسم المستشفى / المركز الاستشفائي]
الطالب(ة) الباحث(ة) : [يُستكمل : الاسم واللقب]
الأستاذ(ة) المؤطّر(ة) : [يُستكمل : الاسم واللقب والصفة]
المرجع الطبي : [يُستكمل : طبيب الشغل / المرجع الطبي]
رأي لجنة الأخلاقيات وترخيص الإدارة : [يُستكمل : رقم المرجع بعد الموافقة]

1. هدف الدراسة وطبيعة التطبيق :
تُدعى للمشاركة طوعاً في دراسة أكاديمية تهدف إلى قياس مدى مساهمة التطبيق الرقمي التعليمي
« SANAD » (الذي يعمل كلياً دون اتصال بالإنترنت) في تحسين معارف الممرضين حول الوقاية
والإسعافات الأولية والتوجيه الطبي ومتابعة حوادث التعرض للدم، وتقييم سهولة استخدامه.
- تنبيه هام : يُعدّ « SANAD » نموذجاً أولياً أكاديمياً تعليمياً فقط، وليس جهازاً طبياً معتمداً،
  ولا يصف أي علاج. تقتصر بياناته التجريبية على أمثلة اصطناعية 100 %.
- يُمنع منعاً باتاً إدخال أي معطيات شخصية أو طبية حقيقية (أسماء، أرقام بطاقة التعريف الوطنية،
  هواتف، أو أرقام ملفات استشفائية) داخل التطبيق. وفي حال حدوث تعرض فعلي للدم، يجب اتباع
  بروتوكول الطوارئ والقيام بالتصريح القانوني الجاري به العمل في مؤسستك فوراً.

2. مراحل المشاركة والمدة التقريبية :
- المرحلة الأولى (T0 — حوالي 15 دقيقة) : قراءة هذا الإعلام، توقيع الموافقة الكتابية، سحب
  رمز مشارك عشوائي، والإجابة عن استبيان المعارف الأولي.
- الفترة التعليمية (حوالي [يُستكمل : مثال أسبوعين]) : تصفح الوحدات التعليمية في « أكاديمية SANAD »
  بشكل حر ومستقل.
- المرحلة الثانية (T1 — حوالي 20 دقيقة) : إعادة استبيان المعارف وتعبئة استبيان سهولة الاستخدام.

3. الطابع الطوعي والحق في الرفض أو الانسحاب دون أي تبعات :
- مشاركتك حرة وطوعية بالكامل. لا يطّلع أي مسؤول إداري أو ناظر قسم أو أستاذ على قرارك
  بالمشاركة أو الرفض أو على نتائجك الفردية، ولن يكون لذلك أي تأثير على مسارك المهني أو
  الدراسي أو تقييماتك.
- في حال رفضت المشاركة في البحث، يبقى النفاذ إلى المحتوى التعليمي لأكاديمية SANAD متاحاً لك
  دون أي قيد.
- طبقاً للفصل 27 من القانون الأساسي عدد 63 لسنة 2004، يمكنك سحب موافقتك والانسحاب في أي وقت
  دون تبرير ودون أي ضرر، إلى غاية تاريخ التجميع الإحصائي النهائي في [يُستكمل : التاريخ].

4. حماية المعطيات والسرية والترميز :
طبقاً لأحكام القانون الأساسي عدد 63 لسنة 2004 المؤرخ في 27 جويلية 2004 (الفصول 4، 23، 27،
30–32، 66–68) :
- لا يتم جمع اسمك أو لقبك أو رقم بطاقة تعريفك أو رقمك الوظيفي أو نتائج تحاليلك الصحية في
  ملف البحث. يقع الربط بين إجاباتك الأولى والثانية بواسطة رمز مشارك عشوائي منفصل كلياً عن
  ورقة الموافقة الموقعة.
- تبقى هذه المعطيات المرمّزة محفوظة محلياً ومحمية بكلمة مرور تحت إشراف المؤطّر الأكاديمي، ولا
  تُستعمل إلا لأغراض البحث العلمي لرسالة التخرج فقط، ولا تُنقل عبر الإنترنت أو إلى الخارج.
- لك الحق في النفاذ إلى معطياتك المرمّزة أو طلب حذفها قبل [يُستكمل : تاريخ الغلق النهائي]
  عبر تقديم رمزك لفريق البحث (الفصل 32)، وتُتلف الوثائق بعد [يُستكمل : مدة الحفظ المعتمدة]
  بمحضر إتلاف رسمي (الفصلان 45 و64). وتُعرض النتائج النهائية في شكل إحصائيات إجمالية فقط
  (الفصل 68).

--------------------------------------------------------------------------------
استمارة الموافقة الكتابية (لا يُكتب رمز المشارك في هذه الورقة)
--------------------------------------------------------------------------------
أنا الممضي(ة) أسفله (الاسم واللقب) : _____________________________________________

أُقرّ بأنني قرأت وفهمت إعلام المشاركين أعلاه، وتمكنت من طرح أسئلتي، وأوافق بمحض إرادتي الحرة
على المشاركة في دراسة التقييم التعليمي لتطبيق SANAD، مع علمي بحقي في الانسحاب دون أي تبعات،
وبالتزامي بعدم إدخال أي معطيات حقيقية داخل النموذج الأولي.

حرر بـ [يُستكمل : المدينة] في : ____ / ____ / 202__

توقيع المشارك(ة) : ________________________   توقيع الطالب(ة) الباحث(ة) : _____________________
```

---

## 9. Offline-first security recommendations

### 9.1 Legal Obligations vs. Security Best Practices vs. Technical Validation Gaps

Before specifying controls, every safeguard must be categorised rigorously so a nursing PFE prototype is neither left vulnerable nor paralysed by enterprise requirements meant for live hospitals:
1. **Verified Tunisian Statutory Obligations (`Loi 2004-63`, `Code pénal`, `Décret-loi 2023-17`):** General duty to take *"all necessary precautions"* (`Art. 18–20`), controller/subcontractor confidentiality persisting after termination (`Art. 23`), separate storage of identifiable vs research data (`Art. 67`), physician/secrecy-bound implementation (`Art. 63`), retention limit (`Art. 64`), INPDP-prescribed technical safeguards (`Art. 65`), cross-border transfer controls (`Art. 50–52`), locked physical security for OH dossiers (`Décret 2000-1985` / `Arrêté 2009`), and **ANCS** audits for public-sector health systems (`Décret-loi 2023-17`). Notice **zero statutory articles prescribe specific cryptographic libraries by name**.
2. **Engineering & Security Best Practices:** At-rest SQLCipher encryption (`AES-256`), Android Keystore key wrapping, OS/biometric app lock, `FLAG_SECURE` screenshot blocking, release obfuscation (`minifyEnabled true`), automated session timeouts, encrypted research exports.
3. **Observed Technical Validation Gaps in Current Codebase (`AES-Guardian-phase0.2`):**
   - [`DatabaseService.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/DatabaseService.ts#L53-L61) opens unencrypted `@op-engineering/op-sqlite` (`open({ name })`) — local SQLite file is readable in plaintext on rooted devices or extracted backups.
   - [`package.json`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/package.json#L23) includes **`@supabase/supabase-js` (`^2.49.1`)**, even though repo search confirmed **zero imports or network calls in `src/`**. Leaving an unused cloud SDK in dependencies invites audit scrutiny and accidental future network creep.
   - [`AndroidManifest.xml`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/src/main/AndroidManifest.xml#L5-L13) declares `android.permission.INTERNET` and `android:usesCleartextTraffic="true"` (standard React Native Metro dev defaults, but unsafe for any production/pilot release APK!) and omits `android:supportsRtl="true"`. (`android:allowBackup="false"` is already properly set!)
   - [`android/app/build.gradle`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/build.gradle#L20) currently leaves `minifyEnabled false`.
   - [`MainActivity.java`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/src/main/java/com/sanad/MainActivity.java#L1-L19) does not set `WindowManager.LayoutParams.FLAG_SECURE` to block screenshots/recents thumbnails.
   - [`boundaries.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/auth/boundaries.ts#L4-L30) and [`DemoAccountPickerScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/DemoAccountPickerScreen.tsx#L1-L78) explicitly provide password-free role switching for demo evaluation, not real authentication.
   - [`SanadSecureRandomModule.java`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/src/main/java/com/sanad/SanadSecureRandomModule.java#L11-L36) provides Java `SecureRandom` hex bytes solely for idempotency entropy, **not** encryption keys.
4. **Controls Excessive for the Synthetic-Data PFE Prototype:** Implementing full enterprise SSO/LDAP hospital integration, PKI smartcards, remote MDM wipe servers, signed remote audit streaming, external SQLCipher migration with key-recovery escrow, or continuous root attestation **on a 100% synthetic student prototype** adds fragility and cost without protecting any real personal data. Keep these strictly in **Tier 2 (Pilot)** and **Tier 3 (Production)**!

### 9.2 Comprehensive 17-Domain Offline-First Security Matrix (Three Tiers)

| # | Security Domain | Current Codebase Observation | Tier 1: Academic PFE Prototype (`Scen. 1–3`) | Tier 2: Controlled Hospital Pilot (`Scen. 4`) | Tier 3: Production Deployment (`Scen. 5`) |
|---|---|---|---|---|---|
| **1** | **Device-level access protection** | Relying on user phone lock (`minSdk 24`, `targetSdk 35`) | Require evaluator phone PIN/biometric screen lock during hospital demos | Mandatory managed device PIN/biometric + short inactivity auto-lock (`<= 5 min`) | Hospital MDM policy + hardware-backed device compliance check |
| **2** | **Local database security** | Unencrypted `op-sqlite` (`DatabaseService.ts`), WAL + `foreign_keys = ON` | Permissible **only** with synthetic data (`is_synthetic = 1`); enforce `source_context_ref = NULL` (`L936–938`) | Hard-isolated schemas; zero shared clinical/research tables; strict SQL parameterisation | Full schema partitioning + automated integrity checks |
| **3** | **Encryption at rest** | None configured (`SQLCipher` absent; `SanadSecureRandom` RNG only) | Not required for fictional synthetic rows; **required on research host laptop/USB** storing PFE SPSS files | **Mandatory best practice (`Art. 18, 65`):** SQLCipher AES-256 + Android Keystore key wrapping (never hardcoded passphrase!) | SQLCipher + Keystore StrongBox (where supported) + encrypted local/server volumes |
| **4** | **Encryption in transit** | Zero live network calls in `src/`; `usesCleartextTraffic="true"` in Manifest | Keep **100% offline**; disable cleartext in release build variant | TLS 1.3 + certificate pinning for any local hospital sync; **zero HTTP cleartext** | Mutual TLS (`mTLS`) inside hospital/MoH VPN + ANCS verification |
| **5** | **Secure backups** | `android:allowBackup="false"` verified in `AndroidManifest.xml` | Retain `allowBackup="false"` so test SQLite files never sync to personal Google accounts | Keep `allowBackup="false"` + explicit OS backup exclusion rules | Institutional encrypted OH archive backup (`Décret 2000-1985` / `Loi 88-95`) |
| **6** | **Export controls** | No `Share.` / file export code currently present (`0` hits in `src/`) | Do **not** add raw DB export in prototype; keep Academy separate | Either disable device export or enforce password/public-key encrypted OH export only (`Art. 47, 63`) | Direct authenticated transfer to OH clinical file + immutable transfer receipt |
| **7** | **Screenshots & OS previews** | No `FLAG_SECURE` in `MainActivity.java` | Screen capture allowed *only* of synthetic UI for thesis figures (no ward patients!) | Enable Android `FLAG_SECURE` on `nurse_incidents`, `care_plans`, and `clinician_private_note` screens | `FLAG_SECURE` enforced across all clinical screens + recent-apps redaction |
| **8** | **Session & authentication design** | Passwordless 5-persona switcher (`DemoAccountPickerScreen.tsx`) | Acceptable *only* because clearly labelled demo mode (`AccessScreen.tsx`) | **Remove demo switcher completely;** real institutional auth + session timeout + re-auth after backgrounding | Institutional IAM / SSO + MFA for clinician/admin roles |
| **9** | **Role-based access (`RBAC`)** | Domain guards in `boundaries.ts` + `clinician_private_note` SQL projection isolation | Verify `tech_admin` block and projection tests remain intact | Enforce backend/cryptographic key separation; nurse device holds only own record; clinician views assigned patients only | Signed RBAC tokens + per-hospital tenant isolation + clinician privilege validation |
| **10** | **Auditability** | Local `audit_events` (`AuditLogger.ts`), explicitly *not* tamper-proof (`types.ts`) | Retain local trail for workflow verification (`DEMO_DATA_RESET` etc.) | Tamper-evident hash-chained or server-replicated audit log + strict exclusion of PII in `description` | Central SIEM-compatible immutable audit log under hospital IT governance |
| **11** | **Shared-device privacy** | `resetDemoScenario` clears/reseeds all 13 tables (`L5601–5669`); `PersonalCareScreen` remembers active store role | On shared PFE demo tablets, require code-based entry for PFE surveys & wipe demo inputs between sessions (`resetDemoScenario`) | Avoid shared nurse devices for clinical follow-up; if shared ward kiosk used, enforce instant logout & per-user encryption context | Dedicated clinician/nurse credentials + zero cross-session memory/disk cache |
| **12** | **Notification content** | Generic in-app reminders (`care.reminder.*`: no HIV/serology/diagnostic text; no OS background push) | Preserve existing privacy-safe copy | Keep lock-screen OS notifications completely redacted (*"Rappel SANAD disponible"*) if push/local alarms are ever added | Strict zero-PHI notification architecture |
| **13** | **Data deletion** | `resetDemoScenario` wipes all 13 tables in transaction (`L5611–5649`) | Sufficient for synthetic reset between demonstrations | Crypto-shredding / `SQLite VACUUM` + alignment with `Loi 88-95` / `Décret 2000-1985` before erasing official OH copies | Certified institutional retention/purge schedule + `Art. 45` destruction PV |
| **14** | **Device loss** | Unencrypted local SQLite vulnerable if phone stolen without OS passcode | Low impact (synthetic only) if phone has screen lock | OS screen lock + SQLCipher key protection ensures unauthenticated thief cannot read clinical notes | Remote MDM wipe + key revocation + 72h incident escalation workflow |
| **15** | **Rooted / compromised devices** | No root/Play-Integrity detection | Inform testers not to use rooted clinical devices | Warn/block clinical mode on rooted devices or compromised debuggable APKs (`BuildConfig.DEBUG`) | Mandatory Play Integrity / root / debugger detection + signed release APK only |
| **16** | **Debug logs & accidental exposure** | `console.warn` exists in 4 runtime files (`AuditLogger`, `AccessScreen`, `WorkspaceScreen`, `PrototypeDisclaimerScreen`); clean of PII | Ensure `console.*` never prints `circumstances` or form values | Strip verbose console logs in release builds (`babel-plugin-transform-remove-console` or guarded logger) | Zero clinical/PII debug logging in production APK |
| **17** | **Software dependencies & updates** | `@supabase/supabase-js` unused in `package.json`; `minifyEnabled false` in `build.gradle`; zero external cloud analytics | **Do NOT add cloud analytics or external backends;** keep offline APK verifiable; note unused `@supabase/supabase-js` cleanup recommendation for future release | Remove unused `@supabase/supabase-js`, enable `minifyEnabled true` (R8), enforce pinned dependency hashes & signed APK updates (`SHA-256`) | Formal SBOM, signed hospital-approved release channel (no unverified sideloading), **ANCS** vulnerability review |

> [!TIP]
> **Strict No-Default-Cloud Rule:** SANAD must **not** adopt external cloud databases (including activating the dormant `@supabase/supabase-js` package), external push-notification brokers, or third-party telemetry/crash analytics (Firebase Analytics/Crashlytics/Sentry) for Scenarios 1–4. Any future hosting beyond local device storage belongs in **Tunisian institutional infrastructure** after formal legal/INPDP/ANCS review.

---

## 10. Stakeholder and responsibility matrix

| Stakeholder | Why Involvement Is Needed | What They Validate | Authority Boundaries (What They Must NOT Do) | Consultation Stage |
|---|---|---|---|---|
| **PFE Nursing Student** | Builds/adapts prototype, runs synthetic demos, coordinates approved PFE recruitment & T0/T1 collection | Software readiness, faithful data entry, pseudonymisation logistics | **No authority** to authorise ward access, approve clinical guidance, read real patient charts, or act as controller for real AES records | Stages 1–4 |
| **Academic Supervisor (`Encadrant`)** | Ensures scientific rigour, oversees thesis ethics, guards raw consent box & pseudonymised research dataset | Methodology (`Batch 2`), PFE protocol, data destruction execution | Cannot override Hospital DG access refusals, INPDP law, or *Médecin du Travail* clinical decisions | Stages 1–4 (gatekeeper) |
| **ISSI Administration & *Comité PFE*** | Validates nursing licence PFE topic & issues mandatory official *note d'appui* for hospital terrain | Pedagogical soundness, institutional facilitation letter, defense compliance | Does not substitute for Hospital DG permission or hospital OH governance | Stages 2–4 |
| **Research Ethics Body (`CEI` / Faculty Ethics Committee / `CNEM`)** | Independently protects human nurse participants (`Helsinki 2024`, `CIOMS 2016`), non-coercive recruitment & bilingual consent | Research protocol, participant info/consent drafts (French & Arabic), privacy plan | Does not replace Hospital DG administrative permission or INPDP statutory filings | Stage 3 (before Scenario 2) |
| **Hospital General Directorate (`DG`) / `DRS`** | Legal authority over hospital premises, staff time, IT policies & real-data controller obligations | Written field access (`autorisation d'accès au terrain`) for Scenario 2/3; institutional controller charter for Scenario 4 | **DG / HR managers CANNOT read individual medical/AES follow-up details (`Art. 63`, `Art. 254 CP`, `Décret 2000-1985`)** | Stage 3 (Scen. 2–3), Stage 5 (Scen. 4) |
| **Occupational Health Physician (`Médecin du Travail`)** | Statutory owner of occupational medical surveillance (`Code du travail Art. 153–155`, `Décret 2000-1985`) & clinical follow-up | Clinical content accuracy (Batch 4), urgency rules, J0/J15/M1.5/M3 milestones, real care plans (`Scen. 4`) | Must preserve strict separation from HR punitive/administrative control (`admin_reviewer`); never forced to accept non-validated app protocols | Stage 3 (Academy content review), Stage 5 (Pilot lead) |
| **Nursing Director / *Surveillant Général* / Unit Heads** | Operational scheduling & ward access facilitation during shifts | Practical timing outside clinical emergencies, communication to nursing teams | **Cannot recruit subordinates under pressure (`CIOMS`), inspect pre/post scores, or assume `Médecin du Travail` clinical authority** | Stage 3–4 (operational courtesy & non-coercive coordination) |
| **Hygiene / Infection Prevention (`EOH` / `CLIN`) & Quality / `CHST`** | Aligns SANAD educational prevention messages & aggregate CAPA with hospital infection-control policy | Standard precautions, sharps disposal rules, aggregate anonymized trends (`Scen. 4–5`) | Only receives aggregated surveillance metrics (no nominal worker health records or `clinician_private_note`) | Stage 3 (content), Stage 5–6 |
| **Hospital IT / SI Department & Technical Admin (`tech_admin`)** | Infrastructure security, hospital Wi-Fi/device compliance, future server hosting & lifecycle maintenance | APK verification, offline isolation (`Scen. 3`), server security & ANCS audit readiness (`Scen. 4–5`) | **`tech_admin` must NEVER receive clinical, declaration review, or nurse follow-up authority simply by administering the app (`boundaries.ts` `L113–117`, `Art. 63`)** | Stage 3 (if hospital hardware used), Stage 5–6 |
| **Institutional Legal Counsel & Data-Protection Liaison / INPDP** | Interprets Law 2004-63, `Bill 095/2025`, `Loi 88-95` archives & files INPDP declarations/authorisations | Lawful basis (`Art. 62`), INPDP filing completeness (`Décret 2007-3004`), multi-site conventions | Does not validate medical clinical efficacy | Before Scen. 2 (clarification) & **Mandatory Gate** before Scen. 4–5 |
| **ANCS (National Cybersecurity Agency)** | Public-sector cybersecurity audit framework under *Décret-loi n° 2023-17* | Security audit compliance for connected CHU / Ministry production deployments | Not involved in offline synthetic academic PFE prototypes (`Scen. 1–2`) | Stage 5–6 (`Scen. 4–5`) |

---

## 11. Tunisian institutional feasibility analysis

### 11.1 Structural Adoption Realities in Tunisian Healthcare Settings

1. **Multi-Layered Administrative Hierarchy:** Accessing a Tunisian CHU or regional hospital requires sequential clearance across the ISSI *Comité PFE*, the Hospital *Bureau d'Ordre / Direction Générale* (or Regional *DRS* for primary care), *Médecin Chef de Pôle*, and *Surveillant Général*. Attempting field data collection in the final 4 weeks of a semester frequently fails due to administrative turnaround alone (`2–6` weeks minimum).
2. **Occupational Health Workforce Scarcity:** While large CHUs have dedicated *Médecine du Travail* departments, peripheral hospitals and polyclinics often face acute physician under-staffing or fall under inter-enterprise *groupements* (`Code du travail Art. 153`). Designing a workflow that demands instant clinician app-triage 24/7 inside SANAD is unrealistic in peripheral settings; SANAD's offline emergency orientation + in-person medical visit reminder (`Care orientation`) is far better calibrated to Tunisian reality than tele-triage.
3. **Nursing Shift Workload & Clinical Environment:** Emergency wards, surgery, and dialysis run under heavy patient-to-nurse ratios and rotating shifts (morning/afternoon/night). A usable intervention cannot require long onboarding during duty hours; brief offline micro-modules (`Batch 3–4`) plus asynchronous T0/T1 windows (`15–20 min`) fit shift realities far better.
4. **Device Availability, BYOD Friction & Hygiene Rules:** Tunisian wards rarely issue personal work smartphones to nurses. Relying on personal phones (**BYOD**) introduces infection-control concerns (handling phones on wards), storage limits on low/mid-range Android phones, resistance to installing unknown APKs (*"Source inconnue"*), and hesitation if nurses fear monitoring. Therefore:
   - Offline lightweight APK size + optional browser/paper fallback for PFE questionnaires (`Batch 2`) reduces hardware barriers;
   - Clear non-tracking guarantees and zero-network architecture overcome distrust on personal devices.
5. **Hospital Wi-Fi & IT Restrictions:** Hospital intranets are routinely segmented or unavailable in clinical basements/wards. SANAD's **100% offline-first local SQLite architecture** is a major feasibility strength in Tunisia.
6. **Digital & Bilingual Literacy Spread:** Older nursing cohorts may prefer French administrative terms combined with clear Modern Standard Arabic explanations, whereas younger cohorts navigate smartphones fluently yet still need unambiguous RTL rendering (`android:supportsRtl="true"` fix needed before production Arabic builds).
7. **Zero-Budget Academic Constraint & Long-Term Ownership Risk:** A PFE student has virtually zero budget for cloud servers, commercial SQLCipher support contracts, MDM licenses, Google Play Console governance, or legal fees, and will graduate within months. **Clinical content updates (`PEP` regimens, regional *Médecin du Travail* contacts) and software maintenance will fail immediately post-defense unless handed to a permanent institutional host (ISSI research unit, hospital EOH/OH team, or MoH/ISST partnership).**

### 11.2 PFE Achievability Boundary vs. Post-PFE Institutional Partnership

| Strictly Achievable Within a 1-Semester Nursing PFE | Requires Post-PFE Formal Institutional Partnership |
|---|---|
| - Finalising synthetic offline prototype & fixing `Bug`/`RTL`/`dependency` hygiene.<br>- Validating educational Academy copy with supervising physician & nursing educators.<br>- Running Scenario 3 synthetic demonstrations with formal permission.<br>- Conducting Scenario 2 educational knowledge + SUS/AIM evaluation (`N ≈ 40–60`, zero real AES records stored) once ISSI, Ethics & Hospital DG sign off.<br>- Delivering complete governance, clinical validation & risk documentation for future continuation. | - Filing formal INPDP sensitive health-data authorisation (*Art. 15, 62–65*).<br>- Engineering SQLCipher/Keystore encryption, real institutional IAM auth, `FLAG_SECURE`, & signed updates.<br>- Auditing security via ANCS (*Décret-loi 2023-17*) & provisioning sovereign Tunisian servers.<br>- Integrating SANAD workflows with hospital *Médecine du Travail* archives (*Décret 2000-1985*, *Loi 88-95*) and official AT pathways.<br>- Multi-hospital MoH / CHU scaling, SLA support, & permanent clinical editorial board. |

### 11.3 Feasible Low-Budget 6-Stage Governance Pathway

```
[Stage 1] Academic Prototype (Synthetic Offline Baseline)
   |-- Gate: Supervisor code/UX review + disclaimer & privacy-notice verification
   v
[Stage 2] Expert Clinical & Linguistic Review (Academy Content + French/Arabic Instruments)
   |-- Gate: Named Médecin du Travail & nursing educator sign-off on Academy & MCQs (Batch 4/2)
   v
[Stage 3] Synthetic-Data Demonstration & Institutional Clearance (Scenario 3 -> Scenario 2 Gate)
   |-- Gate: ISSI Comité PFE + Ethics review (CEI) + Hospital DG / DRS written authorisation
   v
[Stage 4] PFE Nurse Usability & Educational Evaluation (Scenario 2 — Zero Real AES Stored)
   |-- Gate: Informed consent, random code pairing (SND-XXX), T0 -> >=2 wks Academy -> T1 + SUS/AIM, PV closeout
   v
==================================== END OF PFE SCOPE ====================================
   v  (Requires New Institutional Convention, Funding & Technical Hardening Project)
[Stage 5] Controlled Single-Hospital Real-Data Pilot Readiness & Execution (Scenario 4)
   |-- Gate: Controller convention, SQLCipher + real Auth + FLAG_SECURE, INPDP Art. 15/63/65 auth, ANCS check
   v
[Stage 6] Multi-Institution Operational Deployment (Scenario 5)
   |-- Gate: MoH/CHU interoperability accords, sovereign hosting, permanent maintenance & clinical board
```

---

## 12. Risk register

The register below incorporates all 13 mandatory prompt risks plus 2 repository-verified technical/operational risks (`R-14`, `R-15`), specifying impact, concrete controls, and blocking status across PFE vs real-data piloting.

| Risk ID | Risk Description | Affected Data / Workflow | Likelihood | Potential Impact | Concrete Mitigation | Responsible Stakeholder | Blocks Current PFE? | Blocks Future Real Pilot? |
|---|---|---|---|---|---|---|---|---|
| **R-01** | **Unauthorised processing of health data:** Entering or recording genuine nurse exposures, serologies, or diagnoses in SANAD without legal basis, INPDP filing, or medical-secrecy boundary (`Art. 14, 15, 62, 63, 87, 90`; `Art. 254 CP`) | `nurse_incidents`, `care_plans`, `clinician_private_note`, free-text `circumstances` | Medium (if testers misunderstand scope) | **Critical** (criminal/statutory violation, breach of medical secrecy) | Enforce Scenario 1/2 synthetic-only rule via `PrototypeDisclaimerScreen`; disable real patient capture during PFE; block `source_context_ref`; require INPDP + DG + OH physician gate before Scenario 4 | Student, Supervisor, Hospital DG, INPDP Liaison | **Yes if unmitigated** (mitigated by synthetic enforcement) | **ABSOLUTE BLOCKER** |
| **R-02** | **Collection of unnecessary identifiers:** Capturing nurse names, CINs, CNAM IDs, phone numbers, exact ward+date combinations, or source-patient identities | PFE questionnaire demographics, `circumstances` text, `source_context_ref` | Medium–High | **High** (unnecessary re-identifiability under `Art. 4`, privacy breach) | Hard-code `source_context_ref = NULL` (`AesGuardianDatabase.ts:936`); use `<= 4` broad demographic categories + `SND-XXX` random code cards; retain `incident.privacyNotice` warning | Student, Supervisor, Dev team | Yes if collecting CIN/names in PFE | **Yes** |
| **R-03** | **Confusion between research consent and clinical consent / app disclaimer:** Treating `PrototypeDisclaimerScreen` tap or Academy access as research consent, or confusing PFE consent with OH care consent (`Art. 30`) | Onboarding flow, PFE enrollment, future OH workflow | High if UI merges flows | **High** (invalid consent under `Art. 27, 30`, ethical non-compliance) | Keep Academy unlocked for everyone; keep PFE research consent physically/logically separate from `PrototypeDisclaimerScreen`; never imply research form equals OH medical care | Student, Supervisor, Ethics Committee (CEI) | **Yes** (invalidates study ethics) | **Yes** |
| **R-04** | **Inadequate participant information:** Omitting right to withdraw, data controller identity, aggregation limits, non-penalty assurance, or non-certified status (`Art. 31`, `Helsinki 2024`) | French & Arabic Notice d'information | Medium | **High** (defective informed consent, ethics rejection) | Use mandatory 7-section French template (Section 7) covering all Art. 31/Helsinki clauses + cognitive check with target nurses before field start | Student, Supervisor, Ethics Committee | **Yes** | **Yes** |
| **R-05** | **Reidentification of pseudonymous data:** Linking `SND-XXX` codes back to nurses via small cell combinations (`n < 5` in a specialised ward) or unseparated consent/stub files (`Art. 4, 67`) | T0/T1 SPSS/CSV tables, thesis tables | Medium (especially small hospitals) | **High** (attribution of low knowledge scores to identifiable nurses) | Decouple Box A (signed consents without code) from Dataset (code without name); bin wards/seniority broadly; suppress cells `< 5` in thesis outputs | Student, Supervisor | **Yes** (must build separation upfront) | **Yes** |
| **R-06** | **Data leakage through notifications or logs:** Displaying sensitive AES diagnoses on Android lock-screen alerts or writing free-text incidents into `console.*` / `AuditLogger` (`Art. 18, 23`) | `NotificationCentreScreen`, `care.reminder.*`, `AuditLogger.ts`, `Logcat` | Low currently (clean keys); High if extended carelessly | **High** (shoulder surfing, ADB log scraping) | Preserve generic non-clinical wording verified in `care.reminder.*`; enforce `AuditLogger` doc contract (`L45–50`); strip `console.*` logs in release builds | Dev team, Hospital IT | Mitigated now (verify in release); Yes if notifications expanded | **Yes** |
| **R-07** | **Shared-device exposure:** Multiple nurses/evaluators sharing a ward tablet or demo phone viewing previous user's role, draft incident, or PFE responses | `useDemoRoleStore`, `PersonalCareScreen`, `nurse_incidents`, PFE survey | High during ward demos / tablet evaluations | **High** (cross-user visibility, survey cross-contamination) | Run `resetDemoScenario` (`L5601`) after demos; prefer paper/sealed code or session-cleared form for PFE T0/T1 on shared tablets; real auth/auto-lock for Scenario 4 | Student, Evaluator, Hospital IT | Moderate (managed via reset & paper T0/T1) | **ABSOLUTE BLOCKER** |
| **R-08** | **Unauthorised institutional deployment:** Launching SANAD silently in a hospital ward or sharing demo APK on WhatsApp as a "real hospital AES tracker" without DG, OH, or INPDP sign-off | Distributed Android APK (`Scenario 1` escaping into `Scenario 4`) | Medium–High if APK circulated informally | **Critical** (illegal clinical practice + Law 2004-63 Art. 87/90 penalties) | Time/cohort restrict PFE APKs; retain prominent `PROTOCOLE ACADÉMIQUE PFE` banner; never distribute outside supervised Scenario 2/3 cohorts | Student, Supervisor, Hospital DG | Mitigated via restricted distribution & disclaimers | **ABSOLUTE BLOCKER** |
| **R-09** | **Inadequate clinical review:** Teaching incorrect first aid (e.g., antiseptics in ocular splash) or conflicting PEP timeframes without named *Médecin du Travail* approval (`Batch 4`) | Educational Academy modules, first-aid steps, MCQ answer keys | Medium | **Critical** (patient/nurse harm if wrong urgent action performed in real AES) | Require written clinical validation sign-off by supervising *Médecin du Travail* before publishing Academy/MCQ content (`Batch 4 Sec. 9`) | *Médecin du Travail*, Academic Supervisor | **Yes** (blocks Academy/MCQ field deployment) | **ABSOLUTE BLOCKER** |
| **R-10** | **Misuse of technical administrator privileges:** `tech_admin` (or hospital IT) reading `care_plans`, `clinician_private_note`, or real `nurse_incidents` (`Art. 63`, `boundaries.ts`) | SQLite file access, `tech_admin` role, `clinician_private_note` | Low in PFE (synthetic); High in Pilot without SQLCipher/RBAC | **Critical** (breach of medical secrecy `Art. 254 CP` & `Art. 63`) | Preserve code-level `tech_admin` clinical prohibition (`boundaries.ts:113–117`); encrypt SQLite with clinician/user keys not accessible to IT admin in Pilot | Hospital IT, OH Physician, Dev team | No (synthetic only) | **ABSOLUTE BLOCKER** |
| **R-11** | **Retention beyond necessity (`Art. 64`) or conflict with statutory archives (`Décret 2000-1985` / `Loi 88-95`):** Holding PFE research records indefinitely on student laptop OR deleting official pilot OH records unlawfully | Student PC, USB backups, future pilot SQLite | High if left unmanaged post-graduation | **High** (illegal retention `Art. 64` or illegal public archive loss `Loi 88-95`) | Define explicit retention date & signed `Art. 45` destruction PV for PFE files; mandate hospital archive integration policy before Pilot | Student, Supervisor, Hospital Archives / Legal | Moderate (set timeline in consent upfront) | **ABSOLUTE BLOCKER** |
| **R-12** | **Unclear withdrawal and deletion procedures:** Participant asks to withdraw after T0 without clear mechanism or after irreversible aggregation (`Art. 27, 32`) | PFE pre/post code workflow, Box A/B handling | Medium | **Medium–High** (breach of `Art. 27/32` rights & trust) | State exact pre-aggregation withdrawal deadline in Consent Notice; provide `SND-XXX`-based retrieval/shredding path prior to lock | Student, Supervisor | **Yes** (fix in protocol pre-ethics) | **Yes** |
| **R-13** | **Unapproved cross-institution data sharing:** Exporting CHU data across hospitals or to external university servers / WhatsApp / Google Drive (`Art. 47, 50–52`) | Cloud sync, Excel exports, inter-hospital pilot sharing | Medium (common informal shortcut!) | **Critical** (`Art. 86` up to 5 yrs if cross-border without INPDP authorisation) | Explicitly **forbid** Google Drive/Gmail/WhatsApp transfer of raw questionnaires; keep data strictly offline/local in Tunisia; require inter-hospital agreements for Scenario 5 | Student, Hospital DG, INPDP, IT | **Yes** (operational rule) | **ABSOLUTE BLOCKER** |
| **R-14** | **Conflation with statutory AT/MP declaration:** Exposed nurse believes logging inside SANAD fulfills the mandatory 24–48h employer/CNAM filing (`Loi 94-28` / `95-56`), forfeiting legal coverage | Pillar 2 (`nurse_incidents`) & Academy messaging | High unless strongly signposted | **Critical** (loss of statutory occupational compensation rights!) | Keep persistent warning banner on capture/Academy screens confirming SANAD is **NOT** a legal AT declaration and linking to OH/HR procedure | Clinical Reviewers, Hospital HR/OH, UI team | Yes (clarity in Academy/demo text) | **ABSOLUTE BLOCKER** |
| **R-15** | **Dormant network/build attack surface & RTL gaps:** Presence of unused `@supabase/supabase-js`, `INTERNET` permission + `usesCleartextTraffic="true"`, `minifyEnabled false`, missing `FLAG_SECURE` & missing `android:supportsRtl="true"` | `package.json`, `AndroidManifest.xml`, `build.gradle`, `MainActivity.java` | Verified present in current repo | **Medium** for synthetic prototype; **High** for Scenario 4 security & Arabic UI integrity | Keep Scenario 1–3 offline & synthetic; **mandatory pre-pilot remediation:** remove unused Supabase dependency, disable cleartext traffic, add `FLAG_SECURE`, enable R8, add `supportsRtl="true"` | Engineering team, Hospital IT | Low for English/French offline synthetic; check Arabic RTL before AR field tests | **ABSOLUTE BLOCKER** |

---

## 13. Three governance checklists

**Exact Classification Legend (Required Standard):**
- **`[Confirmed requirement]`** — Legally mandated by verified Tunisian statute/decree, international ethics baseline, or immutable safety boundary.
- **`[Strong recommendation]`** — High-value engineering or ethical best practice strongly advised to prevent leakage or audit failure.
- **`[Institution-specific requirement]`** — Condition determined by host hospital, ISSI, university CEI, or MoH policy rather than one single national PFE manual.
- **`[Requires legal or ethics clarification]`** — Provision whose exact applicability to this specific study/pilot requires written sign-off from Tunisian legal counsel, INPDP, or Ethics Committee.
- **`[Not applicable to the current synthetic-data prototype]`** — Control triggered only by genuine personal/health data or multi-institution deployment.

---

### Checklist A — Academic Prototype (`Scenario 1 & Scenario 3 Synthetic Demonstrations`)

*Verify every item before demonstrating the APK/emulator on campus or in a hospital using fictional records only.*

| # | Verification Item | Classification Label |
|---|---|---|
| A-01 | Confirm database contains **100% synthetic data (`is_synthetic = 1`)** with zero real patient names, nurse names, CINs, or lab results | `[Confirmed requirement]` |
| A-02 | Verify `PrototypeDisclaimerScreen` gate and `incident.privacyNotice` remain enabled and legible in French & Arabic | `[Confirmed requirement]` |
| A-03 | Verify `source_context_ref` remains blocked (`NULL` only) at database validation (`AesGuardianDatabase.ts:936–938`) | `[Confirmed requirement]` |
| A-04 | Verify `android:allowBackup="false"` remains enabled in `AndroidManifest.xml` | `[Strong recommendation]` |
| A-05 | Keep demo devices **offline** (no hospital intranet Wi-Fi connection, no external analytics SDK, no active `@supabase/supabase-js` usage) | `[Strong recommendation]` |
| A-06 | Obtain explicit **Hospital Director / Ward Head permission** before bringing demonstrator phone/laptop into clinical hospital premises (`Scenario 3`) | `[Institution-specific requirement]` |
| A-07 | Enforce **no photography / screen-capture of real clinical rooms, whiteboards, or staff/patient faces** during hospital demonstrations | `[Confirmed requirement]` |
| A-08 | Run `resetDemoScenario` after hands-on demonstrations if visitors typed test text into forms | `[Strong recommendation]` |
| A-09 | Confirm whether informal feedback observed during a hospital demo stays non-systematic vs becomes evaluable thesis data (if recorded -> stop and switch to Checklist B) | `[Requires legal or ethics clarification]` |
| A-10 | Verify Arabic RTL UI layout (`supportsRtl`) on target demo Android phones if demonstrating in Arabic | `[Strong recommendation]` |
| A-11 | Implement SQLCipher AES-256 at-rest DB encryption, institutional SSO, or ANCS penetration audit | `[Not applicable to the current synthetic-data prototype]` |
| A-12 | File INPDP Art. 15 health-data authorisation for 100% fictional dataset (`is_synthetic = 1`) | `[Not applicable to the current synthetic-data prototype]` |

---

### Checklist B — PFE Study Involving Nurses (`Scenario 2 Pre-Recruitment & Data Collection Gate`)

*Must be verified and signed off **before** approaching nurses, distributing T0 questionnaires, or gathering SUS/AIM data.*

| # | Verification Item | Classification Label |
|---|---|---|
| B-01 | Obtain **ISSI *Comité PFE* pedagogical approval** and official **ISSI *note d'appui*** covering final protocol & instruments | `[Institution-specific requirement]` |
| B-02 | Obtain written **Hospital General Directorate (`DG`) / Regional Health Directorate (`DRS`)** field access authorisation (`autorisation d'accès au terrain`) | `[Confirmed requirement]` |
| B-03 | Submit protocol, pseudonymisation plan, and FR/AR notices to competent **Ethics Committee (`CEI` / university committee)** — confirm in writing whether full review or formal exemption applies | `[Requires legal or ethics clarification]` |
| B-04 | Confirm with ISSI/university legal liaison whether student PFE pre/post knowledge survey requires **INPDP prior declaration (`Art. 7`)** or falls under existing institutional exemption | `[Requires legal or ethics clarification]` |
| B-05 | Obtain written **clinician validation (`Médecin du Travail`)** for every Academy clinical statement and knowledge MCQ answer key (`Batch 4` & `Batch 2`) | `[Confirmed requirement]` |
| B-06 | Implement **non-coercive recruitment (`CIOMS 2016`)**: ensure ward *surveillants*, HR managers, and clinical tutors neither recruit subordinates nor see opt-in/score records | `[Confirmed requirement]` |
| B-07 | Guarantee **100% unlocked Academy access** regardless of whether a nurse participates, declines, or withdraws from research (`Batch 2`, `Art. 30`) | `[Confirmed requirement]` |
| B-08 | Prepare final approved **French & Arabic Notice d'information + Written Informed Consent** (`Art. 27, 30, 31, 32, 66–68`) with all `[À compléter]` institutional contacts filled and verified | `[Confirmed requirement]` |
| B-09 | Operationalise **random sealed participant code cards (`SND-XXX`)** + separated locked storage (Consent Box A vs coded Research Dataset, zero CIN/names/badges) (`Art. 67`) | `[Strong recommendation]` |
| B-10 | Enforce **strict non-recording of real AES incidents**: instruct participants explicitly not to type real exposures into SANAD during the evaluation | `[Confirmed requirement]` |
| B-11 | Set password-protected/encrypted local offline storage for exported SPSS/CSV research tables (ban personal Gmail/WhatsApp/Google Drive sync) | `[Strong recommendation]` |
| B-12 | Define exact T1 cutoff date for withdrawal (`Art. 27/32`), aggregate-only publication rule (`Art. 68`, cell suppression `n < 5`), and post-defense **Art. 45 destruction PV schedule** | `[Confirmed requirement]` |
| B-13 | Complete French/Arabic cognitive debriefing (`n ≈ 5–10` testers per `Batch 2`) and lock per-participant language (`FR` or `AR`) across T0 and T1 | `[Strong recommendation]` |
| B-14 | Enforce SQLCipher DB encryption inside the prototype for nurses' real workplace AES serology records | `[Not applicable to the current synthetic-data prototype]` |

---

### Checklist C — Real-Data Institutional Pilot (`Scenario 4 & Pre-Conditions Toward Scenario 5`)

*Every item below must be satisfied **beyond PFE completion** before processing a single genuine occupational AES exposure in a Tunisian hospital.*

| # | Verification Item | Classification Label |
|---|---|---|
| C-01 | Designate host **Healthcare Institution (`DG`)** as legal **Data Controller (`responsable du traitement`)** via signed Institutional Pilot Charter & written processor confidentiality deeds (`Art. 18–23`) | `[Confirmed requirement]` |
| C-02 | Confirm exact **Art. 62 legal basis** (`62(1)` consent vs `62(2)/(4)` statutory OH/care duty + `Code du travail Art. 153–155`) and clear boundary from `Loi 94-28` / `95-56` AT filing | `[Requires legal or ethics clarification]` |
| C-03 | Submit complete dossier & obtain **explicit prior INPDP authorisation** (`Art. 15, 63, 65`, `Décret 2007-3004`; check **Bill 095/2025** enactment status) | `[Confirmed requirement]` |
| C-04 | Enforce **`Art. 63` & `Art. 254 CP` clinical secrecy**: ensure clinical plans and `clinician_private_note` are accessible exclusively to named *Médecin du Travail* / bound clinicians; keep `admin_reviewer` & `tech_admin` isolated | `[Confirmed requirement]` |
| C-05 | Replace `DemoAccountPickerScreen` / `boundaries.ts` demo switcher with **real institutional/OS authentication, RBAC tokens, and auto-lock timeout** | `[Confirmed requirement]` |
| C-06 | Implement **at-rest SQLCipher AES-256 encryption** + Android Keystore key management on mobile storage (`Art. 18, 65`) | `[Strong recommendation]` |
| C-07 | Remediate repository security gaps: remove dormant `@supabase/supabase-js`, set `usesCleartextTraffic="false"`, enable `minifyEnabled true` (R8), add `FLAG_SECURE`, add `supportsRtl="true"`, strip debug logs | `[Strong recommendation]` |
| C-08 | Harmonise **hospital public archive retention rules (`Loi 88-95 Art. 16` 100 yrs; `Décret 2000-1985` ≥ 10 yrs; `Arrêté 21 Jul 2009`)** with mobile record sync & deletion (`Art. 64`) | `[Requires legal or ethics clarification]` |
| C-09 | Confirm **sovereign Tunisian hosting** (or obtain explicit `Art. 50–52` INPDP transfer authorisation if any non-Tunisian server is ever contemplated) | `[Confirmed requirement]` |
| C-10 | Complete **security audit / penetration testing** aligned with **ANCS** (*Décret-loi n° 2023-17*) prior to live CHU intranet or server connection | `[Institution-specific requirement]` |
| C-11 | Establish written **named *Médecin du Travail* sign-off** (`PV-*`) on all local protocols, antiseptics, referral numbers, and follow-up schedules | `[Confirmed requirement]` |
| C-12 | Implement tamper-evident/server-synced audit logs, MDM/lost-device wipe procedure, and breach-response escalation SOP | `[Strong recommendation]` |
| C-13 | Obtain formal sign-off from Hospital **Medical Committee, EOH/CLIN, CHST, Legal Affairs, and IT** | `[Institution-specific requirement]` |
| C-14 | Execute multi-hospital data-sharing conventions & MoH interoperability framework (required for **Scenario 5** scale-up) | `[Institution-specific requirement]` |

---

## 14. Unresolved legal and institutional questions

These questions **cannot be resolved through literature search or software design alone** and require formal written adjudication by authorised Tunisian bodies:

1. **PFE Declaration Boundary (`Art. 7` vs Institutional Umbrella):** Does a single-student nursing PFE collecting purely **pseudonymous knowledge test scores and SUS/AIM usability ratings** (with zero health history or direct PII, stored offline under ISSI/supervisor custody) require an individual student `Art. 7` declaration to the **INPDP**, or does it fall under an existing institutional university framework or purely non-personal thresholds once random sealed code cards have zero lookup key? *(Authority: University Legal Counsel / INPDP).*
2. **INPDP Operational Procedures Under Pending Reform (`Proposition de loi n° 095/2025` & Member Mandates):** Given public commentary regarding expired INPDP board mandates and the pending parliamentary review of Bill `095/2025` (`14 July 2025`), what is the **current practical filing turnaround and receipt validity** for new `Art. 15` / `Art. 63` health-data authorisation dossiers if Scenario 4 proceeds in `2026–2027`? *(Authority: Tunisian Legal Counsel / INPDP).*
3. **Competent Ethics Committee for ISSI PFE Studies:** Where a Tunisian ISSI (*Institut Supérieur des Sciences Infirmières*) does not house an OHRP-registered biomedical IRB of its own, which specific affiliated Faculty of Medicine *Comité d'Éthique* (`CEI`) or Regional Health Directorate body holds jurisdiction to issue ethical clearance for Scenario 2 nursing educational research? *(Authority: ISSI Direction / Affiliated University).*
4. **Source-Patient Contextual Status Under `Art. 14` & `Art. 62`:** Even if SANAD maintains `source_context_ref = NULL` and records only *nurse-known categorical source context* (`source_context_status`), does recording *"source known — context only"* by a nurse constitute indirect third-party patient health data requiring physician-only entry (`Art. 63`) in Scenario 4? *(Authority: Tunisian Health-Law Counsel & Hospital *Médecin du Travail*).*
5. **Hospital Archiving Tension (`Loi 88-95 Art. 16` vs `Décret 2000-1985` vs Mobile Purge):** In a real-data hospital pilot (`Scenario 4`), if an employee AES record is temporarily documented in SANAD before transcription into the official *dossier médical de santé au travail* (*Arrêté du 21 juillet 2009*, ≥ 10 years retention / 100-year public archive rule), is SANAD classified as a **personal memory aid purgeable after clinical handover** or as a **regulated primary hospital archive** subject to `Loi 88-95` sorting bans? *(Authority: Hospital *Archives*, Legal Affairs & *Archives Nationales*).*
6. **ANCS Applicability Threshold (`Décret-loi n° 2023-17`):** Under `Décret-loi n° 2023-17`, would an offline hospital-issued mobile app syncing locally inside one CHU's occupational-health intranet trigger mandatory external **ANCS** audit certification before a time-limited Scenario 4 pilot? *(Authority: CHU IT Directorate / *Ministère de la Santé* CIMS / ANCS).*
7. **Retention Duration After PFE Defense:** What exact post-defense retention duration (`1 year`, `3 years`, or `5 years`) does the host ISSI / University mandate for paper research consent slips and raw coded T0/T1 spreadsheets before mandatory `Art. 45` destruction? *(Authority: ISSI *Conseil Scientifique* / Academic Supervisor).*
8. **Post-Graduation Ownership & Clinical Maintenance:** If Scenario 2 proves positive educational impact, which institutional entity (ISSI research lab, CHU *Service de Médecine du Travail*, or *ISST* / MoH) would legally own source code, APK signing keys, and annual clinical updates? *(Authority: ISSI, Host Hospital DG, Ministry of Health).*

---

## 15. Consolidated bibliography with primary-source links

### A. Verified Tunisian Legislation & Implementing Regulations

1. **République Tunisienne.** *Loi organique n° 2004-63 du 27 juillet 2004 portant sur la protection des données à caractère personnel.* *JORT* (27 July 2004). Verified Articles `3, 4, 6, 7–8, 14–15, 18–20, 23–24, 26–32, 45, 47, 50–52, 54, 62–68, 86–90` via official and legal repositories: [legislation-securite.tn](https://legislation-securite.tn), [jurisitetunisie.com](https://www.jurisitetunisie.com), [mtc.gov.tn](https://www.mtc.gov.tn), [ins.tn](https://www.ins.tn) `[Accessed 29 November 2026]`.
2. **République Tunisienne.** *Décret n° 2007-3004 du 27 novembre 2007, fixant les conditions et les procédures de déclaration et de demande d'autorisation pour le traitement des données à caractère personnel, ainsi que les conditions et les procédures de retrait de l'autorisation ou d'interdiction du traitement.* *JORT n° 96* (30 Nov 2007), pp. 4039–4041. Available via [legislation-securite.tn](https://legislation-securite.tn) / [ilo.org](https://www.ilo.org) `[Accessed 29 November 2026]`.
3. **Assemblée des représentants du peuple (ARP, Tunisie).** *Proposition de loi organique n° 095/2025 relative à la protection des données à caractère personnel* (14 July 2025, 132 articles — pending legislative reform). Legal commentary status verified via [elair-avocat.com](https://www.elair-avocat.com) / [bkassocies.tn](https://www.bkassocies.tn) `[Accessed 29 November 2026]`.
4. **République Tunisienne.** *Code pénal tunisien — Article 254* (obligation de secret professionnel médical et sanction de sa révélation illicite). `[Accessed 29 November 2026]`.
5. **République Tunisienne.** *Décret n° 93-1155 du 17 mai 1993 portant Code de déontologie médicale* (secret professionnel du médecin et responsabilité vis-à-vis des auxiliaires). `[Accessed 29 November 2026]`.
6. **République Tunisienne.** *Code du travail (tel que modifié par la Loi n° 96-62 du 15 juillet 1996) — Articles 153 à 155* ; **Décret n° 2000-1985 du 12 septembre 2000** *portant organisation et fonctionnement des services de médecine du travail*, *JORT n° 76* (22 Sep 2000), pp. 2250–2253 ; et **Arrêté du 21 juillet 2009** *fixant les modèles de fiche d'entreprise, dossier médical et fiche d'aptitude* (conservation ≥ 10 ans). Verified via [isst.nat.tn](https://www.isst.nat.tn), [social.gov.tn](https://www.social.gov.tn), [jort.tn](https://www.jort.tn) `[Accessed 29 November 2026]`.
7. **République Tunisienne.** *Loi n° 94-28 du 21 février 1994* (secteur privé) et *Loi n° 95-56 du 28 juin 1995* (secteur public) *portant régime de réparation des préjudices résultant des accidents du travail et des maladies professionnelles.* Verified via [justice.gov.tn](https://www.justice.gov.tn) `[Accessed 29 November 2026]`.
8. **République Tunisienne.** *Loi n° 88-95 du 2 août 1988 relative aux archives* (**Articles 4 et 16**, délai de 100 ans à compter de la naissance pour les dossiers individuels à caractère médical) et *Décret n° 88-1981 du 13 décembre 1988*. Verified via [archives.nat.tn](https://www.archives.nat.tn) and [legislation-securite.tn](https://legislation-securite.tn) `[Accessed 29 November 2026]`.
9. **République Tunisienne.** *Décret-loi n° 2023-17 du 11 mars 2023 relatif à la cybersécurité* (instituant l'Agence Nationale de la Cybersécurité — **ANCS**). Verified via [legislation-securite.tn](https://legislation-securite.tn) `[Accessed 29 November 2026]`.
10. **République Tunisienne.** *Décret n° 90-1401 du 3 septembre 1990 fixant les modalités de l'expérimentation médicale ou scientifique des médicaments destinés à la médecine humaine* (cadre historique de l'expérimentation biomédicale). `[Accessed 29 November 2026]`.

### B. Tunisian Research Ethics & Nursing PFE Institutional Authorities

11. **Comité National d'Éthique Médicale (CNEM — Tunisie).** *Institution consultative nationale d'éthique médicale créée en 1995.* Overview verified via [leaders.com.tn](https://www.leaders.com.tn) `[Accessed 29 November 2026]`.
12. **Comité d'Éthique de la Faculté de Médecine de Monastir (CEFMM).** *Cadre d'évaluation éthique des protocoles universitaires en santé.* Available: [fmm-rnu.tn](https://www.fmm-rnu.tn) `[Accessed 29 November 2026]`.
13. **Comité d'Éthique Bio-Médicale (CEBM) — Institut Pasteur de Tunis.** *Enregistrement OHRP et gouvernance des études cliniques/épidémiologiques.* Available: [pasteur.tn](https://www.pasteur.tn) `[Accessed 29 November 2026]`.
14. **Instituts Supérieurs des Sciences Infirmières (ISSI — Tunisie).** *Procédures institutionnelles d'autorisation de terrain PFE en sciences infirmières (Comité PFE, note d'appui, Direction Générale / DRS).* Documented via [issig.tn](https://www.issig.tn) / [upsat.tn](https://www.upsat.tn) `[Accessed 29 November 2026]`.

### C. International Research Ethics Standards

15. **World Medical Association (WMA).** *Declaration of Helsinki — Ethical Principles for Medical Research Involving Human Participants* (10th major revision adopted by the 75th WMA General Assembly, Helsinki, Finland, **October 2024**). Available: [wma.net](https://www.wma.net) `[Accessed 29 November 2026]`.
16. **Council for International Organizations of Medical Sciences (CIOMS) & World Health Organization (WHO).** *International Ethical Guidelines for Health-related Research Involving Humans.* 4th ed. Geneva: CIOMS; **2016**. Available: [cioms.ch](https://cioms.ch) `[Accessed 29 November 2026]`.

### D. Directly Audited SANAD Codebase & Programme Deliverables

17. **Core DB & Schema:** [`DatabaseService.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/DatabaseService.ts#L53-L61), [`AesGuardianDatabase.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/AesGuardianDatabase.ts#L110-L5670), [`types.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/database/types.ts#L1-L910).
18. **Authorization & Audit:** [`boundaries.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/auth/boundaries.ts#L1-L235), [`AuditLogger.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/core/audit/AuditLogger.ts#L1-L76).
19. **UI, Onboarding & Storage:** [`AccessScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/AccessScreen.tsx#L1-L97), [`PrototypeDisclaimerScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/PrototypeDisclaimerScreen.tsx#L1-L190), [`DemoAccountPickerScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/DemoAccountPickerScreen.tsx#L1-L100), [`NurseIncidentCaptureScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/NurseIncidentCaptureScreen.tsx#L138-L362), [`PersonalCareScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/PersonalCareScreen.tsx#L46-L245), [`ClinicianCarePlanScreens.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/ClinicianCarePlanScreens.tsx#L1-L455), [`AesGuardianProfileScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/AesGuardianProfileScreen.tsx#L1-L142), [`HelpGlossaryScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/HelpGlossaryScreen.tsx#L1-L100), [`NotificationCentreScreen.tsx`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/screens/NotificationCentreScreen.tsx#L1-L95), [`onboardingStorage.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/utils/onboardingStorage.ts#L1-L82), [`care-follow-up-reminders.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/features/aes-guardian/care-follow-up-reminders.ts#L1-L49), [`localization/index.ts`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/src/localization/index.ts#L24-L3974).
20. **Android & Dependency Manifests:** [`package.json`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/package.json#L1-L56), [`AndroidManifest.xml`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/src/main/AndroidManifest.xml#L1-L26), [`android/app/build.gradle`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/build.gradle#L10-L36), [`SanadSecureRandomModule.java`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/src/main/java/com/sanad/SanadSecureRandomModule.java#L1-L37), [`MainActivity.java`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/android/app/src/main/java/com/sanad/MainActivity.java#L1-L19).
21. **Aligned Programme III & II Reports:** [`SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Research_Programme_III_Batch_1_Tunisian_Clinical_Validation.md), [`SANAD_Research_Programme_III_Batch_2_PFE_Questionnaire_and_Evaluation_Methodology.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Research_Programme_III_Batch_2_PFE_Questionnaire_and_Evaluation_Methodology.md), [`SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Research_Programme_III_Batch_3_Nursing_Needs_UCD.md), [`SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md`](file:///c:/Users/User/Desktop/sure/AES-Guardian-phase0.2/docs/SANAD_Research_Programme_III_Batch_4_Bilingual_Medical_Content_Validation.md).

---

> [!IMPORTANT]
> **End of SANAD Research Programme III — Batch 5.** No source code, schema, dependency, Android configuration, or application workflow was altered. Every implementation change recommended in Sections 9 and 13 requires explicit confirmation and engineering scheduling outside this research task.
