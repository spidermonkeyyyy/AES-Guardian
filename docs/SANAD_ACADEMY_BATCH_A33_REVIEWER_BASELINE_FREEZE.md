# SANAD Academy — Batch A33 Reviewer Baseline Freeze

## 1. Research-first consultation

Consulted before implementation/packet inspection:

- SANAD Academy reports A1–A32, prioritizing A8, A19–A23 and A28–A32.
- Existing A22 human-review engagement plan and A23 unsent outreach pack.
- Programme II and III findings, master synthesis, requirements/decision, evidence/source and clinical-validation registers.
- Approved scope, roadmap and unresolved-decision records.
- National AES Guide 2025 and Organic Law 2004-63/Article 23 source records.
- A30 instructional redesign, A31 evidence reconciliation and A32 review-package preparation.

The A33 work is documentation-only. No implementation, Academy content, review state, publication state or external outreach was changed.

Programme I remains unavailable and was not reconstructed.

## 2. A32 completeness gaps found

The earlier A32 package was not independently sufficient for a verbatim review because it:

- Centralized the exact baseline in a then-separate document, contrary to later one-file use.
- Used summarized wording for some feedback blocks instead of including every option-specific string.
- Did not always include all activity instructions, feedbackSpec rationale/retry guidance and clinical-boundary strings.
- Did not provide enough exact ID-level separation for every lesson section and option.
- Did not include a fully final immutable SHA-256 manifest.
- Used a baseline hash before the exact baseline had reached final completeness.

No old hash is reused as an approval identity. A33 establishes a new baseline and a new manifest workflow.

## 3. Repository-to-baseline comparison

The exact baseline was compared against `src/features/academy/modules.ts` for:

- `module-prevent-aes`
- `lesson-aes-exposure-and-reporting`
- `lesson-prevention-system-safety`
- `lesson-prevention-standard-precautions`
- `lesson-prevention-sharps-workspace`

Corrections made:

- Included exact module title and localized description.
- Included exact module, lesson and objective IDs and planned lesson state.
- Included exact lesson titles, section IDs, estimated durations and draft states.
- Included all M1, M5 system-safety, standard-precautions and sharps objectives.
- Included complete teaching text and all source cards and warnings.
- Included every MCQ prompt, instruction, general feedback, feedbackSpec and option feedback.
- Included all correct-option IDs and every distractor.
- Included retry policy and learner-facing retry guidance.
- Added review-item domain, qualification and authority matrices.

No discrepancy was silently corrected. Repository text is authoritative for this baseline.

## 4. Exact baseline coverage

The baseline file contains:

- The module title and FR/EN/AR description.
- The exact lesson titles and descriptions.
- Objective IDs and complete FR/EN/AR wording.
- Section IDs and teaching text.
- Warning and reference-card wording.
- Activity IDs and complete prompts/instructions.
- Every answer option and correct option.
- Every option-specific feedback string.
- General feedback and feedbackSpec text.
- Retry policy and retry guidance.
- Estimated minutes and all current draft states.
- Existing source mappings and source limitations.

## 5. Review domain matrix summary

- M1: subject-matter/privacy, bilingual/editorial and educational review. No clinical-practice, legal or filing-policy approval authority.
- M5 parent: subject-matter/editorial and bilingual review. No institutional policy or clinical authority.
- M5 system safety: subject-matter/editorial, bilingual and educational review. No clinical approval or local procedure authority.
- M5 standard precautions: qualified clinical/source, bilingual/editorial and educational review.
- M5 sharps/workspace: qualified clinical/source, bilingual/editorial and educational review.

M1 and M5 system-safety review do not imply approval of the clinical-sensitive M5 lessons.

## 6. Evidence and publication safeguards

- Article 23 remains limited to confidentiality.
- Guide p. 21 §8 supports the cross-role collaboration statement.
- Guide p. 22 §8.4 supports circumstances/recurrence.
- Guide p. 22 §8.3 remains limited to general standard-precaution examples and listed sharps principles.
- Braiki/Tlili records remain secondary/bibliographic; full texts are not presented as inspected evidence.
- No claim is upgraded to clinical approval or institutional endorsement.
- No M1 or M5 item is published or approved.

## 7. Simulated reviewer usability

A documentation-only usability pass confirmed that a reviewer can:

- Locate content by exact item, section, activity or option ID.
- Identify FR, EN or AR text.
- Select one of the four rubric outcomes.
- Enter sentence-level reasoning and suggested corrections.
- Name the required re-review domain.
- Identify source limitations and exact baseline hashes.

Remaining usability concerns:

- A reviewer still needs the exact final baseline and rubric hashes recorded before distribution.
- A reviewer must calculate the hash on the exact received file copy.
- Clinical-sensitive lessons require a qualified reviewer; no such reviewer is available or engaged.
- Human bilingual/editorial decisions remain open.
- The manifest must remain paired with the exact delivered baseline and rubric bytes.

No fake feedback, reviewer identity, qualification, signature or acceptance was created.

## 8. Fingerprint freeze

The bundle name and bundle version are:

- `sanad-academy`
- `1.0.0`

The exact final UTF-8 hashes at freeze time are:

| Artifact | SHA-256 |
|---|---|
| Baseline | `283890CF3846D478E356682BC8F06BE4AF3CE0C78FD1C1900BDB0602BD30EAF0` |
| Rubric | `748BEAA3AAE60B16EBD473CE6636421540520FC76F5A72AA47A90F7CB0E7C101` |
| Manifest | `54F02788F7F4EF740A2A014ED726B912053BE553A0F5F7F8DB7CF85D3019E4C0` |

The baseline and rubric hashes are immutable for this freeze. The manifest hash may be computed after no further edit to the manifest.

## 9. Remaining limitations

- Programme I remains unavailable.
- Full texts of Braiki/Tlili/Baraketi remain unavailable.
- Qualified clinical, bilingual and educational reviewers remain unavailable.
- No reviewer has accepted or been contacted.
- No screening, learner-use or device validation establishes approval.
- Further edits invalidate the prior hash and require a new freeze.

## 10. Preservation confirmation

No source-code or Academy content file was modified in A33.

No staging, commit, reset, outreach, publication, lifecycle transition or approval occurred.


---

# COMPLETE VERBATIM BASELINE APPENDIX

# SANAD Academy M1/M5 Verbatim Review Baseline

**Packet purpose:** Independent human assessment only.
**Export:** UTF-8 Markdown; line endings not part of content identity.
**Academy bundle:** `sanad-academy`
**Academy bundle version:** `1.0.0`
**Content/lesson/module review version:** `1.0.0`
**Publication authorization:** None
**Current status:** Draft review artifact

## Identity and publication state

| Item | Exact ID | State | Locale coverage | Estimated duration |
|---|---|---|---|---|
| M1 factual reporting lesson | `lesson-aes-exposure-and-reporting` | draft, `non_clinical` | fr/en/ar | 4 minutes |
| M5 parent module | `module-prevent-aes` | draft | fr/en/ar | n/a |
| M5 system safety lesson | `lesson-prevention-system-safety` | draft, `non_clinical` | fr/en/ar | 4 minutes |
| M5 standard precautions lesson | `lesson-prevention-standard-precautions` | draft, `clinical_sensitive` | fr/en/ar | 4 minutes |
| M5 sharps/workspace lesson | `lesson-prevention-sharps-workspace` | draft, `clinical_sensitive` | fr/en/ar | 4 minutes |

No item has publication evidence or an approved/published core state.

## M5 module parent

**ID:** `module-prevent-aes`
**Status:** draft
**Title / description**

- FR title: `Prévenir les AES`
- EN title: `Prevent blood exposure incidents`
- AR title: `الوقاية من حوادث التعرض للدم`
- FR description: `Étudier la collaboration entre métiers et la connaissance des circonstances AES comme repères de prévention, sans conclure à une procédure locale.`
- EN description: `Explore cross-role collaboration and knowledge of AES circumstances as prevention points, without inferring a local procedure.`
- AR description: `استكشاف التعاون بين المهن ومعرفة ظروف التعرض للدم كمبادئ للوقاية، دون استنتاج إجراء محلي.`

**Objective IDs:** `objective-system-level-prevention`, `objective-standard-precautions`, `objective-sharps-workspace`
**Lesson IDs:** `lesson-prevention-system-safety`, `lesson-prevention-standard-precautions`, `lesson-prevention-sharps-workspace`
**Planned lesson IDs:** none

## M1 — `lesson-aes-exposure-and-reporting`

