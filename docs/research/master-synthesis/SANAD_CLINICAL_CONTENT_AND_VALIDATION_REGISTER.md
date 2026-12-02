# SANAD — Clinical Content and Validation Register

**Compiled:** 29 November 2026  
**Repository baseline:** `migration/aes-guardian` @ `490a302`  
**Purpose:** Authoritative register of clinical content, protocol decisions, guideline reconciliation, FR–AR terminology standards, localization defects, and the physician sign-off ledger. All clinical content in SANAD must pass through this register before publication.

> [!CAUTION]
> No clinical content (including rules that appear self-evident, such as "do not squeeze the wound") may be published in SANAD without reaching `approved` status in the 5-state governance lifecycle and receiving the sign-off of a named Tunisian Médecin du Travail or infectious-disease specialist AND a bilingual Arabic clinical reviewer. The sign-off ledger below records all items currently at `pending_physician_approval`.

---

## Part 1 — Authoritative Tunisian Clinical Baseline vs International Guidelines

### 1.1 First-Aid Protocol (Immediate Management — Percutaneous Exposure)

| Source | Protocol | Duration | Agent |
|--------|----------|----------|-------|
| **Guide National AES 2025 (Tunisia)** p. 13 | "Nettoyage à l'eau courante avec du savon. Rinçage et séchage. Application locale d'antiseptiques." | Not specified | No agent named |
| **WHO Jul 2024** | Soap and water; warns against caustic/irritating agents (bleach) | — | Soap + water only |
| **CDC Sep 2025** (Kofman) | Soap and water; no strong antiseptic recommendation | — | Soap + water |
| **INRS AA 775 (France)** | Soap + water wash, then 5-min soak | **5 minutes** | Dakin / 1:5 Javel / Betadine / 70% alcohol |
| **GERES / HAS (France)** | Same as INRS | 5 minutes | Dakin / Javel / Betadine |
| **`clinicalProtocolConfig.ts`** (current repo) | `['wash','rinse','antiseptic']` + countdown | **300 seconds (5 min)** | Generic; `validationStatus: 'pending_physician_approval'` |
| **`urgencemonastir.com` CHU Monastir** | Dakin/Javel soak | Varies | Dakin/Javel |

**Reconciliation verdict (Decision C-1):**  
The Guide National 2025 is intentionally generic (no product, no duration). WHO/CDC 2025 advise against caustic agents. INRS/GERES represent French hospital practice. The current 300s timer and agent choice in `clinicalProtocolConfig.ts` require **named Tunisian physician sign-off before any display**. SANAD must NOT default to Dakin/Javel without approval. Recommended holding position: teach generic soap-and-water wash as the universal anchor; defer antiseptic agent/duration to `Protocole dépendant de l'établissement` with physician sign-off.

**Status: `pending_physician_approval` — CRITICAL BLOCKER (CR-01, CR-04, Decision C-1)**

---

### 1.2 First-Aid Protocol — Ocular & Mucosal Exposure

| Source | Protocol | Duration |
|--------|----------|----------|
| Guide National AES 2025, p. 13 | "Rinçage abondant au sérum physiologique ou à l'eau pendant au moins 5 minutes" | **≥ 5 minutes** |
| INRS AA 775 | Rinçage oculaire | **≥ 5 minutes** |
| CHU Monastir emergency sheet (`urgencemonastir.com`) | Rinçage oculaire | **5–10 minutes** |
| OSHA 29 CFR 1910.1030 / ANSI Z358.1 | Emergency eyewash | **10–15 minutes** |

**Reconciliation verdict (Decision on CR-03 / CR-Q02):**  
Three duration ranges exist (≥ 5, 5–10, 10–15 min). The Guide 2025 (≥ 5 min) is Tunisia's primary authority. Teaching *"au moins 5 minutes (voire 5 à 10 minutes selon le protocole du service)"* without delaying consultation is a defensible middle-ground position requiring physician confirmation. Antiseptic is **contraindicated for eye/mucosal** — this is standard. The current `UrgentFirstAidScreen.tsx` hardcodes `['wash','rinse','antiseptic']` + 300s for ALL exposures without branching — this is a **patient safety defect** (GAP-02).

