# SANAD Whole App Research — Batch 05E
## Legal Reconciliation, Arabic-Text Verification and Scenario Classification Correction

**Role:** Senior Tunisian data-protection legal researcher
**Mode:** Read-only legal research and evidence audit
**Baseline:** Batch 05D
**Date:** 2026-12-02
**Scope:** Read-only research; no code, DB, migrations, builds, git, or dependency changes.

---

## 1. Executive Disposition

**PASS WITH QUALIFICATIONS — MATERIAL CORRECTIONS APPLIED**

Batch 05E corrects five material interpretation issues in Batch 05D and upgrades the evidentiary basis from French-only transcription to **authoritative Arabic text** for all decisive provisions of Loi organique 2004-63 and Décret 2007-3004.

**Key corrections from Batch 05D:**

| # | Batch 05D Position | Batch 05E Correction | Basis |
|---|---|---|---|
| 1 | Health-data authorization "resolved" as not requiring Art. 15 authorization but subject to Chapter V | **Partially unresolved.** The tension between Organic Law Art. 15 (excludes health from authorization) and Decree Art. 11(d) (includes health in authorization list) cannot be conclusively resolved from the texts alone. Preserved as an unresolved legal question requiring INPDP clarification or Tunisian counsel. | Arabic Art. 15 vs Arabic Decree Art. 11(d) |
| 2 | Art. 53/54 treated as a single public-sector category | **Two distinct categories.** Art. 53 first paragraph (public authorities/administrative establishments) receives additional exemptions from Arts. 14, 15, 42 and Section IV of Chapter V under Art. 54 second paragraph. Art. 53 second paragraph (public health establishments) does **NOT** receive these additional exemptions. | Arabic Art. 53–54 |
| 3 | Scenario A classified as "likely excluded" by Art. 3 | **Corrected.** Art. 3 exclusion requires personal/family use AND no third-party transmission. Academic purpose alone does not qualify. The correct basis for exclusion is Art. 4 (no identifiable natural person), not Art. 3. Offline operation alone does not establish exclusion. | Arabic Art. 3–4 |
| 4 | Art. 16 not analyzed | **New analysis.** Art. 16 creates a narrow exception from Arts. 7, 8, 27, 28, 31, 47 for employer-processed employee professional-situation data and health-monitoring data. Does NOT extend to student research, PFE questionnaires, or clinical AES follow-up. | Arabic Art. 16 |
| 5 | Scenario B treated as monolithic "conditional" | **Decomposed** into six distinct data categories with per-category legal treatment. Pseudonymisation ≠ anonymisation. Research participation dataset must be kept separate from clinical/demo database. | Arabic Arts. 4, 14, 62–68 |

**Authority upgrade:** All decisive provisions now verified against the **official Arabic text** (JORT Arabic edition), which the JORT archive itself declares is the sole authoritative version: **"النصّ العربي وحده هو المعتمد"** ("Only the Arabic text is authoritative"). The French JORT transcription is used as a reading aid only.

**Unresolved legal questions preserved (not resolved by interpretation):**
- UQ-1: Whether Decree Art. 11(d) validly expands Organic Law Art. 15's authorization requirement to health data, or whether the organic law's carve-out prevails.
- UQ-2: Whether "health monitoring data" in Art. 16 second paragraph covers clinical AES follow-up or only occupational health monitoring.
- UQ-3: Whether a public hospital's research processing falls under Art. 53 second paragraph (public health establishment) or Art. 53 first paragraph (public administrative establishment), affecting which exemptions apply.

---

## 2. Source Authority and Arabic-Text Verification

### 2.1 Authority Hierarchy

| Level | Source | Authority | URL |
|-------|--------|-----------|-----|
| **Primary (authoritative)** | Official Arabic text, JORT Arabic edition | **Sole authoritative text** per JORT's own declaration: "النصّ العربي وحده هو المعتمد" | `https://jort.tn/view/journal-officiel/ar/2004/061/loi-organique-2004-63/` |
| **Secondary (reading aid)** | French JORT transcription | Reading aid only; not authoritative | `https://jort.tn/view/journal-officiel/fr/2004/061/loi-organique-2004-63/` |
| **Primary (authoritative)** | Official Arabic text, Décret 2007-3004, JORT Arabic | Sole authoritative text | `https://jort.tn/view/journal-officiel/ar/2007/096/decret-2007-3004/` |
| **Secondary (reading aid)** | French JORT transcription, Décret 2007-3004 | Reading aid only | `https://jort.tn/view/journal-officiel/fr/2007/096/decret-2007-3004/` |
| **Secondary** | legislation-securite.tn (DCAF) | Secondary reproduction of French text | `https://legislation-securite.tn/...` |

### 2.2 Source Caveats

1. **JORT.tn is an independent digital archive**, not the official government printing office. It states: "أرشيف رقمي مستقلّ للرائد الرسمي للجمهورية التونسية. بيانات عمومية، ولا صلة للموقع بالمطبعة الرسمية." ("Independent digital archive… Public data, no affiliation with the Official Printing Office.")

2. **Arabic text extraction method:** The JORT site states the Arabic text is "النصّ الأصلي باللغة العربية كما نشرته المطبعة الرسمية للجمهورية التونسية، مستخرج آليًا (طبقة النصّ في ملفّ PDF والتعرّف الضوئي على الصفحات المصوّرة)" — "The original Arabic text as published by the Official Printing Office of the Tunisian Republic, extracted automatically (text layer in the PDF file and optical character recognition of scanned pages)." The site advises: "في حال الشكّ، يرجى الرجوع إلى النسخة الرسمية بصيغة PDF" — "In case of doubt, please refer to the official version in PDF format."

3. **Page numbering differs between Arabic and French editions** of the same JORT issue:
   - Loi 2004-63: Arabic p. 2084 (JORT N° 61, 30 juillet 2004); French p. 1988
   - Décret 2007-3004: Arabic p. 4215 (JORT N° 96, 30 novembre 2007); French p. 4039

4. **The official PDF from the Imprimerie Officielle (iort.tn) was not directly accessed.** Verification relies on the JORT.tn independent archive's reproduction of the Arabic text. This is a limitation: while the archive declares the Arabic text authoritative, it is not the government's own publication channel.

### 2.3 Verified Article-by-Article Table (Arabic Text)