**Module:** `module-understand-aes`
**Status:** draft
**Content category:** educational
**Clinical sensitivity:** non-clinical
**Estimated duration:** 4 minutes
**Activity IDs:** `activity-aes-factual-reporting`, `activity-aes-reporting-filing-boundary`

### Title

- FR: `Décrire factuellement une AES`
- EN: `Describe a blood exposure factually`
- AR: `وصف التعرض للدم بعبارات واقعية`

### Objective `objective-aes-factual-reporting`

- FR: `Choisir un compte rendu bref qui sépare les faits observables des interprétations non vérifiées et des démarches administratives.`
- EN: `Select a concise account that separates observable facts from unverified interpretations and administrative claims.`
- AR: `اختيار وصف موجز يفصل الوقائع الملحوظة عن التفسيرات غير المتحققة والإجراءات الإدارية.`
- Cognitive level: `apply`
- Status: draft
- Assessment IDs: `activity-aes-factual-reporting`, `activity-aes-reporting-filing-boundary`

### Section `lesson-aes-reporting-explanation`

**Type:** explanatory_text
**Status:** draft
**Source IDs:** `source-guide-national-aes-2025`
**Title**

- FR: `Faits observés et limites`
- EN: `Observed facts and limits`
- AR: `الوقائع الملحوظة وحدود الوصف`

**Body**

- FR: `Le Guide national prévoit le recueil de circonstances factuelles d’une AES (pp. 13 et 24). Pour décrire un événement, séparez ce qui a été observé de ce qui reste inconnu; ne déduisez ni cause ni conséquence que le récit n’établit pas.`
- EN: `The national Guide supports recording factual AES circumstances (pp. 13 and 24). When describing an event, separate what was observed from what remains unknown; do not infer a cause or consequence that the account does not establish.`
- AR: `يدعم الدليل الوطني تسجيل الوقائع والظروف المتعلقة بحادثة التعرض للدم (ص 13 و24). عند وصف الحدث، افصل بين ما لوحظ وما لا يزال مجهولاً، ولا تستنتج سبباً أو نتيجة لا يثبتها الوصف.`

### Section `lesson-aes-reporting-worked-example`

**Type:** fictional_scenario
**Status:** draft
**Source IDs:** `source-guide-national-aes-2025`
**Title**

- FR: `Exemple fictif`
- EN: `Fictional example`
- AR: `مثال افتراضي`

**Body**

- FR: `« À 9 h 20, pendant la préparation du matériel, un objet tranchant a touché le gant. Le récit ne précise pas si la peau a été touchée. » Cette phrase rapporte les faits donnés et garde l’incertitude visible.`
- EN: `“At 9:20, while equipment was being prepared, a sharp object touched the glove. The account does not say whether the skin was touched.” This sentence reports the given facts and keeps the uncertainty visible.`
- AR: `«عند الساعة 9:20، أثناء إعداد المعدات، لامس جسم حاد القفاز. ولا يوضح الوصف ما إذا كان الجلد قد لُمس.» تنقل هذه العبارة الوقائع المذكورة وتُبقي ما هو غير مؤكد واضحاً.`

### Section `lesson-aes-reporting-privacy`

**Type:** key_concept
**Status:** draft
**Source IDs:** `source-tunisia-privacy-law-2004-63`

- FR: `L’article 23 porte sur la confidentialité des données personnelles traitées. Il n’établit pas à lui seul une règle de minimisation des données. Dans cet exemple pédagogique fictif, aucun nom ni identifiant personnel n’est nécessaire.`
- EN: `Article 23 concerns the confidentiality of personal data being processed. It does not by itself establish a data-minimization rule. This fictional teaching example needs no name or personal identifier.`
- AR: `تتناول المادة 23 سرية البيانات الشخصية التي تتم معالجتها، ولا تقرر وحدها قاعدة لتقليل البيانات. ولا يحتاج هذا المثال التعليمي الافتراضي إلى اسم أو معرّف شخصي.`

### Section `lesson-aes-reporting-source`

**Type:** reference_card
**Status:** draft
**Source IDs:** `source-tunisia-privacy-law-2004-63`, `source-guide-national-aes-2025`

- FR: `Décrire les circonstances dans cette leçon ne revient pas à déposer une déclaration administrative, une demande liée à l’emploi, une demande d’assurance ou une demande d’indemnisation. Aucun circuit ni délai n’est défini. L’article 23 concerne la confidentialité; il ne crée pas une procédure AES.`
- EN: `Describing circumstances in this lesson is not filing an administrative, employment, insurance or compensation claim. No route or deadline is defined. Article 23 concerns confidentiality; it does not create an AES procedure.`
- AR: `إن وصف الظروف في هذا الدرس لا يعني تقديم تصريح إداري أو مطالبة متعلقة بالعمل أو التأمين أو التعويض. ولا يحدد الدرس مساراً أو مهلة. تتعلق المادة 23 بالسرية ولا تنشئ إجراءً لحوادث التعرض للدم.`

### Activity `activity-aes-factual-reporting`

**Type:** mcq
**Status:** draft
**Retry:** allowed
**Objective IDs:** `objective-aes-factual-reporting`
**Source IDs:** `source-guide-national-aes-2025`
**Prompt**

- FR: `Dans l’exemple fictif, quel énoncé reste dans les faits rapportés?`
- EN: `In the fictional example, which statement stays within the reported facts?`
- AR: `في المثال الافتراضي، أي عبارة تلتزم بالوقائع المذكورة؟`

**Instructions**

- FR: `Choisissez une seule réponse.`
- EN: `Choose one answer.`
- AR: `اختر إجابة واحدة.`

**General feedback**

- FR: `Comparez chaque énoncé avec le récit: gardez les faits observés et laissez visibles les inconnues.`
- EN: `Compare each statement with the account: keep observed facts and leave unknowns explicit.`
- AR: `قارن كل عبارة بالوصف: احتفظ بالوقائع الملحوظة وأبقِ ما هو مجهول واضحاً.`

**Feedback specification**

- FR rationale: `L’exemple donne l’heure, l’activité et le contact avec le gant; il ne précise pas si la peau a été touchée et n’établit aucune cause.`
- EN rationale: `The example gives the time, activity and glove contact; it does not say whether skin was touched or establish a cause.`
- AR rationale: `يذكر المثال الوقت والنشاط وملامسة القفاز؛ ولا يوضح ما إذا كان الجلد قد لُمس ولا يثبت سبباً.`
- FR retry guidance: `Séparez ce que le récit indique de toute interprétation ou conclusion ajoutée.`
- EN retry guidance: `Separate what the account states from any added interpretation or conclusion.`
- AR retry guidance: `افصل ما يذكره الوصف عن أي تفسير أو استنتاج مضاف.`

**Options**

1. `reporting-observed-facts` — **correct**
   - FR: `À 9 h 20, pendant la préparation du matériel, un objet tranchant a touché le gant; le récit ne précise pas si la peau a été touchée.`
   - EN: `At 9:20, while equipment was being prepared, a sharp object touched the glove; the account does not say whether the skin was touched.`
   - AR: `عند الساعة 9:20، أثناء إعداد المعدات، لامس جسم حاد القفاز؛ ولا يوضح الوصف ما إذا كان الجلد قد لُمس.`
2. `reporting-assign-blame`
   - FR: `La personne a été négligente.`
   - EN: `The person was careless.`
   - AR: `كان الشخص مهملاً.`
3. `reporting-infer-cause`
   - FR: `Le récit établit la cause de l’événement.`
   - EN: `The account establishes the cause of the event.`
   - AR: `يثبت الوصف سبب الحدث.`
4. `reporting-infer-claim`
   - FR: `Cette description dépose une demande d’indemnisation.`
   - EN: `This description files a compensation claim.`
   - AR: `يقدم هذا الوصف مطالبة بالتعويض.`

**Option feedback**

- `reporting-observed-facts`
  - FR: `Correct. L’énoncé reprend les informations données et signale ce qui reste inconnu.`
  - EN: `Correct. This statement uses the information provided and marks what remains unknown.`
  - AR: `صحيح. تعيد العبارة المعلومات الواردة وتوضح ما لا يزال مجهولاً.`
- `reporting-assign-blame`
  - FR: `Le récit ne décrit pas le comportement de la personne; il ne permet donc pas cette attribution.`
  - EN: `The account does not describe the person’s behaviour, so it does not support this attribution.`
  - AR: `لا يصف النص سلوك الشخص، ولذلك لا يسند هذا الحكم.`