**Status: `pending_physician_approval` — CRITICAL BLOCKER (CR-03, CR-Q02)**

---

### 1.3 First-Aid — Prohibited Actions

| Prohibition | Guide National 2025 | WHO/CDC | Consensus |
|------------|---------------------|---------|-----------|
| Make the wound bleed (faire saigner) | ✅ Prohibited (p. 13) | ✅ | Universal |
| Suck the wound | ✅ Prohibited | ✅ | Universal |
| Apply tourniquet | ✅ Prohibited | ✅ | Universal |
| Squeeze/compress the wound | Implied (not to make bleed) | ✅ | Universal in clinical literature |

**Current localization defect (EV-CODE-007):**  
`src/localization/index.ts:L3131` translates *"Attention : ne pas faire saigner la plaie."* as `'تنبيه: لا تجعل الجرح ينزف.'` — this omits the squeezing/compression reflex (`لا تعصر`).  
**Recommended correction:** `'تنبيه: لا تعصر الجرح ولا تحاول إدماءه!'`  
**Status: Pending Arabic clinical + language reviewer sign-off (CR-Q03)**

---

### 1.4 Medical Consultation Timing vs Declaration Timing

| Parameter | Source | Value |
|-----------|--------|-------|
| Urgent consultation timing | HAS/ANRS Jul 2024 | ≤ 4h ideal; not futile > 4h |
| PEP initiation cutoff | WHO Jul 2024 | < 24h ideal; ≤ 72h absolute cutoff |
| PEP initiation cutoff | HAS Jul 2024 | > 48h = futile |
| Consultation guideline (Tunisia) | Guide National 2025 p. 13 | "Dans les 4 heures" |
| **Declaration deadline (Tunisia)** | **Guide 2025 Tableau III p. 18** | **24–48 hours** |
| Conflation in Guide p. 13 | "la déclaration doit se faire dans les 4 heures et le délai ne doit pas dépasser les 48 heures" | **Editorial conflation — 4h = consultation; 48h = declaration** |

**Reconciliation (Decision H-1):**  
SANAD must cleanly separate: (1) urgent medical *consultation* target (as soon as possible / dès les premières heures / 72h PEP ceiling) from (2) administrative OH *déclaration* (24–48h per Tableau III). Never imply consultation is useless after 4h or 72h — HBIG ≤ 72h, HCV early DAA, baseline J0, psychological support, and AT rights all remain valid beyond those windows.

**Status: `pending_physician_approval` (CR-13, CR-14, Decision H-1)**

---

### 1.5 Follow-Up Milestones

| Milestone | Tunisia Guide 2025 | DSSB ARV 2022 | WHO Jul 2024 | CDC Sep 2025 |
|-----------|-------------------|---------------|--------------|--------------|
| J0 (Day 0 baseline) | ✅ Specified | ✅ | ✅ | ✅ |
| J15 (2-week) | ✅ Conditional | Conditional (PEP adherence) | Not specified | ❌ Dropped routine asymptomatic PEP toxicity |
| M1.5 / 45 days | ✅ Specified | — | — | — |
| M3 / 90 days | ✅ Specified | — | — | — |
| S6 / ~6 weeks HCV RNA | ✅ For HCV-viremic source | ✅ | — | Conditional |
| S12 HIV / 12 weeks | **CONTRADICTORY in Guide (3 statements)** | — | Not standard | — |
| M6 / 6 months | ❌ ABSENT from Guide 2025 | ❌ | ❌ | ❌ |

**Key guidance for SANAD:**  
- Never auto-generate or prescribe follow-up dates — these are clinician-defined only
- M6 must NOT be taught as a universal rule
- J15 is conditional only (pending physician sign-off for `PV-5` configuration)
- S12 HIV has three mutually contradictory statements in Guide 2025 — requires physician resolution (Decision G-1)

**Status: `pending_physician_approval` (CR-09, CR-10, CR-11, Decisions G-1, G-2, F-1)**

---

### 1.6 Anti-HBs Protective Threshold Dispute