| Article | Arabic Page | French Page | Arabic Wording (key extract) | French Translation (reading aid) | Verification | Uncertainty |
|---------|-------------|-------------|------------------------------|----------------------------------|--------------|-------------|
| **Art. 3** | p. 2084 | p. 1988 | "لا ينطبق هذا القانون على معالجة المعطيات الشخصية لغايات لا تتجاوز الاستعمال الشخصي أو العائلي بشرط عدم إحالتها إلى الغير" | "La présente loi ne s'applique pas au traitement… ayant des finalités ne dépassant pas l'usage personnel ou familial à condition de ne pas les transmettre aux tiers" | Direct (Arabic) | None material |
| **Art. 4** | p. 2084 | p. 1988 | "تعتبر معطيات شخصية… كل البيانات… التي تجعل شخصا طبيعيا معرفا أو قابلا للتعريف بطريقة مباشرة أو غير مباشرة" | "…toutes les informations… qui permettent directement ou indirectement d'identifier une personne physique ou la rendent identifiable" | Direct (Arabic) | None material |
| **Art. 7** | p. 2084 | p. 1988–1989 | "تخضع كل عملية معالجة معطيات شخصية لتصريح مسبق يودع بمقر الهيئة…" | "Toute opération de traitement… est soumise à une déclaration préalable déposée au siège de l'instance…" | Direct (Arabic) | None material |
| **Art. 8** | p. 2085 | p. 1989 | "في الحالات التي يقتضي فيها هذا القانون الحصول على ترخيص من الهيئة… يجب أن يتضمن طلب الترخيص خاصة البيانات التالية…" | "Dans les cas où la présente loi exige l'obtention d'une autorisation… la demande d'autorisation doit comprendre notamment les informations suivantes…" | Direct (Arabic) | None material |
| **Art. 14** | p. 2085 | p. 1990 | "تحجر معالجة المعطيات الشخصية التي تتعلق بصفة مباشرة أو غير مباشرة بالأصول العرقية أو الجينية أو بالمعتقدات الدينية أو بالأفكار السياسية أو الفلسفية أو النقابية أو بالصحة." + exception + "وتخضع معالجة المعطيات الشخصية المتعلقة بالصحة إلى أحكام الباب الخامس" | "Est interdit le traitement… qui concernent… l'origine raciale ou génétique, les convictions religieuses, les opinions politiques, philosophiques ou syndicales, ou la santé." + exception + "Le traitement… relatives à la santé est régi par les dispositions du cinquième chapitre" | Direct (Arabic) | None material |
| **Art. 15** | p. 2085 | p. 1990 | "تخضع معالجة المعطيات الشخصية من النوع المذكور بالفصل 14… إلى ترخيص الهيئة… باستثناء المعطيات المتعلقة بالصحة." | "Le traitement… mentionnées par l'article 14… est soumis à l'autorisation de L'Instance… à l'exception des données relatives à la santé." | Direct (Arabic) | None material — the carve-out is explicit |
| **Art. 16** | p. 2085 | p. 1990 | "لا تنطبق أحكام الفصول 7 و8 و27 و28 و31 و47… إذا تعلقت معالجة المعطيات الشخصية بالوضعية المهنية للأجير وتمت من المؤجر وكانت ضرورية لسير العمل وتنظيمه. كما لا تنطبق أحكام الفصول المذكورة… على معالجة المعطيات الشخصية التي تقتضيها متابعة الحالة الصحية للمعني بالأمر." | "Les dispositions des articles 7, 8, 27, 28, 31 et 47… ne s'appliquent pas au traitement… concernant la situation professionnelle de l'employé, lorsque ledit traitement a été effectué par l'employeur et s'avère nécessaire au fonctionnement du travail et à son organisation. Les dispositions… ne s'appliquent pas au traitement… qu'exige le suivi de l'état de santé de la personne concernée." | Direct (Arabic) | Scope of "متابعة الحالة الصحية" (health-status monitoring) — whether it covers clinical AES follow-up is an interpretation question (UQ-2) |
| **Art. 53** | p. 2088 | p. 1994 | First para: "تنطبق أحكام هذا القسم على السلطات العمومية والجماعات المحلية والمؤسسات العمومية ذات الصبغة الإدارية…" Second para: "كما تنطبق أحكام هذا القسم على المؤسسات العمومية للصحة وكذلك المؤسسات العمومية التي لا تنتمي إلى الصنف المذكور…" | First para: "Les dispositions… s'appliquent au traitement… réalisé par les autorités publiques, les collectivités locales et les établissements publics à caractère administratif…" Second para: "Les dispositions… s'appliquent, en outre, au traitement… réalisé par les établissements publics de santé ainsi que les établissements publics n'appartenant pas à la catégorie mentionnée au paragraphe précédent…" | Direct (Arabic) | Whether a specific hospital qualifies under first or second paragraph depends on its legal status (UQ-3) |
| **Art. 54** | p. 2088 | p. 1994 | First para: "لا تخضع المعالجة التي يقوم بها الأشخاص المنصوص عليهم بالفصل المتقدم إلى أحكام الفصول 7 و8 و13 و27 و28 و37 و44 و49…" Second para: "كما لا تخضع المعالجة التي يقوم بها الأشخاص المذكورون بالفقرة الأولى من الفصل 53… لأحكام الفصول 14 و15 و42 والقسم الرابع من الباب الخامس…" | First para: "Le traitement réalisé par les personnes mentionnées à l'article précédent n'est pas soumis aux dispositions prévues par les articles 7, 8, 13, 27, 28, 37, 44 et 49…" Second para: "Le traitement réalisé par les personnes mentionnées au premier paragraphe de l'article 53… n'est pas soumis également aux dispositions des articles 14, 15 et 42 et aux dispositions de la quatrième section du cinquième chapitre…" | Direct (Arabic) | None material — the second paragraph explicitly limits additional exemptions to first-paragraph Art. 53 entities |
| **Art. 62** | p. 2089 | p. 1995 | "مع مراعاة أحكام الفصل 14… يجوز القيام بمعالجة المعطيات الشخصية المتعلقة بالصحة في الحالات التالية: 1… 2… 3… 4… 5…" (5 conditions) | "Sans préjudice des dispositions prévues dans l'article 14… les données… relatives à la santé peuvent faire l'objet d'un traitement dans les cas suivants: 1… 2… 3… 4… 5…" | Direct (Arabic) | None material |
| **Art. 63** | p. 2089 | p. 1995 | "لا تتم معالجة المعطيات الشخصية المتعلقة بالصحة إلا من قبل أطباء أو أشخاص خاضعين بحكم مهامهم إلى واجب المحافظة على السر المهني. ويجوز للأطباء إحالة المعطيات الشخصية التي بحوزتهم إلى أشخاص أو مؤسسات تقوم بالبحث العلمي في مجال الصحة بناء على طلب صادر عنها وبمقتضى ترخيص من الهيئة…" | "Le traitement… relatives à la santé ne peut être mis en œuvre que par des médecins ou des personnes soumises… à l'obligation de garder le secret professionnel. Les médecins peuvent communiquer les données… à des personnes ou des établissements effectuant de la recherche scientifique dans le domaine de la santé… sur la base d'une autorisation de l'Instance…" | Direct (Arabic) | None material |
| **Décret Art. 2** | p. 4215 | p. 4039 | "تخضع كل عملية معالجة لمعطيات شخصية لتصريح مسبّق أو لترخيص في الحالات التي اقتضاها القانون الأساسي المتعلق بحماية المعطيات الشخصية المشار إليه أعلاه." | "Toute opération de traitement… est soumise à une déclaration préalable ou à une autorisation dans les cas prévus par la loi organique…" | Direct (Arabic) | None material — decree explicitly refers back to organic law |
| **Décret Art. 11** | p. 4216 | p. 4040 | "يجب الحصول على ترخيص أيضا من الهيئة… قبل القيام بالأعمال التالية: إحالة المعطيات الشخصية إلى الغير رغم عدم موافقة المعني بالأمر… نقل المعطيات الشخصية إلى الخارج… إحالة المعطيات الشخصية المتعلقة بالصحة إلى أشخاص أو مؤسسات تقوم بنشاط البحث العلمي في مجال الصحة… معالجة المعطيات الشخصية التي تتعلق بصفة مباشرة أو غير مباشرة بالأصول العرقية أو الجينية أو بالمعتقدات الدينية أو بالأفكار السياسية أو الفلسفية أو النقابية أو بالصحة." | "Il faut obtenir une autorisation de l'Instance avant: la communication… sans consentement… le transfert à l'étranger… la communication de données de santé à des établissements de recherche… le traitement de données… relatives à l'origine raciale ou génétique, aux convictions religieuses, aux opinions politiques, philosophiques ou syndicales, ou à la santé." | Direct (Arabic) | **Core tension with Organic Law Art. 15** (UQ-1) |