- `reporting-infer-cause`
  - FR: `Le récit décrit des circonstances, mais n’établit pas la cause de l’événement.`
  - EN: `The account describes circumstances but does not establish the event’s cause.`
  - AR: `يصف النص الظروف، لكنه لا يثبت سبب الحدث.`
- `reporting-infer-claim`
  - FR: `Un compte rendu factuel dans cet exercice n’est pas une demande d’indemnisation.`
  - EN: `A factual account in this exercise is not a compensation claim.`
  - AR: `الوصف الواقعي في هذا التمرين ليس مطالبة بالتعويض.`

### Activity `activity-aes-reporting-filing-boundary`

**Type:** mcq
**Status:** draft
**Retry:** allowed
**Objective IDs:** `objective-aes-factual-reporting`
**Source IDs:** `source-guide-national-aes-2025`, `source-tunisia-privacy-law-2004-63`

**Prompt**

- FR: `Que distingue correctement la description factuelle d’une démarche administrative ou d’indemnisation?`
- EN: `Which statement correctly distinguishes a factual account from an administrative or compensation claim?`
- AR: `أي عبارة تميز على نحو صحيح بين الوصف الواقعي والإجراء الإداري أو مطالبة التعويض؟`

**Instructions**

- FR: `Choisissez une seule réponse.`
- EN: `Choose one answer.`
- AR: `اختر إجابة واحدة.`

**General feedback**

- FR: `La leçon porte sur la description des circonstances; elle ne dépose ni déclaration ni demande et ne définit aucun circuit.`
- EN: `The lesson concerns describing circumstances; it files no declaration or claim and defines no route.`
- AR: `يتناول الدرس وصف الظروف؛ ولا يقدم تصريحاً أو مطالبة ولا يحدد مساراً.`

**Feedback specification**

- FR rationale: `Le Guide étaye le recueil de circonstances factuelles; ni ce cours ni l’article 23 ne définissent un circuit de déclaration ou d’indemnisation.`
- EN rationale: `The Guide supports recording factual circumstances; neither this lesson nor Article 23 defines a reporting or compensation route.`
- AR rationale: `يدعم الدليل تسجيل الظروف الواقعية؛ ولا يحدد هذا الدرس ولا المادة 23 مساراً للتصريح أو التعويض.`
- FR retry guidance: `Demandez-vous si l’énoncé décrit un fait ou prétend effectuer une démarche administrative.`
- EN retry guidance: `Ask whether the statement describes a fact or claims to perform an administrative process.`
- AR retry guidance: `اسأل نفسك هل تصف العبارة واقعة أم تدعي تنفيذ إجراء إداري.`

**Options**

1. `reporting-account-not-claim` — **correct**
   - FR: `Le récit décrit les circonstances; il ne constitue pas à lui seul une déclaration administrative ou une demande d’indemnisation.`
   - EN: `The account describes circumstances; by itself, it is not an administrative declaration or compensation claim.`
   - AR: `يصف السرد الظروف؛ ولا يشكل بمفرده تصريحاً إدارياً أو مطالبة بالتعويض.`
2. `reporting-account-files-claim`
   - FR: `Tout récit factuel déclenche automatiquement une déclaration et une indemnisation.`
   - EN: `Every factual account automatically files a declaration and compensation claim.`
   - AR: `يؤدي كل وصف واقعي تلقائياً إلى تقديم تصريح ومطالبة بالتعويض.`
3. `reporting-law-sets-route`
   - FR: `L’article 23 fixe le circuit et le délai de déclaration d’une AES.`
   - EN: `Article 23 sets the route and deadline for reporting an AES.`
   - AR: `تحدد المادة 23 مسار وموعد التصريح بحادثة التعرض للدم.`
4. `reporting-no-facts-no-record`
   - FR: `Sans connaître la cause, aucune circonstance ne peut être décrite.`
   - EN: `Without knowing the cause, no circumstances can be described.`
   - AR: `من دون معرفة السبب، لا يمكن وصف أي ظروف.`

**Option feedback**

- `reporting-account-not-claim`
  - FR: `Correct. La description factuelle et le dépôt d’une déclaration ou d’une demande sont des démarches distinctes.`
  - EN: `Correct. Factual description and filing a declaration or claim are distinct actions.`
  - AR: `صحيح. وصف الوقائع وتقديم تصريح أو مطالبة إجراءان مختلفان.`
- `reporting-account-files-claim`
  - FR: `Le contenu de cet exercice n’effectue aucune démarche administrative ou financière.`
  - EN: `This exercise’s content performs no administrative or financial process.`
  - AR: `لا ينفذ محتوى هذا التمرين أي إجراء إداري أو مالي.`
- `reporting-law-sets-route`
  - FR: `L’article 23 porte sur la confidentialité des données traitées; il ne fixe pas de circuit AES.`
  - EN: `Article 23 concerns confidentiality of processed data; it does not set an AES reporting route.`
  - AR: `تتعلق المادة 23 بسرية البيانات المعالجة؛ ولا تحدد مساراً للتصريح بحوادث التعرض للدم.`
- `reporting-no-facts-no-record`
  - FR: `Des circonstances observées peuvent être décrites sans connaître la cause.`
  - EN: `Observed circumstances can be described without knowing the cause.`
  - AR: `يمكن وصف الظروف الملحوظة دون معرفة السبب.`

## M5 — `lesson-prevention-system-safety`

**Module:** `module-prevent-aes`
**Status:** draft
**Content category:** educational
**Clinical sensitivity:** non-clinical
**Estimated duration:** 4 minutes
**Activity IDs:** `activity-prevention-system-safety`, `activity-prevention-system-safety-application`

### Title

- FR: `Prévenir grâce à l’organisation du travail`
- EN: `Prevent through work organization`
- AR: `الوقاية من خلال تنظيم العمل`

### Objective `objective-system-level-prevention`

- FR: `Distinguer les repères de prévention du Guide des conclusions causales ou procédures locales non établies.`
- EN: `Distinguish the Guide’s prevention points from unsupported causal conclusions or local procedures.`
- AR: `التمييز بين مبادئ الوقاية الواردة في الدليل والاستنتاجات السببية أو الإجراءات المحلية غير المثبتة.`
- Cognitive level: `apply`
- Status: draft
- Assessment IDs: `activity-prevention-system-safety`, `activity-prevention-system-safety-application`

### Section `lesson-prevention-system-safety-explanation`

**Type:** explanatory_text
**Title:** FR `Deux repères de prévention`; EN `Two prevention points`; AR `نقطتان للوقاية`

- FR: `Le Guide national indique que la prévention nécessite la collaboration entre plusieurs métiers d’un établissement de santé (p. 21). Il qualifie aussi la connaissance des circonstances d’une AES d’importante pour prévenir une récidive (p. 22, §8.4). Ces repères ne désignent ni une cause dans un cas précis ni une procédure locale.`
- EN: `The national Guide states that prevention requires collaboration among different occupational groups in a health facility (p. 21). It also describes knowledge of AES circumstances as important for preventing recurrence (p. 22, §8.4). These points identify neither a cause in a particular case nor a local procedure.`
- AR: `يذكر الدليل الوطني أن الوقاية تتطلب التعاون بين مختلف المهن في المؤسسة الصحية (ص 21). كما يصف معرفة ظروف حادثة التعرض للدم بأنها مهمة لمنع تكرارها (ص 22، §8.4). ولا تحدد هذه المبادئ سبباً لحالة بعينها أو إجراءً محلياً.`

### Section `lesson-prevention-system-safety-example`

**Type:** comparison

**Item `prevention-individual-vigilance`**

- FR label: `Lecture individuelle seule`
- EN label: `Individual-only reading`
- AR label: `تفسير فردي فقط`
- FR: `Attribuer l’événement au comportement d’une personne sans examiner les circonstances décrites.`
- EN: `Attribute the event to one person’s behaviour without examining the described circumstances.`
- AR: `نسبة الحدث إلى سلوك شخص واحد دون فحص الظروف الموصوفة.`

**Item `prevention-system-learning`**

- FR label: `Lecture étayée par le Guide`
- EN label: `Guide-supported reading`
- AR label: `قراءة يسندها الدليل`
- FR: `Examiner les circonstances décrites et considérer la collaboration entre métiers, sans déduire une cause que le récit n’établit pas.`
- EN: `Examine the described circumstances and consider collaboration across roles, without inferring a cause the account does not establish.`
- AR: `فحص الظروف الموصوفة والنظر في التعاون بين المهن، دون استنتاج سبب لا يثبته الوصف.`