| Source | Threshold |
|--------|-----------|
| Guide National AES 2025, p. 15 | ≥ 10 mUI/ml (general minimum) |
| STPI/STGE HBV Recommendations 2019, p. 51 | **> 100 UI/L strongly recommended for HCWs** |

**Decision F-1:** Physician must designate which threshold applies to Tunisian HCWs in SANAD content and the PFE MCQ Item E2.  
**Status: `pending_physician_approval` (CR-11, Decision F-1)**

---

## Part 2 — Clinical Approval Register (Complete)

| ID | Clinical Item | Current Status | Decision Required |
|----|--------------|---------------|-------------------|
| CR-01 | Skin first-aid sequence (wash → soap → rinse → antiseptic, with agent/duration) | `pending_physician_approval` | Decision C-1 |
| CR-02 | Wound-bleed prohibition wording (FR) | `approved_by_guide` pending formal supervisor sign-off | Decision C-1 adjacent |
| CR-03 | Ocular/mucosal rinse (≥ 5 min; no antiseptic) + branching on UrgentFirstAidScreen | `pending_physician_approval` — CRITICAL BLOCKER | Decision CR-Q02 |
| CR-04 | No named antiseptic pending C-1 | `pending_physician_approval` | Decision C-1 |
| CR-05 | Tourniquet prohibition | `approved_by_guide` | None |
| CR-06 | Suction prohibition | `approved_by_guide` | None |
| CR-07 | 72h PEP ceiling with "do not delay, see physician" framing | `approved_by_guide` | H-1 adjacent |
| CR-08 | PEP drug names (TDF+3TC+DTG etc.) | **WITHDRAWN FROM SCOPE** | — |
| CR-09 | S6 HIV serology conditionality | `disputed` — awaiting G-2 | Decision G-2 |
| CR-10 | S12 HIV serology | `disputed` — 3 contradictory Guide statements | Decision G-1 |
| CR-11 | Anti-HBs threshold (≥ 10 vs > 100 UI/L for HCWs) | `disputed` | Decision F-1 |
| CR-12 | Excluded non-hematic fluids (urine without blood, tears, saliva, sweat, nasal secretions) | `approved_by_DSSB` — supervisor confirmation | — |
| CR-13 | ≤ 4h consultation framing (without implying futility > 4h) | `conditional` | Decision H-1 |
| CR-14 | 24–48h declaration timeline (OH administrative) | `draft` — awaiting physician | Decision H-1 |
| CR-15 | OPCT ¾ fill-line rule | `approved_by_guide` | — |
| CR-16 | Two-hand recapping prohibition | `approved_by_guide` | — |
| CR-17 | Excluded fluids list (complete, with wording) | `draft` | Physician |
| CR-18 | Physician-defined follow-up scope (no SANAD autonomy) | Needs medical supervisor scope confirm | Supervisor |
| CR-19 | PEP viral-load stop rule (< 50 copies/ml) | **WITHDRAWN FROM SCOPE** | — |
| CR-20 | Psychological referral to Médecin du Travail (without screening/GAD-7) | `approved_by_guide §7.5` | — |
| CR-21 | One-hand scoop recapping fallback | `open` | CR-Q08 |
| CR-22 | Intact-skin micro-lesion uncertainty boundary | `open` | CR-Q08 |

---

## Part 3 — French–Arabic Master Terminology Register (30 Core Terms)

The following register is anchored to the WHO/EMRO Unified Medical Dictionary (UMD) and Tunisian government OHS portals (`isst.nat.tn`, `social.gov.tn`).

> [!WARNING]
> Terms marked ⚠️ DISPUTED have multiple valid institutional forms. No term should be published in SANAD without bilingual clinical reviewer confirmation (Stage 4 sign-off).

### 3.1 Core Medical/Exposure Terms