---

## 3. Article 14/15/62/63 and Decree Article 2/11 Reconciliation

### 3.1 What Each Provision Expressly Says

| Provision | Arabic Text (Decisive Extract) | French Reading Aid | What It Establishes |
|-----------|-------------------------------|--------------------|---------------------|
| **Loi Art. 14 ¶1** | "تحجر معالجة المعطيات الشخصية التي تتعلق… بالصحة" | "Est interdit le traitement… ou la santé" | Health data processing is **prohibited** as a general rule |
| **Loi Art. 14 ¶2** | Exception: consent / manifestly public / historical or scientific purposes / vital interests | Exception: consent / public / historical/scientific / vital interests | Health data processing **permitted** under 4 exceptions |
| **Loi Art. 14 ¶3** | "وتخضع معالجة المعطيات الشخصية المتعلقة بالصحة إلى أحكام الباب الخامس" | "Le traitement… relatives à la santé est régi par les dispositions du cinquième chapitre" | Health data is governed by **Chapter V** (Arts. 53–74), specifically Section II (Arts. 62–65) |
| **Loi Art. 15** | "تخضع معالجة المعطيات الشخصية من النوع المذكور بالفصل 14… إلى ترخيص الهيئة… **باستثناء المعطيات المتعلقة بالصحة**" | "…est soumis à l'autorisation de L'Instance… **à l'exception des données relatives à la santé**" | Art. 14 sensitive data requires INPDP authorization **EXCEPT health data** |
| **Loi Art. 62** | "مع مراعاة أحكام الفصل 14… يجوز القيام بمعالجة المعطيات الشخصية المتعلقة بالصحة في الحالات التالية" + 5 conditions | "Sans préjudice des dispositions prévues dans l'article 14… peuvent faire l'objet d'un traitement dans les cas suivants" + 5 conditions | Health data **may be processed** under 5 specified conditions (consent, legal mandate, public health, preventive/therapeutic, scientific research) |
| **Loi Art. 63 ¶1** | "لا تتم معالجة المعطيات الشخصية المتعلقة بالصحة إلا من قبل أطباء أو أشخاص خاضعين… إلى واجب المحافظة على السر المهني" | "Le traitement… ne peut être mis en œuvre que par des médecins ou des personnes soumises… au secret professionnel" | Health data processing **only by physicians or persons under professional secrecy** |
| **Loi Art. 63 ¶2** | "ويجوز للأطباء إحالة المعطيات الشخصية… إلى أشخاص أو مؤسسات تقوم بالبحث العلمي في مجال الصحة… **وبمقتضى ترخيص من الهيئة**" | "Les médecins peuvent communiquer les données… à des personnes ou des établissements effectuant de la recherche scientifique… **sur la base d'une autorisation de l'Instance**" | Physician communication of health data to research entities **requires INPDP authorization** |
| **Décret Art. 2** | "تخضع كل عملية معالجة… لتصريح مسبّق أو لترخيص **في الحالات التي اقتضاها القانون الأساسي**" | "…est soumise à une déclaration préalable ou à une autorisation **dans les cas prévus par la loi organique**" | Decree applies declaration/authorization **only in cases required by the organic law** — does not independently create new requirements |
| **Décret Art. 11(d)** | "معالجة المعطيات الشخصية التي تتعلق… **أو بالصحة**" (listed among operations requiring authorization) | "le traitement de données… **ou à la santé**" (listed among operations requiring authorization) | Decree **lists health data processing** among operations requiring authorization |

### 3.2 The Core Tension