### Section `lesson-prevention-system-safety-warning`

- FR: `Cette leçon ne définit aucun canal de déclaration, aucune responsabilité institutionnelle locale ni aucun délai.`
- EN: `This lesson defines no reporting channel, local institutional responsibility or deadline.`
- AR: `لا يحدد هذا الدرس قناة للإبلاغ ولا مسؤولية مؤسسية محلية ولا مهلة.`

### Section `lesson-prevention-system-safety-source`

**Type:** reference_card
**Source IDs:** `source-guide-national-aes-2025`

- FR: `Guide National AES 2025, pp. 21–22, §8.4: collaboration entre métiers et connaissance des circonstances. Le texte de la source est en français; cette leçon n’en déduit aucune procédure locale ni efficacité mesurée.`
- EN: `National AES Guide 2025, pp. 21–22, §8.4: collaboration across roles and knowledge of circumstances. The source text is in French; this lesson infers no local procedure or measured effectiveness.`
- AR: `الدليل الوطني لحوادث التعرض للدم 2025، الصفحتان 21 و22، §8.4: التعاون بين المهن ومعرفة الظروف. نص المصدر بالفرنسية؛ ولا يستنتج هذا الدرس إجراءً محلياً أو فعالية مقاسة.`

### Activity `activity-prevention-system-safety`

**Type:** mcq
**Status:** draft
**Retry:** allowed
**Objective IDs:** `objective-system-level-prevention`

**Prompt**

- FR: `Quel énoncé reprend les deux repères de prévention cités par le Guide national?`
- EN: `Which statement reflects the two prevention points cited in the national Guide?`
- AR: `أي عبارة تعكس نقطتي الوقاية الواردتين في الدليل الوطني؟`

**Instructions**

- FR: `Choisissez une seule réponse.`
- EN: `Choose one answer.`
- AR: `اختر إجابة واحدة.`

**General feedback**

- FR: `Le Guide associe la prévention à la collaboration entre métiers et à la connaissance des circonstances; il ne décrit pas une procédure locale.`
- EN: `The Guide links prevention with collaboration across roles and knowledge of circumstances; it does not describe a local procedure.`
- AR: `يربط الدليل الوقاية بالتعاون بين المهن ومعرفة الظروف؛ ولا يصف إجراءً محلياً.`

**Feedback specification**

- FR rationale: `Le Guide énonce la collaboration entre plusieurs métiers (p. 21) et l’importance de connaître les circonstances d’une AES (p. 22, §8.4).`
- EN rationale: `The Guide states the need for collaboration among occupational groups (p. 21) and the importance of knowing AES circumstances (p. 22, §8.4).`
- AR rationale: `يذكر الدليل ضرورة التعاون بين المهن (ص 21) وأهمية معرفة ظروف حادثة التعرض للدم (ص 22، §8.4).`
- FR retry guidance: `Vérifiez si l’énoncé mentionne les deux idées du Guide sans ajouter une cause ou une procédure.`
- EN retry guidance: `Check whether the statement includes both Guide points without adding a cause or procedure.`
- AR retry guidance: `تحقق مما إذا كانت العبارة تذكر نقطتي الدليل دون إضافة سبب أو إجراء.`

**Options**

1. `system-individual-only`
   - FR: `La prévention repose uniquement sur la vigilance d’une personne.`
   - EN: `Prevention depends only on one person’s vigilance.`
   - AR: `تعتمد الوقاية على يقظة شخص واحد فقط.`
2. `system-learning` — **correct**
   - FR: `La prévention nécessite la collaboration entre métiers; connaître les circonstances d’une AES est important pour prévenir une récidive.`
   - EN: `Prevention requires collaboration across occupational roles; knowing AES circumstances is important for preventing recurrence.`
   - AR: `تتطلب الوقاية التعاون بين المهن؛ ومعرفة ظروف حادثة التعرض للدم مهمة لمنع تكرارها.`
3. `system-single-cause`
   - FR: `Une fiche d’événement établit à elle seule une cause et la mesure locale à appliquer.`
   - EN: `An event record alone establishes a cause and the local measure to apply.`
   - AR: `يثبت سجل الحدث وحده السبب والتدبير المحلي الواجب تطبيقه.`
4. `system-universal-procedure`
   - FR: `Le Guide fixe une procédure unique pour chaque établissement.`
   - EN: `The Guide sets one procedure for every facility.`
   - AR: `يحدد الدليل إجراءً واحداً لكل مؤسسة.`

**Option feedback**

- `system-individual-only`
  - FR: `Le Guide précise que la prévention nécessite aussi une collaboration entre différents métiers.`
  - EN: `The Guide states that prevention requires collaboration among different occupational groups.`
  - AR: `يذكر الدليل أن الوقاية تتطلب التعاون بين مختلف المهن.`
- `system-learning`
  - FR: `Correct. Ces deux éléments correspondent aux repères du Guide, sans attribuer une cause précise.`
  - EN: `Correct. These two elements match the Guide’s points without assigning a specific cause.`
  - AR: `صحيح. يتوافق هذان العنصران مع ما يورده الدليل دون نسبة سبب محدد.`
- `system-single-cause`
  - FR: `Le Guide souligne l’importance des circonstances, mais ce choix ajoute une cause et une mesure que la fiche ne prouve pas.`
  - EN: `The Guide emphasizes circumstances, but this choice adds a cause and measure that the record does not establish.`
  - AR: `يؤكد الدليل أهمية الظروف، لكن هذا الخيار يضيف سبباً وتدبيراً لا يثبتهما السجل.`
- `system-universal-procedure`
  - FR: `Le passage cité ne fixe pas une procédure applicable à chaque établissement.`
  - EN: `The cited passage does not set a procedure for every facility.`
  - AR: `لا يحدد المقطع المذكور إجراءً ينطبق على كل مؤسسة.`

### Activity `activity-prevention-system-safety-application`

**Type:** mcq
**Status:** draft
**Retry:** allowed
**Objective IDs:** `objective-system-level-prevention`

**Prompt**

- FR: `Mise en situation fictive : une note indique quand et pendant quelle activité un événement s’est produit, sans en préciser la cause. Quelle lecture respecte les limites du Guide?`
- EN: `Fictional situation: a note gives when and during which activity an event occurred, but not its cause. Which interpretation respects the Guide’s limits?`
- AR: `موقف افتراضي: يذكر سجل متى وأثناء أي نشاط وقع حدث ما، دون تحديد سببه. أي تفسير يراعي حدود الدليل؟`

**Instructions**

- FR: `Choisissez une seule réponse.`
- EN: `Choose one answer.`
- AR: `اختر إجابة واحدة.`

**General feedback**

- FR: `La note peut être examinée à la lumière des circonstances et de la collaboration entre métiers; elle ne prouve ni cause ni procédure locale.`
- EN: `The note can be considered in light of its circumstances and collaboration across roles; it proves neither a cause nor a local procedure.`
- AR: `يمكن النظر في السجل في ضوء الظروف والتعاون بين المهن؛ لكنه لا يثبت سبباً ولا إجراءً محلياً.`

**Feedback specification**

- FR rationale: `Le Guide relie la connaissance des circonstances à la prévention d’une récidive, sans établir la cause de cette mise en situation fictive.`
- EN rationale: `The Guide relates knowledge of circumstances to preventing recurrence, without establishing the cause in this fictional situation.`
- AR rationale: `يربط الدليل معرفة الظروف بمنع تكرار الحوادث، لكنه لا يثبت سبب هذا الموقف الافتراضي.`
- FR retry guidance: `Choisissez ce que le texte permet de dire; ne complétez pas la note par une cause ou une règle locale.`
- EN retry guidance: `Choose what the text supports; do not add a cause or local rule to the note.`
- AR retry guidance: `اختر ما يسنده النص؛ ولا تضف إلى السجل سبباً أو قاعدة محلية.`

**Options**

1. `system-application-bounded` — **correct**
   - FR: `Examiner les circonstances décrites et considérer la collaboration entre métiers, sans déduire une cause ou une règle locale absente.`
   - EN: `Examine the described circumstances and consider collaboration across roles; do not infer an unstated cause or local rule.`
   - AR: `فحص الظروف الموصوفة والنظر في التعاون بين المهن؛ وعدم استنتاج سبب أو قاعدة محلية غير مذكورة.`