| # | French Term | Recommended Arabic | Notes |
|---|-------------|-------------------|-------|
| 1 | Accident d'exposition au sang (AES) | حادث التعرض للدم | Established; WHO UMD aligned |
| 2 | Exposition au sang (générique) | التعرض للدم | — |
| 3 | Piqûre / Blessure percutanée | وخز / جرح عن طريق الجلد | Use `'عن طريق الجلد'` consistently (NOT `'جلدي'` alone — see L3251 bug) |
| 4 | Projection muqueuse / oculaire | إصابة الأغشية المخاطية / إصابة العين | Distinguish ocular from oral/nasal |
| 5 | Antiseptique | مطهر | Generic; await C-1 for specific product names |
| 6 | VIH / HIV | فيروس العوز المناعي البشري (VIH/HIV) | Retain Latin acronym in parentheses |
| 7 | VHB / HBV | فيروس التهاب الكبد B (VHB) | Retain Latin acronym |
| 8 | VHC / HCV | فيروس التهاب الكبد C (VHC) | Retain Latin acronym |
| 9 | Traitement préventif post-exposition (TPE) | العلاج الوقائي بعد التعرض (TPE) | Retain French acronym + Arabic |
| 10 | Prophylaxie post-exposition (PEP) | الوقاية بعد التعرض | PEP/TPE used interchangeably in French; align with Guide |

### 3.2 Follow-Up & Clinical Terms

| # | French Term | Recommended Arabic | Status |
|---|-------------|-------------------|--------|
| 11 | Sérologie | الفحص المصلي (السيرولوجيا) | **Corrects L3816 bug**: `'المتابعة المصلية'` → `'الفحص المصلي'` |
| 12 | Suivi médical | المتابعة الطبية | Standard |
| 13 | Consultation médicale | الاستشارة الطبية | Standard |
| 14 | Anticorps anti-HBs | الأجسام المضادة لـ HBs | Retain HBs Latin |
| 15 | Charge virale | الحمل الفيروسي | Standard |

### 3.3 Institutional & Procedural Terms — DISPUTED ⚠️

| # | French Term | Recommended Arabic | Disputed Alternative | Note |
|---|-------------|-------------------|---------------------|------|
| 16 | Médecin du travail | **طبيب الشغل** | `طبيب العمل` (pan-Arab / current repo L3813) | `طبيب الشغل` = Tunisian statutory (Décret 2000-1985); **CR-Q07 open** |
| 17 | Médecine du travail | **طب الشغل** | `طب العمل` | Same dispute as above |
| 18 | Précautions standard | **الاحتياطات القياسية** | `الاحتياطات المعيارية` | CR-Q07; `القياسية` preferred in Tunisian OH literature |
| 19 | Déclaration (administrative OH) | **التصريح** | `البلاغ` (mixed in repo L3807 vs L3244) | Repo mixes both — standardise to `التصريح` for administrative OH; **CR-Q07** |
| 20 | INPDP | الهيئة الوطنية لحماية المعطيات الشخصية | — | Full name required in consent forms |

### 3.4 Educational & App Interface Terms