**Organic Law Art. 15** expressly states: Art. 14 data requires authorization **EXCEPT health data** (باستثناء المعطيات المتعلقة بالصحة / à l'exception des données relatives à la santé).

**Decree Art. 11(d)** expressly lists: processing of data relating to health (معالجة المعطيات الشخصية التي تتعلق… بالصحة) among operations requiring authorization.

**Decree Art. 2** states the decree applies "in the cases required by the organic law" (في الحالات التي اقتضاها القانون الأساسي) — meaning the decree should not expand the organic law's requirements.

**The tension:** Decree Art. 11(d) appears to require authorization for health data processing, while Organic Law Art. 15 expressly excludes health data from the Art. 15 authorization track. Since a decree is subordinate to an organic law, the decree cannot validly expand the organic law's authorization requirements. But the decree's text explicitly includes health data.

### 3.3 Five-Category Analysis

#### Category A: General processing of health data (not by physician, not for research communication)

| Question | Answer |
|----------|--------|
| What the statute says | Art. 14 prohibits health data processing (with exceptions). Art. 15 excludes health data from the Art. 15 authorization track. Chapter V Section II (Arts. 62–65) governs health data. Art. 62 permits processing under 5 conditions. Art. 63 ¶1 restricts processing to physicians/professional-secret persons. |
| What the decree says | Art. 2: declaration or authorization in cases required by organic law. Art. 11(d): authorization for processing sensitive data including health. |
| Consistency | **Apparent conflict.** Organic law excludes health from Art. 15 authorization; decree includes health in Art. 11 authorization list. |
| Strongest defensible interpretation | The organic law prevails. Art. 15's carve-out means general health data processing does NOT require Art. 15 authorization. The decree's Art. 11(d) is best read as either (a) a drafting redundancy repeating the Art. 14 list without the Art. 15 carve-out, or (b) an operational specification that applies to the specific authorization tracks that DO exist for health data (Art. 63 research communication). The decree cannot override the organic law. |
| What remains unresolved | **UQ-1:** Whether INPDP in practice requires authorization for general health data processing under Decree Art. 11(d) despite Organic Law Art. 15's carve-out. Requires INPDP clarification or Tunisian counsel. |

#### Category B: Processing by a person bound by professional secrecy

| Question | Answer |
|----------|--------|
| What the statute says | Art. 63 ¶1: health data processing only by physicians or persons bound by professional secrecy due to their function. |
| What the decree says | Art. 11(d) lists health data processing among authorization-requiring operations. |
| Consistency | **Partially consistent.** Art. 63 ¶1 creates a professional-secrecy restriction (who may process), not an authorization requirement (whether INPDP must approve). Decree Art. 11(d) addresses authorization, not professional secrecy. They operate at different levels. |
| Strongest defensible interpretation | A person bound by professional secrecy may process health data (Art. 63 ¶1) without Art. 15 authorization (Art. 15 carve-out), but must still comply with Art. 62 conditions and other applicable obligations. Decree Art. 11(d) does not override the Art. 15 carve-out for this category. |
| What remains unresolved | Same as UQ-1 — practical INPDP position on Decree Art. 11(d). |

#### Category C: Communication of health data by a physician to a health-research entity

| Question | Answer |
|----------|--------|
| What the statute says | Art. 63 ¶2: physicians may communicate health data to research entities **upon request and based on INPDP authorization** (وبمقتضى ترخيص من الهيئة). 1-month decision deadline. |
| What the decree says | Art. 11(c): authorization required for "إحالة المعطيات الشخصية المتعلقة بالصحة إلى أشخاص أو مؤسسات تقوم بنشاط البحث العلمي في مجال الصحة" (communication of health data to persons/entities conducting scientific research in health). |
| Consistency | **Fully consistent.** Both organic law and decree require INPDP authorization for this specific operation. |
| Strongest defensible interpretation | **Expressly required by the text.** INPDP authorization is mandatory for physician communication of health data to health-research entities. No ambiguity. |
| What remains unresolved | Nothing material. This is the clearest health-data authorization requirement. |

#### Category D: Processing of non-health personal data for health research

| Question | Answer |
|----------|--------|
| What the statute says | If the data is NOT health data (e.g., demographic, professional, knowledge-test responses), Art. 14/15 do not apply. Art. 7 declaration applies. Art. 66–68 research-data rules apply. |
| What the decree says | Art. 2: declaration (not authorization) for processing not requiring authorization under organic law. |
| Consistency | **Consistent.** Non-health personal data for research requires declaration (Art. 7), not authorization. |
| Strongest defensible interpretation | **Declaration required, authorization not required** (unless the data is reclassified as health/sensitive). Research-purpose rules (Arts. 66–68) apply. |
| What remains unresolved | Whether specific research variables (e.g., knowledge-test scores about AES) constitute health data is a classification question requiring case-by-case assessment. |

#### Category E: Processing of genuinely anonymised or synthetic data

| Question | Answer |
|----------|--------|
| What the statute says | Art. 4: personal data = data enabling direct/indirect identification. If data is genuinely anonymised (no identifiable natural person), it is NOT personal data and the law does not apply. |
| What the decree says | Not applicable — decree applies to personal data processing. |
| Consistency | **Consistent.** No conflict. |
| Strongest defensible interpretation | **Outside the scope of the law** if and only if the data is genuinely non-identifying. Pseudonymised data (re-identifiable via a key) IS personal data. Synthetic data derived from real persons may be personal data if re-identification is possible. |
| What remains unresolved | Whether SANAD's synthetic data is genuinely non-identifying requires technical assessment, not legal interpretation. |

### 3.4 Reconciliation Summary

| Category | Statute | Decree | Consistency | Strongest Interpretation | Unresolved? |
|----------|---------|--------|-------------|--------------------------|-------------|
| A. General health data processing | Art. 14 prohibits; Art. 15 excludes from authorization; Arts. 62–63 govern | Art. 11(d) lists health in authorization | **Apparent conflict** | Organic law prevails; no Art. 15 authorization; Art. 62 conditions + Art. 63 ¶1 restriction apply | **UQ-1** |
| B. Professional-secrecy processing | Art. 63 ¶1 permits physicians/professional-secret persons | Art. 11(d) lists health in authorization | **Partially consistent** (different levels) | Professional-secrecy restriction + Art. 62 conditions; no Art. 15 authorization | **UQ-1** (same) |
| C. Physician → research communication | Art. 63 ¶2 requires INPDP authorization | Art. 11(c) requires authorization | **Fully consistent** | **Expressly required** — INPDP authorization mandatory | None |
| D. Non-health data for research | Art. 7 declaration; Arts. 66–68 apply | Art. 2 declaration | **Consistent** | **Declaration required**; authorization not required | Classification of specific variables |
| E. Anonymised/synthetic data | Art. 4 — outside scope if non-identifying | Not applicable | **Consistent** | **Outside scope** if genuinely non-identifying | Technical assessment needed |

---

## 4. Article 53/54 Category-Specific Exemption Matrix

### 4.1 The Two Categories Under Article 53

| Category | Arabic Text (Art. 53) | French Reading Aid | Entities Covered |
|----------|----------------------|--------------------|------------------|
| **First paragraph** | "تنطبق أحكام هذا القسم على السلطات العمومية والجماعات المحلية والمؤسسات العمومية ذات الصبغة الإدارية عند معالجة المعطيات الشخصية التي تنجزها وذلك في إطار الأمن العام أو الدفاع الوطني أو للقيام بالتتبعات الجزائية أو كلما كانت تلك المعالجة ضرورية لتنفيذ المهام التي تقوم بها طبقا للقوانين الجاري بها العمل." | "Les dispositions… s'appliquent au traitement… réalisé par les autorités publiques, les collectivités locales et les établissements publics à caractère administratif dans le cadre de la sécurité publique ou de la défense nationale, ou pour procéder aux poursuites pénales, ou lorsque ledit traitement s'avère nécessaire à l'exécution de leurs missions conformément aux lois en vigueur." | Public authorities, local collectivities, public administrative establishments (EPA) |
| **Second paragraph** | "كما تنطبق أحكام هذا القسم على المؤسسات العمومية للصحة وكذلك المؤسسات العمومية التي لا تنتمي إلى الصنف المذكور بالفقرة المتقدمة عند معالجة المعطيات الشخصية التي تنجزها وذلك في إطار المهام التي تقوم بها باستعمال صلاحيات السلطة العمومية طبقا للتشريع الجاري به العمل." | "Les dispositions… s'appliquent, en outre, au traitement… réalisé par les établissements publics de santé ainsi que les établissements publics n'appartenant pas à la catégorie mentionnée au paragraphe précédent, dans le cadre des missions qu'ils assurent en disposant des prérogatives de la puissance publique conformément à la législation en vigueur." | **Public health establishments** (établissements publics de santé) + other public establishments not in first category, when exercising public-power prerogatives |

### 4.2 Article 54 Exemptions Mapped Separately

| Exemption | First Paragraph Entities (Art. 53 ¶1) | Second Paragraph Entities (Art. 53 ¶2, incl. public health establishments) | Arabic Source |
|-----------|---------------------------------------|--------------------------------------------------------------------------|---------------|
| Art. 7 (declaration) | **Exempt** | **Exempt** | Art. 54 ¶1: "لا تخضع المعالجة التي يقوم بها الأشخاص المنصوص عليهم بالفصل المتقدم إلى أحكام الفصول 7 و8 و13 و27 و28 و37 و44 و49" |
| Art. 8 (authorization) | **Exempt** | **Exempt** | Same |
| Art. 13 (criminal data prohibition) | **Exempt** | **Exempt** | Same |
| Art. 27 (consent) | **Exempt** | **Exempt** | Same |
| Art. 28 (child data) | **Exempt** | **Exempt** | Same |
| Art. 37 (electronic rectification) | **Exempt** | **Exempt** | Same |
| Art. 44 (collection from person) | **Exempt** | **Exempt** | Same |
| Art. 49 (historical/scientific communication) | **Exempt** | **Exempt** | Same |
| **Art. 14 (sensitive data prohibition)** | **Exempt** | **NOT exempt** | Art. 54 ¶2: "كما لا تخضع المعالجة التي يقوم بها الأشخاص المذكورون بالفقرة الأولى من الفصل 53… لأحكام الفصول 14 و15 و42 والقسم الرابع من الباب الخامس" |
| **Art. 15 (sensitive data authorization)** | **Exempt** | **NOT exempt** | Same |
| **Art. 42 (right of opposition)** | **Exempt** | **NOT exempt** | Same |
| **Section IV of Chapter V (video-surveillance, Arts. 69–74)** | **Exempt** | **NOT exempt** | Same |

### 4.3 Critical Correction from Batch 05D

Batch 05D stated: "Public authority processing exempt from Arts. 7, 8, 13, 27, 28, 37, 44, 49; first-paragraph entities also exempt from Arts. 14, 15, 42 and Chapter V Section IV."

This was **correct in substance** but **insufficiently precise**. Batch 05E clarifies:

- **Both categories** (Art. 53 ¶1 and ¶2) are exempt from Arts. 7, 8, 13, 27, 28, 37, 44, 49.
- **Only Art. 53 ¶1 entities** (public authorities, local collectivities, administrative public establishments) are additionally exempt from Arts. 14, 15, 42 and Section IV of Chapter V.
- **Art. 53 ¶2 entities** (public health establishments and other public establishments with public-power prerogatives) are **NOT** exempt from Arts. 14, 15, 42 and Section IV. They remain subject to the sensitive-data prohibition (Art. 14), the authorization requirement (Art. 15, subject to the health carve-out), the right of opposition (Art. 42), and video-surveillance rules (Arts. 69–74).

### 4.4 Implications for SANAD in a Public Hospital

| Question | Analysis |
|----------|----------|
| Does a public hospital fall under Art. 53 ¶1 or ¶2? | Public health establishments are **expressly named in Art. 53 ¶2** ("المؤسسات العمومية للصحة"). A public hospital is a public health establishment. |
| Which exemptions apply? | The Art. 54 ¶1 exemptions (Arts. 7, 8, 13, 27, 28, 37, 44, 49) apply. The Art. 54 ¶2 additional exemptions (Arts. 14, 15, 42, Section IV) do **NOT** apply. |
| Does the hospital need to declare/authorize health data processing? | The hospital is exempt from Art. 7 declaration and Art. 8 authorization (Art. 54 ¶1). However, Art. 14 (sensitive data prohibition) and Art. 15 (sensitive data authorization, subject to health carve-out) still apply. For health data specifically, Arts. 62–65 govern. |
| Does Art. 63 authorization for research communication apply? | **Yes.** Art. 63 ¶2 requires INPDP authorization for physician communication of health data to research entities. This is not exempted by Art. 54. |
| Distinction between institution and processing operation | The **legal status of the institution** (public health establishment) determines which Art. 54 exemptions apply. The **legal status and purpose of each processing operation** (e.g., clinical care vs. research vs. administrative) determines which substantive rules apply. A public hospital may be exempt from declaration for clinical processing but still subject to authorization for research communication of health data. |

**Unresolved (UQ-3):** Whether a specific hospital's research processing is classified under Art. 53 ¶2 (public health establishment) or Art. 53 ¶1 (if the hospital also exercises public administrative prerogatives). This affects which exemptions apply. Requires institutional legal advice.

---

## 5. Article 16 Analysis

### 5.1 Full Text (Arabic + French)

**Arabic (Art. 16, p. 2085):**
"لا تنطبق أحكام الفصول 7 و8 و27 و28 و31 و47 من هذا القانون إذا تعلقت معالجة المعطيات الشخصية بالوضعية المهنية للأجير وتمت من المؤجر وكانت ضرورية لسير العمل وتنظيمه.

كما لا تنطبق أحكام الفصول المذكورة بالفقرة المتقدمة على معالجة المعطيات الشخصية التي تقتضيها متابعة الحالة الصحية للمعني بالأمر."

**French (Art. 16, p. 1990):**
"Les dispositions des articles 7, 8, 27, 28, 31 et 47 de la présente loi ne s'appliquent pas au traitement des données à caractère personnel concernant la situation professionnelle de l'employé, lorsque ledit traitement a été effectué par l'employeur et s'avère nécessaire au fonctionnement du travail et à son organisation.

Les dispositions des articles cités au paragraphe précédent ne s'appliquent pas au traitement des données à caractère personnel qu'exige le suivi de l'état de santé de la personne concernée."

### 5.2 What Article 16 Does

Article 16 creates a **narrow exception** from six specific articles (Arts. 7, 8, 27, 28, 31, 47) in two situations:

1. **First paragraph:** Processing of employee professional-situation data, when (a) carried out by the employer (من المؤجر / par l'employeur), AND (b) necessary for work operation and organization (ضرورية لسير العمل وتنظيمه / nécessaire au fonctionnement du travail et à son organisation).

2. **Second paragraph:** Processing required for monitoring the health status of the person concerned (متابعة الحالة الصحية للمعني بالأمر / le suivi de l'état de santé de la personne concernée).

### 5.3 What Article 16 Does NOT Do

- Does NOT exempt from Arts. 9–26 (general obligations), Arts. 32–43 (access/opposition rights), Arts. 44–46 (collection/destruction), Arts. 50–52 (transfer), or Arts. 62–68 (health/research rules).
- Does NOT apply to processing by anyone other than the employer (first paragraph).
- Does NOT apply to student research, PFE questionnaires, or academic research teams.
- Does NOT convert health data into non-sensitive data.
- Does NOT eliminate the need for security measures (Arts. 18–19), data quality (Art. 21), or retention limits (Art. 45).

### 5.4 Per-Scenario Analysis

| Data Category | Art. 16 First Paragraph (employer professional-situation) | Art. 16 Second Paragraph (health-status monitoring) | Other Applicable Rules |
|---------------|----------------------------------------------------------|-----------------------------------------------------|------------------------|
| **Employee professional-situation data** (processed by employer for work organization) | **Exception applies** — Arts. 7, 8, 27, 28, 31, 47 do not apply | N/A | Arts. 9–26, 32–43, 44–46, 50–52 still apply |
| **Health-monitoring data** (occupational health monitoring by employer) | May apply if professional-situation related | **Exception applies** — Arts. 7, 8, 27, 28, 31, 47 do not apply | Arts. 62–65 still apply (health data regime); Arts. 18–19 security still apply |
| **Clinical AES follow-up** (clinical monitoring of AES incidents) | **Does NOT apply** — not employer professional-situation data | **Uncertain (UQ-2)** — whether "متابعة الحالة الصحية" covers clinical AES follow-up or only occupational health monitoring | Arts. 62–65 apply; Art. 7 declaration or Art. 8 authorization may be required |
| **PFE research questionnaires and knowledge scores** | **Does NOT apply** — not employer processing; not professional-situation data | **Does NOT apply** — not health-status monitoring | Art. 7 declaration required; Arts. 66–68 research rules apply |
| **Data processed by student/academic research team** (not employer) | **Does NOT apply** — not processed by employer (المؤجر) | **Does NOT apply** — not health-status monitoring in the Art. 16 sense | Art. 7 declaration required; Arts. 66–68 apply; Art. 22 personnel conditions may apply |

### 5.5 Relationship Between Article 16 and General Requirements

| Article | Art. 16 Exception Applies? | When Exception Does NOT Apply |
|---------|---------------------------|-------------------------------|
| Art. 7 (declaration) | Yes, for employer professional-situation + health-monitoring | Student research, PFE questionnaires, clinical AES follow-up (uncertain) |
| Art. 8 (authorization) | Yes, same scope | Same |
| Art. 27 (consent) | Yes, same scope | Same |
| Art. 28 (child data) | Yes, same scope | Same |
| Art. 31 (information notice) | Yes, same scope | Same |
| Art. 47 (third-party communication) | Yes, same scope | Same |
| Arts. 9–26 (obligations) | **No** — always apply | Always |
| Arts. 32–43 (rights) | **No** — always apply | Always |
| Arts. 44–46 (collection/destruction) | **No** — always apply | Always |
| Arts. 50–52 (transfer) | **No** — always apply | Always |
| Arts. 62–68 (health/research) | **No** — always apply | Always |

### 5.6 Key Correction from Batch 05D

Batch 05D stated Art. 16 exempts "employee professional situation data processed by employer for work operation; nor to health monitoring data." This was correct but incomplete. Batch 05E clarifies:

- The exception is **narrow**: only Arts. 7, 8, 27, 28, 31, 47 are exempted.
- The exception requires **both** conditions in the first paragraph: (a) employer processing AND (b) necessary for work operation/organization.
- The second paragraph (health monitoring) is a **separate** exception that does not require employer processing but is limited to "متابعة الحالة الصحية" (health-status monitoring).
- **Art. 16 does NOT apply to student research, PFE questionnaires, or academic research teams.** The employer condition in the first paragraph is explicit in the Arabic text ("من المؤجر" / "par l'employeur").
- **Whether Art. 16 second paragraph covers clinical AES follow-up is unresolved (UQ-2).** The Arabic "متابعة الحالة الصحية للمعني بالأمر" could be read narrowly (occupational health monitoring) or broadly (any health-status monitoring including clinical follow-up). Requires Tunisian counsel.

---

## 6. Corrected Scenario A/B/C Classifications

### 6.1 Scenario A — Academic Prototype, Synthetic Data, Offline

**Batch 05D error:** Classified as "likely excluded" by Art. 3 (personal/family use).

**Batch 05E correction:** Art. 3 is the wrong basis. Art. 3 requires (a) personal/family use AND (b) no third-party transmission. Academic purpose alone does not qualify. The correct basis for exclusion is **Art. 4** (no identifiable natural person).

| Processing Operation | Legal Status | Basis | Conditions That Must Remain True |
|----------------------|-------------|-------|----------------------------------|
| Prototype with genuinely fictional, non-identifying synthetic records | **Outside scope** — not personal data | Art. 4: no identifiable natural person | Data must be genuinely non-identifying; no re-identification possible; not derived from real persons in a re-identifiable way |
| Prototype with synthetic records derived from real people (re-identifiable) | **In scope** — personal data | Art. 4: identifiable person | Art. 7 declaration required; Arts. 9–26 obligations apply |
| Offline operation alone | **Does NOT establish exclusion** | No provision excludes offline processing | Art. 2 applies to automated and non-automated processing |
| Academic purpose alone | **Does NOT establish Art. 3 exclusion** | Art. 3 requires personal/family use + no third-party transmission | Academic research with third-party elements (supervisor, institution) likely exceeds personal/family use |

**Conditions for Scenario A to retain synthetic-only classification:**
1. All records must be genuinely fictional (not derived from real identifiable persons).
2. No re-identification key or mapping must exist.
3. No third-party transmission of any real personal data.
4. If any real personal data is introduced, Art. 7 declaration and full compliance are required.

### 6.2 Scenario B — PFE Research Evaluation

**Batch 05D error:** Treated as monolithic "conditional."

**Batch 05E correction:** Decomposed into six distinct data categories.

| Data Category | Personal Data? | Health Data? | Declaration (Art. 7)? | Authorization? | Professional Secrecy (Art. 63)? | Research Rules (Arts. 66–68)? | Retention (Art. 45)? |
|---------------|----------------|--------------|----------------------|----------------|----------------------------------|-------------------------------|---------------------|
| **Professional characteristics and demographic variables** (age, gender, education, department) | Yes | No | **Required** | Not required | N/A | Apply | Required |
| **Research participation and consent records** | Yes | No | **Required** | Not required | N/A | Apply (Art. 68 for dissemination) | Required |
| **Knowledge-test responses and scores** | Yes (if attributable) | **Uncertain** — depends on whether AES knowledge questions reveal health status | **Required** | If classified as health data: **UQ-1** | If health data: **Required** | Apply | Required |
| **Pseudonymous participant pairing keys** | **Yes** — pseudonymised data IS personal data | Depends on what key links to | **Required** | If links to health data: **UQ-1** | If health data: **Required** | Apply (Art. 67: separate storage) | Required |
| **Actual AES incident or clinical follow-up information** | Yes | **Yes** | **Required** (unless Art. 16 applies — uncertain) | **Required** (Art. 63 ¶2 if physician → research communication; Art. 11(c) decree) | **Required** (Art. 63 ¶1) | Apply | Required |
| **Genuinely anonymous aggregate results** | **No** — outside scope | No | Not required | Not required | N/A | N/A | N/A |

**Key corrections:**
- **Pseudonymisation ≠ anonymisation.** Pseudonymous pairing keys are personal data (Art. 4: identifiable via the key).
- **Not every research variable is health data.** Professional/demographic variables are not health data unless they reveal health status.
- **Research participation dataset must be kept separate** from SANAD's ordinary clinical/demo database (Art. 67: identified-person data recorded separately).
- **Clinical AES follow-up information is health data** and requires the full Art. 62–65 regime plus Art. 63 ¶2 authorization for research communication.

### 6.3 Scenario C — Future Institutional Deployment

**Batch 05D position:** "INSTITUTIONAL VALIDATION REQUIRED" with public-authority exemptions.

**Batch 05E correction:** Must distinguish between Art. 53 ¶1 and ¶2 entities, and between institution-level status and operation-level requirements.

| Processing Operation | Institution Type | Declaration (Art. 7)? | Authorization? | Art. 14/15 Exemption? | Art. 63 Authorization? | ANCS Audit? |
|----------------------|-----------------|----------------------|----------------|----------------------|----------------------|-------------|
| Clinical care by public hospital | Art. 53 ¶2 (public health establishment) | **Exempt** (Art. 54 ¶1) | **Exempt** (Art. 54 ¶1) | **NOT exempt** — Arts. 14–15 apply (subject to health carve-out) | If research communication: **Required** | If hosting/cloud: **Required** |
| Administrative processing by public authority | Art. 53 ¶1 | **Exempt** (Art. 54 ¶1) | **Exempt** (Art. 54 ¶1) | **Exempt** (Art. 54 ¶2) | N/A | If hosting/cloud: **Required** |
| Research in public hospital | Art. 53 ¶2 | **Exempt** (Art. 54 ¶1) | **Required** if health data to research (Art. 63 ¶2) | **NOT exempt** | **Required** | If hosting/cloud: **Required** |
| Cross-border transfer | Any | N/A | **Required** (Art. 52) | N/A | N/A | N/A |

---

## 7. Corrected Legal Decision Matrix

### 7.1 Status Definitions

| Status | Meaning |
|--------|---------|
| **EXPRESSLY REQUIRED** | The statutory text explicitly mandates this requirement |
| **EXPRESSLY EXEMPTED** | The statutory text explicitly exempts this requirement |
| **CONDITIONAL** | The requirement applies only if specified facts are present |
| **UNRESOLVED** | The texts conflict or are ambiguous; requires INPDP clarification or Tunisian counsel |
| **RECOMMENDED SAFEGUARD** | Not established as a legal mandate; recommended as good practice |

### 7.2 Corrected Matrix

| Legal Requirement | Scenario A (Synthetic/Offline) | Scenario B (PFE Research) | Scenario C (Institutional) |
|-------------------|-------------------------------|---------------------------|---------------------------|
| **Art. 7 Declaration** | CONDITIONAL (only if real personal data) | EXPRESSLY REQUIRED (for personal data categories) | EXPRESSLY EXEMPTED (Art. 54 ¶1, both categories) |
| **Art. 8 Authorization** | CONDITIONAL (only if sensitive/health data) | CONDITIONAL (health data: UNRESOLVED UQ-1; non-health: not required) | EXPRESSLY EXEMPTED (Art. 54 ¶1) for declaration; CONDITIONAL for Art. 63 research communication |
| **Art. 14 Sensitive Data Prohibition** | NOT APPLICABLE (no real data) | EXPRESSLY APPLICABLE (health data prohibited unless Art. 62 exception) | EXPRESSLY APPLICABLE to Art. 53 ¶2 (public health); EXPRESSLY EXEMPTED for Art. 53 ¶1 |
| **Art. 15 Sensitive Data Authorization** | NOT APPLICABLE | UNRESOLVED (UQ-1: health data excluded by organic law but included by decree) | EXPRESSLY EXEMPTED for Art. 53 ¶1; UNRESOLVED for Art. 53 ¶2 (health data) |
| **Art. 16 Employer Exception** | NOT APPLICABLE | NOT APPLICABLE (student research, not employer) | CONDITIONAL (only for employer employee data; not for clinical/research) |
| **Arts. 18–19 Security Measures** | RECOMMENDED SAFEGUARD | EXPRESSLY REQUIRED | EXPRESSLY REQUIRED |
| **Art. 22 Personnel Conditions** | NOT APPLICABLE | CONDITIONAL (may apply to research team) | EXPRESSLY REQUIRED |
| **Arts. 27–28 Consent** | NOT APPLICABLE | EXPRESSLY REQUIRED (for personal data) | EXPRESSLY EXEMPTED (Art. 54 ¶1) |
| **Art. 31 Information Notice** | NOT APPLICABLE | EXPRESSLY REQUIRED | EXPRESSLY EXEMPTED (Art. 54 ¶1) |
| **Arts. 32–43 Access/Opposition Rights** | NOT APPLICABLE | EXPRESSLY APPLICABLE | EXPRESSLY APPLICABLE (Art. 56: access limited; Art. 58: opposition for ¶2 entities) |
| **Art. 45 Data Destruction** | RECOMMENDED SAFEGUARD | EXPRESSLY REQUIRED | EXPRESSLY REQUIRED (Art. 61) |
| **Art. 47 Third-Party Communication** | NOT APPLICABLE | EXPRESSLY REQUIRED (consent or INPDP authorization) | EXPRESSLY EXEMPTED (Art. 54 ¶1) |
| **Art. 52 Cross-Border Transfer** | NOT APPLICABLE | CONDITIONAL (if transfer occurs) | EXPRESSLY REQUIRED |
| **Art. 62 Health Data Conditions** | NOT APPLICABLE | EXPRESSLY APPLICABLE (if health data) | EXPRESSLY APPLICABLE (Art. 53 ¶2) |
| **Art. 63 ¶1 Professional Secrecy** | NOT APPLICABLE | EXPRESSLY REQUIRED (if health data) | EXPRESSLY REQUIRED (if health data) |
| **Art. 63 ¶2 Research Communication Authorization** | NOT APPLICABLE | EXPRESSLY REQUIRED (if physician → research) | EXPRESSLY REQUIRED |
| **Arts. 66–68 Research Data Rules** | NOT APPLICABLE | EXPRESSLY APPLICABLE | EXPRESSLY APPLICABLE (if research) |
| **Décret Art. 11 Authorization** | NOT APPLICABLE | UNRESOLVED (UQ-1 for health data; not required for non-health) | UNRESOLVED (UQ-1 for Art. 53 ¶2 health data) |
| **Décret-loi 2023-17 ANCS Audit** | NOT APPLICABLE | NOT APPLICABLE | CONDITIONAL (hosting/cloud/telecom) |

---

## 8. Corrected LDR-001–012 Register

| LDR ID | Batch 05D Classification | Batch 05E Classification | Change? | Reason for Change |
|--------|--------------------------|--------------------------|---------|-------------------|
| LDR-001 | CONDITIONAL | CONDITIONAL | No change | Art. 7 declaration: Scenario A conditional (real data), B required, C exempt |
| LDR-002 | CONDITIONAL | **UNRESOLVED** | **Changed** | Art. 15 vs Decree Art. 11(d) tension (UQ-1) cannot be resolved from texts; was prematurely classified as conditional |
| LDR-003 | MANDATORY | MANDATORY | No change | Arts. 18–19 security measures always apply when in scope |
| LDR-004 | CONDITIONAL | CONDITIONAL | No change | Art. 52 cross-border transfer authorization: conditional on transfer occurring |
| LDR-005 | RECOMMENDED PRACTICE | **EXPRESSLY REQUIRED (Scenario B)** | **Changed** | Arts. 62–68 are expressly required for health/research data, not merely recommended; Batch 05D understated this |
| LDR-006 | CONDITIONAL | CONDITIONAL | No change | ANCS audit: conditional on hosting/cloud/telecom (Scenario C only) |
| LDR-007 | CONDITIONAL | CONDITIONAL | No change | ANCS labeling: conditional on government-system hosting |
| LDR-008 | RECOMMENDED PRACTICE | **EXPRESSLY REQUIRED** | **Changed** | Art. 45 destruction is expressly required, not merely recommended; Batch 05D understated this |
| LDR-009 | CONDITIONAL | CONDITIONAL | No change | Art. 22 personnel conditions: conditional on Scenario C |
| LDR-010 | RECOMMENDED PRACTICE | RECOMMENDED PRACTICE | No change | Art. 20 subcontractor liability: recommended for B, required for C |
| LDR-011 | NOT ESTABLISHED | NOT ESTABLISHED | No change | No text establishes universal cloud labeling |
| LDR-012 | REJECTED | REJECTED | No change | Batch 05C's "universal labelled cloud" claim remains rejected |

**Summary of changes:** 3 entries changed (LDR-002, LDR-005, LDR-008). LDR-002 reclassified from CONDITIONAL to UNRESOLVED due to the Art. 15/Decree Art. 11(d) tension. LDR-005 and LDR-008 upgraded from RECOMMENDED PRACTICE to EXPRESSLY REQUIRED because the statutory text explicitly mandates these requirements (Arts. 62–68 and Art. 45 respectively).

---

## 9. Unresolved Legal Questions Requiring Counsel or INPDP

| ID | Question | Why Unresolved | What Would Resolve It |
|----|----------|----------------|----------------------|
| **UQ-1** | Does Decree 2007-3004 Art. 11(d) validly require INPDP authorization for general health data processing, despite Organic Law Art. 15's express exclusion of health data from the Art. 15 authorization track? | Organic law (superior) excludes health data; decree (subordinate) includes it. Decree Art. 2 says it applies only "in cases required by the organic law." The decree cannot expand the organic law, but its text explicitly lists health data. | Written INPDP clarification or Tunisian counsel opinion on the hierarchy and practical application |
| **UQ-2** | Does Art. 16 second paragraph ("متابعة الحالة الصحية للمعني بالأمر" / "le suivi de l'état de santé de la personne concernée") cover clinical AES follow-up, or only occupational health monitoring in the employment context? | The Arabic text is broad ("health-status monitoring of the person concerned") but the first paragraph's employer context may implicitly limit the second paragraph. No explicit limitation in the text. | Tunisian counsel opinion on the scope of Art. 16 ¶2 |
| **UQ-3** | Does a public hospital's research processing fall under Art. 53 ¶1 (public administrative establishment) or Art. 53 ¶2 (public health establishment), affecting which Art. 54 exemptions apply? | Public health establishments are named in ¶2, but a hospital may also exercise administrative prerogatives. The classification affects whether Arts. 14, 15, 42 exemptions apply. | Institutional legal classification of the specific hospital + Tunisian counsel |

**These questions are preserved as unresolved. Batch 05E does not resolve them by interpretation. No conditional legal interpretation has been converted into a universal SANAD product requirement.**

---

## 10. Exact Corrections to Batch 05D

| # | Batch 05D Section | Batch 05D Statement | Batch 05E Correction | Evidence |
|---|-------------------|---------------------|---------------------|----------|
| 1 | §5.2 Health-Data Reconciliation | "Resolution: These provisions operate at different levels… Practical conclusion: Health data processing is not exempt from INPDP oversight." | **Partially unresolved (UQ-1).** The organic law Art. 15 expressly excludes health data from authorization; the decree Art. 11(d) includes it. This cannot be conclusively resolved from the texts. The strongest interpretation is that the organic law prevails, but INPDP's practical position is unknown. | Arabic Art. 15 vs Arabic Decree Art. 11(d) |
| 2 | §6.1 Scenario A | "Likely excluded (Art. 3)" | **Wrong legal basis.** Art. 3 requires personal/family use + no third-party transmission. Academic purpose alone does not qualify. Correct basis is Art. 4 (no identifiable natural person). Offline operation alone does not establish exclusion. | Arabic Art. 3–4 |
| 3 | §6.3 Scenario C | "Public authority rules… Art. 54 — exemptions from Arts. 7, 8, 13, 27, 28, 37, 44, 49 (and 14, 15, 42 for certain categories)" | **Imprecise.** The additional exemptions (Arts. 14, 15, 42, Section IV) apply ONLY to Art. 53 ¶1 entities, NOT to Art. 53 ¶2 entities (public health establishments). Batch 05D's "certain categories" was vague. | Arabic Art. 53–54 |
| 4 | §3.2 Art. 16 | Not analyzed | **New analysis.** Art. 16 is a narrow exception from Arts. 7, 8, 27, 28, 31, 47 for employer professional-situation data and health-status monitoring. Does NOT apply to student research, PFE questionnaires, or clinical AES follow-up (uncertain). | Arabic Art. 16 |
| 5 | §6.2 Scenario B | Monolithic "CONDITIONAL" | **Decomposed** into 6 data categories with per-category treatment. Pseudonymisation ≠ anonymisation. Research dataset must be separate from clinical database. | Arabic Arts. 4, 62–68 |
| 6 | §8 LDR Register | LDR-002: CONDITIONAL; LDR-005: RECOMMENDED PRACTICE; LDR-008: RECOMMENDED PRACTICE | LDR-002: **UNRESOLVED** (UQ-1); LDR-005: **EXPRESSLY REQUIRED** (Arts. 62–68); LDR-008: **EXPRESSLY REQUIRED** (Art. 45) | Arabic text verification |
| 7 | §2 Source Table | French JORT as verification method | **Upgraded** to Arabic text as authoritative; French as reading aid. JORT declares "النصّ العربي وحده هو المعتمد." | JORT.tn Arabic edition |
| 8 | Throughout | CNIL not used (correct) | Confirmed correct. INPDP is the sole Tunisian data-protection authority. | Arabic Art. 6 ("الهيئة") |

---

## 11. Final Limitations and Recommended Next Research Step

### 11.1 Limitations

1. **Official PDF not directly accessed.** Verification relies on the JORT.tn independent digital archive's reproduction of the Arabic text. While the archive declares the Arabic text authoritative, it is not the government's own publication channel (iort.tn). The official PDF from the Imprimerie Officielle was not fetched.

2. **OCR extraction caveat.** The Arabic text was extracted via PDF text layer and OCR. The JORT site itself advises consulting the official PDF in case of doubt. Minor OCR artifacts cannot be excluded.

3. **Three unresolved legal questions (UQ-1, UQ-2, UQ-3)** cannot be resolved from the statutory texts alone. They require INPDP clarification or Tunisian counsel.

4. **Décret-loi 2023-17 was not re-verified in Batch 05E** (relied on Batch 05C/05D verification). The ancs.tn PDF is available if re-verification is needed.

5. **No legal advice is claimed.** This report is a legal research baseline, not legal advice, INPDP approval, institutional approval, or deployment compliance certification.

6. **No conditional interpretation has been converted into a universal product requirement.** All conditional/unresolved items remain conditional/unresolved.

### 11.2 Recommended Next Research Step

The most impactful next step is to **resolve UQ-1** (the Art. 15 / Decree Art. 11(d) tension) through one of:

a. **Written INPDP clarification request** — submit a formal question to INPDP asking whether Decree Art. 11(d) requires authorization for general health data processing despite Organic Law Art. 15's carve-out.

b. **Tunisian counsel opinion** — obtain a written legal opinion from a Tunisian data-protection lawyer on the hierarchy of norms and the practical application of Decree Art. 11(d).

Until UQ-1 is resolved, SANAD should treat health-data authorization as **UNRESOLVED** and seek written clarification before any Scenario B or C health-data processing.

A secondary next step is to **resolve UQ-2** (Art. 16 scope for clinical AES follow-up) through Tunisian counsel, as this affects whether clinical follow-up data in Scenario B requires declaration/authorization.

---

*End of Batch 05E Report. Read-only research. No code, DB, migration, build, dependency, or configuration changes. No git operations. Prior reports preserved. No legal advice claimed. No conditional interpretation converted to universal product requirement.*