2. `system-application-individual`
   - FR: `Conclure que la personne a manqué de vigilance.`
   - EN: `Conclude that the person lacked vigilance.`
   - AR: `استنتاج أن الشخص لم يكن يقظاً.`
3. `system-application-equipment`
   - FR: `Conclure qu’un équipement précis a causé l’événement.`
   - EN: `Conclude that a specific piece of equipment caused the event.`
   - AR: `استنتاج أن معدة محددة تسببت في الحدث.`
4. `system-application-local-rule`
   - FR: `Imposer une nouvelle procédure à l’établissement.`
   - EN: `Require the facility to adopt a new procedure.`
   - AR: `فرض إجراء جديد على المؤسسة.`

**Option feedback**

- `system-application-bounded`
  - FR: `Correct. Le Guide soutient l’attention portée aux circonstances et à la collaboration; la vignette n’ajoute aucune preuve de cause.`
  - EN: `Correct. The Guide supports attention to circumstances and collaboration; the vignette adds no evidence of cause.`
  - AR: `صحيح. يدعم الدليل الاهتمام بالظروف والتعاون؛ ولا يقدم الموقف دليلاً إضافياً على السبب.`
- `system-application-individual`
  - FR: `La note ne décrit pas le comportement de la personne et ne permet pas cette conclusion.`
  - EN: `The note does not describe the person’s behaviour and does not support this conclusion.`
  - AR: `لا يصف السجل سلوك الشخص ولا يسند هذا الاستنتاج.`
- `system-application-equipment`
  - FR: `La note mentionne une activité, mais n’identifie aucun équipement comme cause.`
  - EN: `The note mentions an activity but does not identify any equipment as the cause.`
  - AR: `يذكر السجل نشاطاً، لكنه لا يحدد أي معدة بوصفها السبب.`
- `system-application-local-rule`
  - FR: `Le Guide cité ne définit pas la procédure propre à un établissement.`
  - EN: `The cited Guide does not define a facility-specific procedure.`
  - AR: `لا يحدد الدليل المذكور إجراءً خاصاً بمؤسسة بعينها.`

## M5 — `lesson-prevention-standard-precautions`

**Module:** `module-prevent-aes`
**Status:** draft
**Content category:** clinical
**Clinical sensitivity:** clinical_sensitive
**Estimated duration:** 4 minutes
**Activity ID:** `activity-prevention-standard-precautions`

### Title

- FR: `Repérer les précautions standard`
- EN: `Recognize standard precautions`
- AR: `التعرّف على الاحتياطات القياسية`

### Objective `objective-standard-precautions`

- FR: `Reconnaître les précautions standard comme un cadre général dont l’application tient compte de l’activité.`
- EN: `Recognize standard precautions as a general framework applied with regard to the activity.`
- AR: `التعرّف على الاحتياطات القياسية كإطار عام يراعي النشاط عند تطبيقه.`
- Cognitive level: `understand`
- Status: draft
- Assessment ID: `activity-prevention-standard-precautions`

### Section `lesson-prevention-standard-precautions-objective`

**Status:** draft
**Type:** learning_objective
**Source IDs:** `source-guide-national-aes-2025`

### Section `lesson-prevention-standard-precautions-explanation`

**Type:** explanatory_text
**Title**

- FR: `Des mesures générales, adaptées à l’activité`
- EN: `General measures, matched to the activity`
- AR: `تدابير عامة تُكيّف بحسب النشاط`

**Body**

- FR: `Le Guide national présente les précautions standard comme un ensemble de pratiques de prévention, notamment l’hygiène des mains et des protections adaptées à l’activité et au risque de projection. Il cite aussi des pratiques sûres pour les soins et la manipulation du matériel. Ces exemples ne remplacent ni l’évaluation professionnelle ni les procédures approuvées de l’établissement.`
- EN: `The national guide presents standard precautions as a set of prevention practices, including hand hygiene and protection matched to the activity and splash risk. It also cites safe practices for care and equipment handling. These examples replace neither professional judgement nor the institution’s approved procedures.`
- AR: `يعرض الدليل الوطني الاحتياطات القياسية كمجموعة من ممارسات الوقاية، منها نظافة اليدين ووسائل الحماية الملائمة للنشاط وخطر التناثر. ويذكر أيضاً ممارسات آمنة للرعاية والتعامل مع المعدات. ولا تغني هذه الأمثلة عن التقييم المهني أو إجراءات المؤسسة المعتمدة.`

### Section `lesson-prevention-standard-precautions-summary`

- FR: `À retenir : les précautions standard forment un cadre général de prévention; leur application concrète dépend de l’activité et des procédures approuvées.`
- EN: `Remember: standard precautions form a general prevention framework; their practical application depends on the activity and approved procedures.`
- AR: `تذكّر: تشكّل الاحتياطات القياسية إطاراً عاماً للوقاية؛ ويعتمد تطبيقها العملي على النشاط والإجراءات المعتمدة.`

### Section `lesson-prevention-standard-precautions-boundary`

- FR: `Cette leçon ne prescrit pas un équipement pour chaque geste et ne définit pas de procédure locale. Les choix concrets relèvent des professionnels et des protocoles approuvés.`
- EN: `This lesson does not prescribe equipment for every task or define a local procedure. Specific choices belong to professionals and approved protocols.`
- AR: `لا يصف هذا الدرس معدات لكل إجراء ولا يحدد إجراءً محلياً. وتعود الخيارات المحددة إلى المهنيين والبروتوكولات المعتمدة.`

### Section `lesson-prevention-standard-precautions-source`

- FR: `Guide National AES 2025, p. 22, section 8.3. La source donne des exemples de précautions standard; elle ne valide pas leur mise en œuvre locale ni une consigne universelle indépendante du contexte.`
- EN: `National AES Guide 2025, p. 22, section 8.3. The source gives examples of standard precautions; it does not validate local implementation or a context-independent universal instruction.`
- AR: `دليل AES الوطني 2025، ص. 22، القسم 8.3. يورد المصدر أمثلة على الاحتياطات القياسية؛ ولا يصادق على تطبيق محلي أو تعليمات موحّدة مستقلة عن السياق.`

### Activity `activity-prevention-standard-precautions`

**Type:** mcq
**Status:** draft
**Retry:** allowed
**Objective ID:** `objective-standard-precautions`
**Source ID:** `source-guide-national-aes-2025`

**Prompt**

- FR: `Quel énoncé résume le mieux les précautions standard présentées dans le guide national ?`
- EN: `Which statement best summarizes the standard precautions in the national guide?`
- AR: `أي عبارة تلخّص على أفضل وجه الاحتياطات القياسية الواردة في الدليل الوطني؟`

**Instructions**

- FR: `Choisissez une réponse.`
- EN: `Choose one answer.`
- AR: `اختر إجابة واحدة.`

**General feedback**

- FR: `Les précautions standard associent des pratiques générales à une protection adaptée à l’activité; les procédures approuvées précisent leur mise en œuvre.`
- EN: `Standard precautions combine general practices with protection matched to the activity; approved procedures specify how they are applied.`
- AR: `تجمع الاحتياطات القياسية بين ممارسات عامة ووسائل حماية ملائمة للنشاط؛ وتحدد الإجراءات المعتمدة كيفية تطبيقها.`

**Clinical-boundary feedbackSpec**

- FR: `Cette vérification de connaissance ne prescrit pas d’équipement et ne remplace pas les protocoles locaux approuvés.`
- EN: `This knowledge check does not prescribe equipment or replace approved local protocols.`
- AR: `لا يصف هذا التحقق المعرفي معدات ولا يغني عن البروتوكولات المحلية المعتمدة.`

**Options**

1. `standard-precautions-contextual` — **correct**
   - FR: `Un cadre général, dont l’application concrète tient compte de l’activité.`
   - EN: `A general framework whose practical application takes the activity into account.`
   - AR: `إطار عام يراعي النشاط عند تطبيقه عملياً.`
2. `standard-precautions-fixed-kit`
   - FR: `Un équipement identique à porter pour chaque activité, sans distinction.`
   - EN: `The same equipment to wear for every activity, without distinction.`
   - AR: `المعدات نفسها التي تُرتدى في كل نشاط دون تمييز.`
3. `standard-precautions-vaccination`
   - FR: `Un calendrier de vaccination et de suivi après exposition.`
   - EN: `A vaccination and post-exposure follow-up schedule.`
   - AR: `جدول للتطعيم والمتابعة بعد التعرض.`

**Option feedback**