| # | French Term | Recommended Arabic | Notes |
|---|-------------|-------------------|-------|
| 21 | Académie (module d'apprentissage) | الأكاديمية | Use in module navigation |
| 22 | Leçon | الدرس | — |
| 23 | Quiz / Évaluation | اختبار قصير | Avoid `امتحان` (exam connotation) |
| 24 | Scénario pédagogique | سيناريو تعليمي | Retain Latin script `سيناريو` |
| 25 | Prévention | الوقاية | Standard |
| 26 | Lavage des mains | غسيل اليدين | Standard |
| 27 | Conteneur à objets tranchants / OPCT | حاوية الأدوات الحادة (OPCT) | Retain OPCT acronym |
| 28 | Équipement de protection individuelle (EPI) | معدات الحماية الشخصية (EPI) | Retain EPI acronym |
| 29 | Recapuchonnage | إعادة تغطية الإبرة | Distinguish 1-hand vs 2-hand in context |
| 30 | Glossaire | المسرد | Navigation label |

---

## Part 4 — 12 Bilingual Editorial Rules

The following rules govern all French and Arabic content in SANAD. They are binding on all Academy modules, glossary entries, UrgentFirstAidScreen copy, and informed-consent documents.

| Rule | Requirement |
|------|-------------|
| **R1 — Length parity** | French: 18–22 words/sentence. Arabic: 15–20 words/sentence (Fusha/MSA only — no Darija). Never truncate the Arabic version. |
| **R2 — Register** | Medical standard Arabic (Fusha). No Darija. Optional parenthetical ward loan-cues permitted only in Glossary dialogue. |
| **R3 — Numerals** | Western digits (0–9) always. Never Eastern Arabic-Indic (٠١٢٣). |
| **R4 — Unicode bidi isolation** | Wrap ALL inline Latin tokens in `\u2066...\u2069`: acronyms (VIH, AES, PEP, TPE), dosage units (mg/kg), time codes (72h, J0), percentages (0.9%). |
| **R5 — Arabic punctuation** | Use Arabic punctuation (، ؛ ؟) in all Arabic copy. |
| **R6 — Prohibitions first** | In first-aid instructions, state what NOT to do before the alternative action. Non-blaming language. |
| **R7 — Non-punitive feedback** | 3-part explanatory feedback: (1) what is correct, (2) why the distractor is wrong, (3) clinical implication. No "wrong!", no penalties. |
| **R8 — Physician boundary** | Never use first-person medical imperative for PEP/drug decisions. Always attribute to physician: "votre médecin décidera…" / "يقرر طبيبك..." |
| **R9 — Fictional case labeling** | Every scenario vignette must display `[Cas pédagogique fictif]` / `[حالة تعليمية خيالية]` prominently. |
| **R10 — 5-stage bilingual review** | Stages: (1) FR draft, (2) clinical FR review (MD), (3) MSA translation by bilingual clinical expert, (4) MD accuracy sign-off (non-combinable if reviewer not bilingual), (5) nurse/nursing educator cognitive debrief. |
| **R11 — PFE non-contamination** | Academy lesson vignettes must NEVER be reused verbatim in PFE T0/T1 test bank. Maintain distinct item pools. |
| **R12 — RTL typography** | All Arabic text must render RTL via RN StyleSheet (`writingDirection: 'rtl'`, `textAlign: 'right'`). Unicode bidi isolates for inline Latin. Test on physical device with AR locale. |

---

## Part 5 — Live Localization Defects in `src/localization/index.ts`

The following are confirmed bugs verified by direct line inspection. They must be fixed before clinical content is considered publishable.

### DEFECT-LOC-001 — Squeezing omission (L3131)

**Current (buggy):**
```
L3131: 'تنبيه: لا تجعل الجرح ينزف.'
```
**Problem:** Translates *"ne pas faire saigner la plaie"* (do not make the wound bleed) but omits the more common dangerous reflex — squeezing/compressing the wound (`لا تعصر`).  
**Recommended correction:** `'تنبيه: لا تعصر الجرح ولا تحاول إدماءه!'`  
**Status: Pending Arabic clinical + language reviewer sign-off (CR-Q03)**

---

### DEFECT-LOC-002 — Percutaneous terminology inconsistency (L3251)

**Current (buggy):**
```
L3251: 'حادث جلدي (وخز إبرة / جرح)'
```
**Problem:** Translates `percutaneous` as `'حادث جلدي'` ("skin incident") which is inconsistent with L3154 (`'عن طريق الجلد'` = "through the skin/percutaneous"). The term `حادث جلدي` is ambiguous and may be confused with superficial skin contact.  
**Recommended correction:** Standardise to `'إصابة وخزية / جرح عن طريق الجلد'` throughout.  
**Status: Pending Arabic clinical + language reviewer sign-off (CR-Q03)**

---

### DEFECT-LOC-003 — Sérologie mistranslation (L3816)

**Current (buggy):**
```
L3816: 'المتابعة المصلية (Sérologie)'
```
**Problem:** `المتابعة المصلية` = "serological follow-up" (a process), not "serology" (a test). The correct translation of *Sérologie* as a test is `'الفحص المصلي (السيرولوجيا)'`.  
**Recommended correction:** `'الفحص المصلي (السيرولوجيا)'`  
**Status: Pending Arabic clinical + language reviewer sign-off (CR-Q03)**

---

### DEFECT-LOC-004 — Declaration/report terminology inconsistency

**Problem:** `src/localization/index.ts` mixes `'التصريح'` (L3244, L3996) with `'البلاغ'` (L3807) for the same administrative concept (OH declaration/report).  
**Recommended correction:** Standardise to `'التصريح'` for administrative OH declarations (consistent with Tunisian OH statutory usage).  
**Status: Pending Arabic clinical + language reviewer sign-off (CR-Q07)**

---

## Part 6 — Pending Physician Approval Sign-Off Ledger

The following items are currently at `pending_physician_approval` status in the live codebase (`clinicalProtocolConfig.ts`, `ClinicianCarePlanScreens.tsx`) or in research recommendations. Each item requires a named Tunisian Médecin du Travail or infectious-disease specialist's written sign-off before it may be activated in a non-synthetic version of SANAD.

| Item ID | Location in Code | Clinical Question | Approver Required |
|---------|-----------------|-------------------|-------------------|
| PV-5 | `clinicalProtocolConfig.ts:2` | First-aid step sequence and antisepsis wording | Named Médecin du Travail |
| PV-7 | `clinicalProtocolConfig.ts:10,14` | 300s timer and J15 indicator | Named Médecin du Travail |
| PV-C1 | Entire `UrgentFirstAidScreen` antiseptic path | Antiseptic agent/duration (Decision C-1) | Named MD + hygiene committee |
| PV-C3 | `UrgentFirstAidScreen` ocular branch | Ocular rinse ≥ 5 min + no antiseptic (Decision CR-Q02) | Named MD |
| PV-G1 | Follow-up milestones display | S12 HIV contradiction resolution (Decision G-1) | Named MD + infectious disease specialist |
| PV-G2 | Follow-up milestones display | S6 HIV conditionality (Decision G-2) | Named MD |
| PV-F1 | HBV content in Academy Module D | Anti-HBs threshold (> 10 vs > 100 UI/L) | Named MD + hepatologist/ID specialist |
| PV-H1 | Consultation timing display | 4h consultation vs 24–48h declaration separation (Decision H-1) | Named MD |
| PV-ALL | All 19 Academy lessons | Full bilingual clinical + Arabic review before publication | Named MD + Arabic clinical reviewer |
| PV-GL | All 30 glossary entries | Bilingual clinical review | Named MD + Arabic clinical reviewer |
| PV-MCQ | All 25–30 PFE MCQ items | Expert CVI panel (4–6 experts, I-CVI ≥ 0.78) | Academic supervisor + named MD panel |

> [!IMPORTANT]
> Until ALL items in the PV ledger above are resolved, SANAD must operate in prototype/synthetic mode only (`is_synthetic = 1`). No real nurse AES records may be created or stored. Academy content must carry a `[CONTENT PENDING CLINICAL REVIEW — DRAFT]` watermark.

---

## Part 7 — 5-State Content Governance Lifecycle

```
DRAFT → UNDER_CLINICAL_REVIEW → APPROVED → PUBLISHED → WITHDRAWN
```

| State | Meaning | Gate Condition |
|-------|---------|---------------|
| `draft` | Initial content created by developer/research | — |
| `under_clinical_review` | Submitted to named MD and Arabic reviewer | Named reviewers must be identified |
| `approved` | Both FR and AR clinical sign-off received | Requires `clinicalReviewerName` AND `arabicReviewerName` non-null |
| `published` | Visible to end users in-app | Only `status === 'published'` passes `getPublishableModules` gate |
| `withdrawn` | Removed from publication (clinical update/error) | Triggered by reviewer or regulatory change |

> [!WARNING]
> The `getPublishableModules` function gate (`status === 'published'` + non-null `clinicalReviewerName` + non-null `arabicReviewerName`) must remain active and must never be bypassed in development builds that reach users. All 19 lessons, 7 scenarios, 23 quiz items, 30 glossary entries, and 25–30 PFE MCQ items must pass through this gate individually.

---

*This register is the authoritative clinical governance document for SANAD content. It does not supersede decisions made by named Tunisian clinical experts — their sign-off overrides research recommendations where the two diverge.*