- `standard-precautions-contextual`
  - FR: `Le guide donne des exemples généraux, notamment l’hygiène des mains et une protection adaptée à l’exposition.`
  - EN: `The guide gives general examples, including hand hygiene and protection matched to exposure.`
  - AR: `يورد الدليل أمثلة عامة، منها نظافة اليدين ووسائل الحماية الملائمة للتعرض.`
- `standard-precautions-fixed-kit`
  - FR: `La source relie certaines protections au risque de projection ou à l’activité; elle ne prescrit pas un kit identique pour tout geste.`
  - EN: `The source links some protection to splash risk or activity; it does not prescribe an identical kit for every task.`
  - AR: `يربط المصدر بعض وسائل الحماية بخطر التناثر أو بالنشاط؛ ولا يصف مجموعة معدات واحدة لكل إجراء.`
- `standard-precautions-vaccination`
  - FR: `La vaccination et le suivi après exposition sont hors de l’objectif de cette activité.`
  - EN: `Vaccination and post-exposure follow-up are outside this activity’s objective.`
  - AR: `التطعيم والمتابعة بعد التعرض خارج هدف هذا النشاط.`

## M5 — `lesson-prevention-sharps-workspace`

**Module:** `module-prevent-aes`
**Status:** draft
**Content category:** clinical
**Clinical sensitivity:** clinical_sensitive
**Estimated duration:** 4 minutes
**Activity ID:** `activity-prevention-sharps-workspace`

### Title

- FR: `Réduire les risques liés aux objets piquants et tranchants`
- EN: `Reduce sharps-related risks`
- AR: `الحد من مخاطر الأدوات الحادة والوخزية`

### Objective `objective-sharps-workspace`

- FR: `Identifier les principes de prévention des blessures par objets piquants et tranchants sans définir une procédure locale.`
- EN: `Identify sharps-injury prevention principles without defining a local procedure.`
- AR: `تحديد مبادئ الوقاية من إصابات الأدوات الحادة والوخزية دون وضع إجراء محلي.`
- Cognitive level: `understand`
- Status: draft
- Assessment ID: `activity-prevention-sharps-workspace`

### Section `lesson-prevention-sharps-workspace-explanation`

**Type:** explanatory_text
**Title**

- FR: `Penser à la sécurité du poste de travail`
- EN: `Think about workspace safety`
- AR: `التفكير في سلامة مكان العمل`

**Body**

- FR: `Le Guide national identifie plusieurs principes de prévention des blessures par objets piquants ou tranchants : éviter le recapuchonnage et le désassemblage manuel, privilégier les techniques sans contact, et prévoir un collecteur adapté à proximité sans le surcharger. Cette leçon aide à reconnaître ces principes; elle ne décrit pas une séquence de manipulation ou d’élimination.`
- EN: `The national guide identifies several principles for preventing sharps injuries: avoid recapping and manual disconnection, prefer no-touch techniques, and have a suitable sharps container nearby without overfilling it. This lesson helps learners recognize these principles; it does not describe a handling or disposal sequence.`
- AR: `يحدّد الدليل الوطني عدة مبادئ للوقاية من إصابات الأدوات الحادة: تجنب إعادة تغطية الإبر وفصلها يدوياً، وتفضيل تقنيات عدم اللمس، وتوفير حاوية مناسبة للأدوات الحادة بالقرب من مكان العمل دون ملئها أكثر من اللازم. يساعد هذا الدرس على التعرّف على هذه المبادئ، ولا يصف تسلسلاً للتعامل مع الأدوات أو التخلص منها.`

### Section `lesson-prevention-sharps-workspace-summary`

- FR: `À retenir : la prévention des objets piquants et tranchants associe des pratiques de non-manipulation à un environnement de travail équipé et organisé.`
- EN: `Remember: sharps prevention combines non-manipulation practices with an equipped and organized work environment.`
- AR: `تذكّر: تجمع الوقاية من الأدوات الحادة بين ممارسات تجنب المناولة وبيئة عمل مجهزة ومنظمة.`

### Section `lesson-prevention-sharps-workspace-boundary`

- FR: `Les choix de matériel, les consignes de manipulation et les circuits de déchets dépendent des procédures locales approuvées. Cette leçon ne traite pas de vaccination contre le VHB ni de conduite post-exposition.`
- EN: `Equipment choices, handling instructions and waste routes depend on approved local procedures. This lesson does not cover HBV vaccination or post-exposure management.`
- AR: `تعتمد خيارات المعدات وتعليمات المناولة ومسارات النفايات على الإجراءات المحلية المعتمدة. ولا يتناول هذا الدرس التطعيم ضد التهاب الكبد B أو تدبير ما بعد التعرض.`

### Section `lesson-prevention-sharps-workspace-source`

- FR: `Guide National AES 2025, p. 22, section 8.3. Le guide soutient ces principes généraux, mais ne valide pas le choix d’un équipement spécifique ni une procédure institutionnelle actuelle.`
- EN: `National AES Guide 2025, p. 22, section 8.3. The guide supports these general principles, but does not validate a specific equipment choice or a current institutional procedure.`
- AR: `يدعم دليل AES الوطني 2025، ص. 22، القسم 8.3، هذه المبادئ العامة، لكنه لا يصادق على اختيار معدات محددة أو إجراء مؤسسي حالي.`

### Activity `activity-prevention-sharps-workspace`

**Type:** mcq
**Status:** draft
**Retry:** allowed
**Objective ID:** `objective-sharps-workspace`
**Source ID:** `source-guide-national-aes-2025`

**Prompt**

- FR: `Quel ensemble correspond aux principes de prévention des objets piquants et tranchants cités dans le guide ?`
- EN: `Which set matches the sharps-prevention principles cited in the guide?`
- AR: `أي مجموعة تتوافق مع مبادئ الوقاية من الأدوات الحادة والوخزية الواردة في الدليل؟`

**Instructions**

- FR: `Choisissez une réponse.`
- EN: `Choose one answer.`
- AR: `اختر إجابة واحدة.`

**General feedback**

- FR: `Le guide relie les pratiques de non-manipulation à la disponibilité et à l’utilisation appropriée des collecteurs; il ne remplace pas les protocoles locaux.`
- EN: `The guide links non-manipulation practices with the availability and appropriate use of containers; it does not replace local protocols.`
- AR: `يربط الدليل ممارسات تجنب المناولة بتوافر الحاويات واستخدامها الملائم؛ ولا يغني عن البروتوكولات المحلية.`

**Clinical-boundary feedbackSpec**

- FR: `Cette activité ne définit aucun équipement, geste de manipulation ou circuit local de déchets.`
- EN: `This activity defines no equipment, handling step or local waste route.`
- AR: `لا يحدد هذا النشاط معدات أو خطوة مناولة أو مساراً محلياً للنفايات.`

**Options**

1. `sharps-prevention-principles` — **correct**
   - FR: `Éviter le recapuchonnage et prévoir un collecteur adapté à proximité, sans le surcharger.`
   - EN: `Avoid recapping and have a suitable sharps container nearby without overfilling it.`
   - AR: `تجنب إعادة تغطية الإبر وتوفير حاوية مناسبة للأدوات الحادة بالقرب من المكان دون ملئها أكثر من اللازم.`
2. `sharps-recap-by-default`
   - FR: `Recapuchonner systématiquement avant de chercher un collecteur.`
   - EN: `Always recap before looking for a container.`
   - AR: `إعادة تغطية الإبرة دائماً قبل البحث عن حاوية.`
3. `sharps-disposal-by-learner`
   - FR: `Définir soi-même le circuit d’élimination applicable à l’établissement.`
   - EN: `Decide independently which disposal route applies at the institution.`
   - AR: `تحديد مسار التخلص المعمول به في المؤسسة بصورة مستقلة.`

**Option feedback**

- `sharps-prevention-principles`
  - FR: `Ces principes sont explicitement cités à la page 22 du guide; l’application relève des procédures approuvées.`
  - EN: `These principles are explicitly cited on page 22 of the guide; application follows approved procedures.`
  - AR: `تُذكر هذه المبادئ صراحة في الصفحة 22 من الدليل؛ ويخضع التطبيق للإجراءات المعتمدة.`
- `sharps-recap-by-default`
  - FR: `Le guide indique de ne pas recapuchonner les aiguilles.`
  - EN: `The guide says not to recap needles.`
  - AR: `ينص الدليل على عدم إعادة تغطية الإبر.`
- `sharps-disposal-by-learner`
  - FR: `La leçon ne délègue pas la définition d’un circuit local à l’apprenant.`
  - EN: `The lesson does not ask learners to define a local disposal route.`
  - AR: `لا يطلب الدرس من المتعلم تحديد مسار محلي للتخلص من النفايات.`

## Source and review records

### M1 claim mapping

- Claim: `The National AES Guide supports recording factual exposure circumstances; Article 23 addresses confidentiality of personal data handled.`
- Locators: `Organic Law 2004-63, Article 23 (INS-hosted copy, PDF p. 5); National AES Guide 2025, pp. 13 and 24`
- Status: verified
- Limitation: Article 23 supports confidentiality, not identifier minimization or an AES filing route/deadline. The lesson defines no local process.
- Pending review: qualified educational/editorial reviewer and qualified Arabic/French bilingual reviewer.

### M5 system safety claim mapping

- Claim: `The National AES Guide states that prevention requires collaboration among occupational groups and that knowing AES circumstances is important to prevent recurrence.`
- Locator: `Guide National AES 2025, printed p. 21 §8; p. 22 §8.4`
- Status: verified
- Limitation: no cause in a particular event, measured effectiveness, universal organizational requirement or local institutional procedure is established.

### M5 standard precautions claim mapping

- Claim: `Standard precautions include hand hygiene and activity-appropriate protection, with application informed by activity and exposure context.`
- Locator: `National AES Guide 2025, p. 22, section 8.3`
- Status: verified
- Limitation: no current local implementation, universal equipment set or clinical approval is established.

### M5 sharps claim mapping

- Claim: `Sharps-prevention principles include avoiding recapping and manual needle disconnection, preferring no-touch techniques, and having a suitable nearby container that is not overfilled.`
- Locator: `National AES Guide 2025, p. 22, section 8.3`
- Status: verified
- Limitation: no specific device choice, handling/disposal workflow, local procedure validity or clinical approval is established.

## Secondary evidence boundary

Braiki 2019 and Tlili 2020/2022 are recorded only at bibliographic/secondary-record status. Their full texts were not inspected for this package. They do not establish AES procedure, local causation or effectiveness.

## Existing review notes

### M1 `lesson-aes-exposure-and-reporting`

**Target audience**

- FR: `Professionnels infirmiers et étudiants en soins infirmiers tunisiens`
- EN: `Tunisian nursing professionals and nursing students`
- AR: `المهنيون التونسيون في التمريض وطلاب التمريض`

**Reviewer question**

- FR: `Le contenu sépare-t-il les faits observables des interprétations non établies, et distingue-t-il le compte rendu d’une déclaration administrative ou d’une demande d’indemnisation?`
- EN: `Does the content separate observable facts from unsupported interpretations and distinguish an account from an administrative declaration or compensation claim?`
- AR: `هل يفصل المحتوى الوقائع الملحوظة عن التفسيرات غير المثبتة، ويميز الوصف عن التصريح الإداري أو مطالبة التعويض؟`

**Terminology uncertainty**

- FR: `Portée de l’article 23 sur la confidentialité; ne pas en déduire une règle de minimisation, un circuit ou un délai.`
- EN: `Scope of Article 23 confidentiality; do not infer a minimization rule, reporting route or deadline.`
- AR: `نطاق السرية في المادة 23؛ وعدم استنتاج قاعدة لتقليل البيانات أو مسار أو مهلة.`

**Missing approval evidence:** qualified educational/editorial reviewer; qualified Arabic/French bilingual reviewer.

**Pending domains:** bilingual_linguistic — FR/AR semantic equivalence and terminology review; editorial — objective, activity, feedback and privacy review.

### M5 system safety `lesson-prevention-system-safety`

**Target audience**

- FR/EN/AR: Tunisian nursing professionals and nursing students.

**Reviewer questions**

- FR: `Les deux repères cités (collaboration entre métiers et connaissance des circonstances) sont-ils présentés fidèlement aux pp. 21–22 du Guide, sans procédure ni causalité ajoutée?`
- EN: `Are the two cited points (collaboration across roles and knowledge of circumstances) presented faithfully to Guide pp. 21–22, without added procedure or causality?`
- AR: `هل عُرضت النقطتان المذكورتان (التعاون بين المهن ومعرفة الظروف) بما يطابق الصفحتين 21 و22 من الدليل، دون إضافة إجراء أو علاقة سببية؟`
- FR: `Le français d’origine et les traductions FR/EN/AR gardent-ils la même portée, notamment « collaboration », « circonstances » et « récidive », sans faire passer une illustration pour un événement documenté?`
- EN: `Do the French source and FR/EN/AR versions preserve the same scope, especially “collaboration,” “circumstances” and “recurrence,” without presenting an illustration as a documented event?`
- AR: `هل يحافظ النص الفرنسي الأصلي والنسخ بالفرنسية والإنجليزية والعربية على النطاق نفسه، ولا سيما «التعاون» و«الظروف» و«التكرار»، دون تقديم المثال كحدث موثق؟`

**Terminology uncertainties**

- FR/EN/AR equivalents for collaboration, AES circumstances and recurrence/prevent recurrence.

**Missing approval evidence:** qualified educational/editorial reviewer; qualified Arabic/French bilingual reviewer.

**Pending domains:** bilingual_linguistic — FR/AR semantic equivalence and terminology review; editorial — objective, activity, feedback and systems-safety scope review.

### M5 standard precautions `lesson-prevention-standard-precautions`

**Reviewer questions**

- FR: `Les exemples d’hygiène des mains et de protection adaptée sont-ils clairs sans devenir une consigne clinique universelle?`
- EN: `Are the examples of hand hygiene and activity-matched protection clear without becoming a universal clinical instruction?`
- AR: `هل أمثلة نظافة اليدين ووسائل الحماية الملائمة واضحة دون أن تتحول إلى تعليمات سريرية موحدة؟`
- FR: `Les termes « précautions standard » et « risque de projection » sont-ils exacts, compréhensibles et culturellement appropriés en français et en arabe?`
- EN: `Are “standard precautions” and “splash risk” accurate, understandable and culturally appropriate in French and Arabic?`
- AR: `هل مصطلحا «الاحتياطات القياسية» و«خطر التناثر» دقيقان ومفهومان وملائمان ثقافياً بالفرنسية والعربية؟`
- FR: `La question d’évaluation mesure-t-elle l’objectif sans suggérer un équipement fixe ni une procédure non sourcée?`
- EN: `Does the assessment measure the objective without implying fixed equipment or an unsupported procedure?`
- AR: `هل يقيس التقييم الهدف دون الإيحاء بمعدات ثابتة أو إجراء غير مسند؟`

**Terminology uncertainty**

- FR/AR equivalents for standard precautions, activity-matched protection and aerosolization.

**Missing approval evidence:** qualified Tunisian clinical review of each prevention claim and scope; qualified Arabic/French bilingual terminology and semantic review; independent educational/editorial review.

**Pending domains:** clinical, bilingual_linguistic, editorial.

### M5 sharps/workspace `lesson-prevention-sharps-workspace`

**Reviewer questions**

- FR: `Les principes sont-ils formulés comme des repères de prévention plutôt que comme une séquence de manipulation ou de mise au rebut?`
- EN: `Are the principles framed as prevention concepts rather than as a handling or disposal sequence?`
- AR: `هل صيغت المبادئ كمرتكزات للوقاية لا كتسلسل لمناولة الأدوات أو التخلص منها؟`
- FR: `Les termes « recapuchonnage », « désadapter », « sans contact » et « collecteur adéquat » sont-ils exacts et culturellement appropriés en français et en arabe?`
- EN: `Are the terms “recapping,” “manual disconnection,” “no-touch” and “suitable container” accurate and culturally appropriate in French and Arabic?`
- AR: `هل مصطلحات «إعادة تغطية الإبر» و«الفصل اليدوي» و«دون لمس» و«الحاوية المناسبة» دقيقة وملائمة ثقافياً بالفرنسية والعربية؟`
- FR: `L’activité d’évaluation vérifie-t-elle l’objectif sans laisser entendre que l’apprenant choisit un équipement ou un circuit local?`
- EN: `Does the assessment check the objective without implying that learners choose equipment or local disposal routes?`
- AR: `هل يتحقق نشاط التقييم من الهدف دون الإيحاء بأن المتعلم يختار المعدات أو مسارات التخلص المحلية؟`

**Terminology uncertainty**

- FR/AR equivalents for sharps, no-touch, recapping and sharps container.

**Missing approval evidence:** qualified Tunisian clinical review of each sharps-prevention claim and boundary; qualified Arabic/French bilingual terminology and semantic review; independent educational/editorial review.

**Pending domains:** clinical, bilingual_linguistic, editorial.


---

# COMPLETE REVIEW RUBRIC APPENDIX

# SANAD Academy M1/M5 Review Rubric

**Baseline:** The complete verbatim baseline appendix in this document
**Academy bundle:** `sanad-academy` 1.0.0
**Review artifact:** draft, not publication authorization

## Reviewer outcomes

For each finding, select exactly one outcome:

1. **Accept**
2. **Accept with wording correction**
3. **Requires evidence clarification**
4. **Reject pending substantial revision**

Record an exact locator, language, reasoning, suggested FR/EN/AR correction, source limitation and re-review domain.

## Reviewer record

- Reviewer name or attributable institutional pseudonym:
- Reviewer role and relevant qualifications:
- Reviewer domain:
- Institution, if applicable:
- Conflict-of-interest declaration:
- Review date:
- Exact baseline SHA-256:
- Exact rubric SHA-256:
- Clinical authorization, if applicable:
- Outcome and re-review request:

Do not invent a reviewer identity, signature or acceptance.

## Finding format

```text
Baseline SHA-256:
Item/lesson ID:
Section/activity/option ID:
Locale:
Outcome:
Reasoning:
Suggested FR correction:
Suggested EN correction:
Suggested AR correction:
Evidence/source:
Re-review domain:
Re-review required after correction: yes/no
```

## Review domains

### Subject-matter/source

Use for: source accuracy, source boundaries, examples, legal/privacy statements and claim scope.

Required qualifications:

- Demonstrated competence in Tunisian AES evidence, occupational health or healthcare/public-health source review.
- Clinical authorization is required for clinical-sensitive claims in the standard-precautions and sharps lessons.

Authority boundaries:

- Cannot approve clinical implementation or local procedures.
- Cannot upgrade secondary evidence or source status.
- Cannot turn a source-verified claim into clinical approval.

### Bilingual/editorial

Use for: FR/EN/AR equivalence, natural Arabic, terminology, RTL/bidi, answer and feedback equivalence.

Required qualifications:

- Independent reviewer with demonstrable French and Modern Standard Arabic competence.
- Medical terminology experience and Arabic RTL/bidi familiarity.

Authority boundaries:

- Language acceptance is not clinical approval.
- Language acceptance is not source verification.
- A suggested translation remains unapproved until a new baseline is authorized and accepted.

### Educational

Use for: objective alignment, cognitive demand, distractors, feedback, micro-lesson duration and A29 progress semantics.

Required qualifications:

- Nursing educator or experienced curriculum/assessment reviewer familiar with Tunisian nursing learners.

Authority boundaries:

- Educational acceptance is not clinical or bilingual approval.
- Completion and a correct response do not establish mastery or competence.

## Review-item matrix

| Item | Included | Required reviewers/domains | Outside authority | Source decisions | Bilingual/education |
|---|---|---|---|---|---|
| M1 factual reporting | Objective, four sections, 2 MCQs, all options, all option feedback, retry text | Source/privacy/editorial; bilingual; educational | Clinical practice, legal advice, filing policy | Article 23 confidentiality; Guide pp. 13/24 factual circumstances | FR/EN/AR fact/unknown/claim meaning; objective and distractor alignment |
| M5 parent | Module title, description, objective/lesson IDs | Source/editorial; bilingual | Clinical or institutional policy approval | Guide p. 21 §8 and p. 22 §8.4 boundary | Cross-role/circumstances wording |
| M5 system safety | Objective, 3 sections, warning, source card, 2 MCQs, all options/feedback/retry text | Source/editorial; bilingual; educational | Clinical approval or local procedure | Guide p. 21 §8 and p. 22 §8.4 | Two-point terminology, fictional vignette, A29 boundaries |
| M5 standard precautions | Objective, 4 teaching sections, MCQ, feedback, 3 options | Qualified clinical/source; bilingual; educational | Device/equipment selection, local protocols | Guide p. 22 §8.3 general examples only | FR/AR medical terminology and activity-matched meaning |
| M5 sharps/workspace | Objective, 4 teaching sections, MCQ, feedback, 3 options | Qualified clinical/source; bilingual; educational | Equipment choice, handling/disposal sequence | Guide p. 22 §8.3 principles only | Recapping, no-touch and container terminology |

## Claim-level checkpoints

### M1

- Is the worked example explicitly fictional and not a source-backed event?
- Is the account limited to observable facts and visible uncertainty?
- Does Article 23 remain limited to confidentiality?
- Is identifier minimization not inferred?
- Is an AES filing route or deadline not inferred?
- Are every distractor and feedback string equivalent in FR/EN/AR?

### M5 parent

- Does the parent description name only cross-role collaboration and circumstance knowledge?
- Does it preserve no-local-procedure boundaries?
- Does it avoid non-punitive, leadership, causal and effectiveness claims?

### M5 system safety

- Are pp. 21 and 22 §8.4 quoted accurately by meaning?
- Does the fictional vignette remain fictional and causally unresolved?
- Does the lesson avoid assigning blame or local procedure?
- Are all feedback and retry statements equivalent?

### M5 standard precautions

- Does p. 22 §8.3 support only general examples?
- Are fixed kits or universal equipment prohibited?
- Are approved local procedures and professional judgement preserved?
- Is vaccination/post-exposure follow-up outside scope?

### M5 sharps/workspace

- Are recapping avoidance, no-touch principles and nearby suitable container stated as principles?
- Is no handling/disposal sequence added?
- Is local waste routing left to approved procedures?
- Is a learner not asked to choose a local route?

## Evidence limitations

- National AES Guide p. 21 §8: direct primary support for cross-role collaboration.
- National AES Guide p. 22 §8.4: direct primary support for circumstances/recurrence, not local procedure or causation.
- National AES Guide p. 22 §8.3: bounded support for general precautions and listed sharps principles.
- Organic Law 2004-63 Article 23: confidentiality of handled personal data, only in the INS-hosted copy available for the package.
- Braiki 2019 and Tlili 2020/2022: secondary/bibliographic records only; full texts unavailable.
- The source references do not establish clinical approval, local policy or measured effectiveness.


---

# IMMUTABLE MANIFEST APPENDIX

# SANAD Academy M1/M5 Immutable Reviewer Manifest

**Freeze date:** 2026-12-05
**Encoding:** UTF-8
**Line-ending policy:** LF or CRLF may be normalized; content text and hash are taken from the exact delivered bytes
**Artifact status:** Draft review artifact; not publication authorization

## Identity

- Bundle name: `sanad-academy`
- Bundle version: `1.0.0`
- Module: `module-prevent-aes`
- M1 lesson: `lesson-aes-exposure-and-reporting`
- M5 system-safety lesson: `lesson-prevention-system-safety`
- M5 standard-precautions lesson: `lesson-prevention-standard-precautions`
- M5 sharps/workspace lesson: `lesson-prevention-sharps-workspace`
- Existing lesson/module content version: `1.0.0`
- Reviewer baseline: embedded as the complete verbatim baseline appendix in this document
- Reviewer rubric: embedded as the complete review rubric appendix in this document

## Current states

| Exact ID | Status | Review sensitivity |
|---|---|---|
| `lesson-aes-exposure-and-reporting` | draft | non_clinical |
| `module-prevent-aes` | draft | parent module |
| `lesson-prevention-system-safety` | draft | non_clinical |
| `lesson-prevention-standard-precautions` | draft | clinical_sensitive |
| `lesson-prevention-sharps-workspace` | draft | clinical_sensitive |

## Fingerprints

Calculate after all baseline/rubric/report edits are complete:

| Artifact | SHA-256 |
|---|---|
| Exact baseline document | `283890CF3846D478E356682BC8F06BE4AF3CE0C78FD1C1900BDB0602BD30EAF0` |
| Exact rubric document | `748BEAA3AAE60B16EBD473CE6636421540520FC76F5A72AA47A90F7CB0E7C101` |

The manifest does not hash itself. A separate manifest/packet hash is recorded by the owner or in the A33 freeze report for distribution.

## Revision rule

Any correction to baseline text, rubric wording, locale text or source limitation creates a new baseline and rubric where applicable.

The previous SHA-256 must not be reused. The immutable reviewer packet identity for a review round is the exact baseline and manifest hashes paired with the source bundle name and version.
