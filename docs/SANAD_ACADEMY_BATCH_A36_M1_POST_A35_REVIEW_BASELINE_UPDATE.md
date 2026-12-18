# SANAD Academy — Batch A36 M1 Post-A35 Reviewer Baseline Update

## 1. Research-first consultation

Consulted before implementation or reviewer-artifact inspection:

- Academy reports A1–A35, especially A29–A35.
- Programme II Batches 1–5 and Programme III Batches 1–6.
- Master synthesis, requirements/decision, evidence/source and clinical-validation registers.
- Approved scope, roadmap and unresolved-decision records.
- A33 frozen reviewer baseline and A35 learner-experience report.
- The live M1 implementation and current Academy content tests.

Programme I remains unavailable and was not reconstructed.

## 2. A33-to-A36 change record

A35 changed only M1 lesson structure and presentation:

- Added `lesson-aes-reporting-introduction`.
- Added the objective heading `Objectif` / `Objective` / `الهدف`.
- Added `lesson-aes-reporting-summary`.
- Preserved the objective, activity IDs, options, option feedback, source mappings and draft state.

No M5 reviewer material was modified.

## 3. Updated artifacts

- Post-A35 M1 baseline — included below in the complete baseline appendix.
  - Exact post-A35 M1 lesson text in FR/EN/AR.
  - Complete teaching sections, objective, activities, options and option feedback.
  - Source locators and review limitations.
- Post-A35 M1 rubric — included below in the complete rubric appendix.
  - Source, educational and bilingual review outcomes for the post-A35 baseline.
- Post-A35 M1 manifest — included below in the complete manifest appendix.
  - Bundle, lesson, objective, activity, state and artifact identity.

## 4. Exact repository verification

The baseline was compared directly with `src/features/academy/modules.ts`.

Verified:

- `lesson-aes-reporting-introduction` exists with exact FR/EN/AR title and body.
- `lesson-aes-reporting-objective` has exact FR/EN/AR heading and linked objective.
- `lesson-aes-reporting-explanation`, worked example, privacy and source sections remain unchanged.
- `lesson-aes-reporting-summary` exists with exact FR/EN/AR title and body.
- `activity-aes-factual-reporting` prompt, instructions, feedback, feedbackSpec, four options and all option feedback match repository text.
- `activity-aes-reporting-filing-boundary` prompt, instructions, feedback, feedbackSpec, four options and all option feedback match repository text.
- Objective `objective-aes-factual-reporting` retains its exact status, cognitive level and assessment IDs.
- M1 remains draft and non-clinical.
- No publication evidence or M5 content change exists.

## 5. Fingerprints

Previous A33 baseline hash:

- `283890CF3846D478E356682BC8F06BE4AF3CE0C78FD1C1900BDB0602BD30EAF0`

New post-A35 baseline hash:

- `FD504F067D114BE8EE868CF437184FC4A29636CD22535C87CB1DF7EA97514DA9`

Post-A35 rubric hash:

- `4920A08F38CF3441BA15366E8F9E66CEC723C35CCD8AE15758AAEDCBFC82F300`

Post-A35 manifest hash:

- `42F0338A72C8ABA7DD901568A8891CDC93B440DC4B37453F131AAE66FA0390DC`

Hashes were independently calculated from the exact final UTF-8 artifact bytes using SHA-256.

## 6. Verification

Documentation verification:

- `git diff --check` is the relevant final repository whitespace check.
- The baseline was checked against exact live lesson and activity source.
- No M5 baseline or lesson content was modified.

Existing Academy validation remains the final implementation gate:

- Focused Academy suite previously passed 7 suites and 138 tests after A35.
- Typecheck passed after A35.
- Targeted ESLint passed after A35.

A36 itself makes no learner-facing content or test changes.

## 7. Review boundaries and outstanding questions

Independent source review should confirm:

- Article 23 remains limited to confidentiality.
- No identifier-minimization rule, AES filing route, deadline or administrative duty is inferred.
- The introduction and summary remain within the factual-recording objective.
- The fictional example remains distinguishable from a documented event.

Independent educational review should confirm that:

- The introduction explains purpose.
- The objective heading improves clarity.
- The summary closes the lesson coherently.
- The distractors and feedback remain meaningful.

Independent bilingual review should confirm:

- FR/EN/AR meaning is equivalent.
- The new title and summary are natural.
- Arabic professional wording and RTL/bidi behavior are acceptable.

These reviews do not imply clinical approval or publication.

## 8. Limitations and next action

- No qualified external human reviewer, real learner or device validation occurred.
- No outreach or reviewer acceptance is recorded.
- M1 remains draft and production unpublished.
- The new baseline invalidates the old A33 hash for exact review.

Recommended next action:

Use the post-A35 baseline and rubric for independent M1 educational, bilingual and source review. Freeze any accepted wording only after separate authorized correction and re-hash.


---

# POST-A35 COMPLETE M1 BASELINE APPENDIX

# SANAD Academy M1 — Post-A35 Exact Reviewer Baseline

**Artifact purpose:** Independent human review of the exact post-A35 M1 factual reporting lesson.
**Academy bundle:** `sanad-academy`
**Bundle version:** `1.0.0`
**Lesson/module content version:** `1.0.0`
**Lesson ID:** `lesson-aes-exposure-and-reporting`
**Module ID:** `module-understand-aes`
**Objective ID:** `objective-aes-factual-reporting`
**Activity IDs:** `activity-aes-factual-reporting`, `activity-aes-reporting-filing-boundary`
**Lifecycle state:** draft
**Clinical sensitivity:** non_clinical
**Estimated duration:** 4 minutes
**Publication evidence:** none
**Freeze date:** 2026-12-05
**Encoding:** UTF-8

This artifact does not authorize publication, clinical approval or linguistic approval.

## A33-to-A36 change record

- Previous A33 baseline identity: historical hash `283890CF3846D478E356682BC8F06BE4AF3CE0C78FD1C1900BDB0602BD30EAF0`.
- A35 added `lesson-aes-reporting-introduction`.
- A35 added a visible `Objective` / `Objectif` / `الهدف` title to `lesson-aes-reporting-objective`.
- A35 added `lesson-aes-reporting-summary`.
- A35 did not change objective wording, activities, options, feedback, source mappings or draft state.

## Module and lesson identity

**Module title**

- FR: `Comprendre les AES`
- EN: `Understanding blood exposure incidents`
- AR: `فهم حوادث التعرض للدم`

**Lesson title**

- FR: `Décrire factuellement une AES`
- EN: `Describe a blood exposure factually`
- AR: `وصف التعرض للدم بعبارات واقعية`

## Objective

**ID:** `objective-aes-factual-reporting`

- FR: `Choisir un compte rendu bref qui sépare les faits observables des interprétations non vérifiées et des démarches administratives.`
- EN: `Select a concise account that separates observable facts from unverified interpretations and administrative claims.`
- AR: `اختيار وصف موجز يفصل الوقائع الملحوظة عن التفسيرات غير المتحققة والإجراءات الإدارية.`

**Cognitive level:** apply
**Prerequisite objective:** `objective-aes-definition`
**Status:** draft
**Content category:** educational

## Section `lesson-aes-reporting-introduction`

**Type:** explanatory_text
**Status:** draft
**Review version:** 1.0.0
**Source IDs:** `source-guide-national-aes-2025`

**Title**

- FR: `Pourquoi décrire précisément?`
- EN: `Why describe accurately?`
- AR: `لماذا نوصِف بدقة؟`

**Body**

- FR: `Une description utile distingue les faits observés des suppositions et garde visibles les éléments inconnus. Cette compétence aide à transmettre les circonstances sans ajouter de cause, de jugement ou de démarche que le récit ne confirme pas.`
- EN: `A useful description distinguishes observed facts from assumptions and keeps unknown elements visible. This skill helps communicate circumstances without adding a cause, judgement or process that the account does not confirm.`
- AR: `يساعد الوصف المفيد على تمييز الوقائع الملحوظة عن الافتراضات وإبقاء العناصر المجهولة واضحة. وتنقل هذه المهارة الظروف دون إضافة سبب أو حكم أو إجراء لا يثبته الوصف.`

## Section `lesson-aes-reporting-objective`

**Type:** learning_objective
**Status:** draft
**Review version:** 1.0.0
**Source IDs:** `source-tunisia-privacy-law-2004-63`, `source-guide-national-aes-2025`

**Heading**

- FR: `Objectif`
- EN: `Objective`
- AR: `الهدف`

The section renders the exact objective statement listed above.

## Section `lesson-aes-reporting-explanation`

**Type:** explanatory_text
**Status:** draft
**Review version:** 1.0.0
**Source ID:** `source-guide-national-aes-2025`

**Title**

- FR: `Faits observés et limites`
- EN: `Observed facts and limits`
- AR: `الوقائع الملحوظة وحدود الوصف`

**Body**

- FR: `Le Guide national prévoit le recueil de circonstances factuelles d’une AES (pp. 13 et 24). Pour décrire un événement, séparez ce qui a été observé de ce qui reste inconnu; ne déduisez ni cause ni conséquence que le récit n’établit pas.`
- EN: `The national Guide supports recording factual AES circumstances (pp. 13 and 24). When describing an event, separate what was observed from what remains unknown; do not infer a cause or consequence that the account does not establish.`
- AR: `يدعم الدليل الوطني تسجيل الوقائع والظروف المتعلقة بحادثة التعرض للدم (ص 13 و24). عند وصف الحدث، افصل بين ما لوحظ وما لا يزال مجهولاً، ولا تستنتج سبباً أو نتيجة لا يثبتها الوصف.`

## Section `lesson-aes-reporting-worked-example`

**Type:** fictional_scenario
**Status:** draft
**Review version:** 1.0.0
**Source ID:** `source-guide-national-aes-2025`

**Title**

- FR: `Exemple fictif`
- EN: `Fictional example`
- AR: `مثال افتراضي`

**Body**

- FR: `« À 9 h 20, pendant la préparation du matériel, un objet tranchant a touché le gant. Le récit ne précise pas si la peau a été touchée. » Cette phrase rapporte les faits donnés et garde l’incertitude visible.`
- EN: `“At 9:20, while equipment was being prepared, a sharp object touched the glove. The account does not say whether the skin was touched.” This sentence reports the given facts and keeps the uncertainty visible.`
- AR: `«عند الساعة 9:20، أثناء إعداد المعدات، لامس جسم حاد القفاز. ولا يوضح الوصف ما إذا كان الجلد قد لُمس.» تنقل هذه العبارة الوقائع المذكورة وتُبقي ما هو غير مؤكد واضحاً.`

## Section `lesson-aes-reporting-privacy`

**Type:** key_concept
**Status:** draft
**Review version:** 1.0.0
**Source ID:** `source-tunisia-privacy-law-2004-63`

- FR: `L’article 23 porte sur la confidentialité des données personnelles traitées. Il n’établit pas à lui seul une règle de minimisation des données. Dans cet exemple pédagogique fictif, aucun nom ni identifiant personnel n’est nécessaire.`
- EN: `Article 23 concerns the confidentiality of personal data being processed. It does not by itself establish a data-minimization rule. This fictional teaching example needs no name or personal identifier.`
- AR: `تتناول المادة 23 سرية البيانات الشخصية التي تتم معالجتها، ولا تقرر وحدها قاعدة لتقليل البيانات. ولا يحتاج هذا المثال التعليمي الافتراضي إلى اسم أو معرّف شخصي.`

## Section `lesson-aes-reporting-source`

**Type:** reference_card
**Status:** draft
**Review version:** 1.0.0
**Source IDs:** `source-tunisia-privacy-law-2004-63`, `source-guide-national-aes-2025`

- FR: `Décrire les circonstances dans cette leçon ne revient pas à déposer une déclaration administrative, une demande liée à l’emploi, une demande d’assurance ou une demande d’indemnisation. Aucun circuit ni délai n’est défini. L’article 23 concerne la confidentialité; il ne crée pas une procédure AES.`
- EN: `Describing circumstances in this lesson is not filing an administrative, employment, insurance or compensation claim. No route or deadline is defined. Article 23 concerns confidentiality; it does not create an AES procedure.`
- AR: `إن وصف الظروف في هذا الدرس لا يعني تقديم تصريح إداري أو مطالبة متعلقة بالعمل أو التأمين أو التعويض. ولا يحدد الدرس مساراً أو مهلة. تتعلق المادة 23 بالسرية ولا تنشئ إجراءً لحوادث التعرض للدم.`

## Section `lesson-aes-reporting-summary`

**Type:** summary
**Status:** draft
**Review version:** 1.0.0
**Source IDs:** `source-guide-national-aes-2025`, `source-tunisia-privacy-law-2004-63`

**Title**

- FR: `À retenir`
- EN: `Key takeaways`
- AR: `الخلاصة`

**Body**

- FR: `Gardez les faits observés, indiquez clairement ce qui reste inconnu et ne déduisez ni cause ni démarche administrative. Ce résumé distingue une description factuelle des conclusions et procédures non établies.`
- EN: `Keep observed facts, state clearly what remains unknown, and do not infer a cause or administrative process. This summary distinguishes a factual account from conclusions and procedures that are not established.`
- AR: `احتفظ بالوقائع الملحوظة، وبيّن بوضوح ما لا يزال مجهولاً، ولا تستنتج سبباً ولا إجراءً إدارياً. تميز هذه الخلاصة الوصف الواقعي عن الاستنتاجات والإجراءات غير المثبتة.`

## Activity `activity-aes-factual-reporting`

**Type:** mcq
**Status:** draft
**Retry:** allowed
**Objective ID:** `objective-aes-factual-reporting`
**Source ID:** `source-guide-national-aes-2025`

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

**Feedback rationale**

- FR: `L’exemple donne l’heure, l’activité et le contact avec le gant; il ne précise pas si la peau a été touchée et n’établit aucune cause.`
- EN: `The example gives the time, activity and glove contact; it does not say whether skin was touched or establish a cause.`
- AR: `يذكر المثال الوقت والنشاط وملامسة القفاز؛ ولا يوضح ما إذا كان الجلد قد لُمس ولا يثبت سبباً.`

**Retry guidance**

- FR: `Séparez ce que le récit indique de toute interprétation ou conclusion ajoutée.`
- EN: `Separate what the account states from any added interpretation or conclusion.`
- AR: `افصل ما يذكره الوصف عن أي تفسير أو استنتاج مضاف.`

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

**Option-specific feedback**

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

## Activity `activity-aes-reporting-filing-boundary`

**Type:** mcq
**Status:** draft
**Retry:** allowed
**Objective ID:** `objective-aes-factual-reporting`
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

**Feedback rationale**

- FR: `Le Guide étaye le recueil de circonstances factuelles; ni ce cours ni l’article 23 ne définissent un circuit de déclaration ou d’indemnisation.`
- EN: `The Guide supports recording factual circumstances; neither this lesson nor Article 23 defines a reporting or compensation route.`
- AR: `يدعم الدليل تسجيل الظروف الواقعية؛ ولا يحدد هذا الدرس ولا المادة 23 مساراً للتصريح أو التعويض.`

**Retry guidance**

- FR: `Demandez-vous si l’énoncé décrit un fait ou prétend effectuer une démarche administrative.`
- EN: `Ask whether the statement describes a fact or claims to perform an administrative process.`
- AR: `اسأل نفسك هل تصف العبارة واقعة أم تدعي تنفيذ إجراء إداري.`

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

**Option-specific feedback**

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

## Source and claim mapping

- Claim: `The National AES Guide supports recording factual exposure circumstances; Article 23 addresses confidentiality of personal data handled.`
- Locators: `Organic Law 2004-63, Article 23 (INS-hosted copy, PDF p. 5); National AES Guide 2025, pp. 13 and 24`
- Source status: verified
- Limitation: Article 23 supports confidentiality, not identifier minimization or an AES filing route/deadline. The lesson distinguishes factual description from administrative, employment, insurance and compensation claims and defines no local process. Editorial and bilingual review remain pending.

## Existing review package

- Target audience: Tunisian nursing professionals and nursing students.
- Clinical sensitivity: non_clinical.
- Pending bilingual_linguistic evidence: FR/AR semantic equivalence and terminology review.
- Pending editorial evidence: objective, activity, feedback and privacy review.
- Missing approval evidence: qualified educational/editorial reviewer and qualified Arabic/French bilingual reviewer.

**Outstanding review questions**

- Does the content separate observable facts from unsupported interpretations and distinguish an account from an administrative declaration or compensation claim?
- Does the post-A35 introduction improve purpose framing without adding a claim or procedure?
- Does the objective heading improve navigation without changing educational meaning?
- Does the summary correctly close the lesson in FR/EN/AR?
- Is the Article 23 section limited to confidentiality?
- Are all distractors and option-specific feedback exact and equivalent across locales?

This package is not a clinical or institutional approval and contains no patient data.


---

# POST-A35 M1 REVIEW RUBRIC APPENDIX

# SANAD Academy M1 Post-A35 Review Rubric

**Baseline:** the complete post-A35 M1 baseline appendix in this document
**Lesson:** `lesson-aes-exposure-and-reporting`
**Bundle:** `sanad-academy` 1.0.0
**Artifact status:** draft review only

## Outcomes

For each finding choose one:

1. Accept
2. Accept with wording correction
3. Requires evidence clarification
4. Reject pending substantial revision

## Finding format

Record:

- Reviewer role and qualifications
- Conflict declaration
- Review domain
- Exact section/activity/option ID
- Locale
- Exact quoted text
- Outcome
- Reasoning
- Suggested FR/EN/AR correction
- Evidence source or limitation
- Required re-review domain

## Source and claim review

Check:

- Article 23 is limited to confidentiality.
- No identifier-minimization rule is inferred.
- No AES route, deadline or filing obligation is inferred.
- The fictional example remains fictional and causally unresolved.
- The Guide pp. 13/24 support factual circumstance recording only.
- Administrative, employment, insurance and compensation claims are clearly distinguished from description.

## Educational review

Check:

- The introduction explains why factual description matters.
- The objective heading is clear and does not alter the objective.
- The teaching sequence is coherent.
- The example is understandable and appropriate.
- The two activities measure the stated objective.
- Distractors expose meaningful misunderstandings.
- Feedback explains the exact reason for correctness or error.
- The closing summary accurately synthesizes the lesson.
- Completion and correct-response language do not imply mastery or competence.

## Bilingual/editorial review

Check:

- FR/EN/AR communicate equivalent meaning.
- The new `Pourquoi décrire précisément?` / `Why describe accurately?` / `لماذا نوصِف بدقة؟` texts are natural and equivalent.
- The objective heading and summary are natural in their locales.
- Arabic is professionally appropriate and RTL/bidi presentation is not misleading.
- Option text and option-specific feedback remain equivalent in all locales.

Automated localization checks do not establish human linguistic approval.


---

# POST-A35 M1 REVIEW MANIFEST APPENDIX

# SANAD Academy M1 Post-A35 Review Manifest

**Freeze date:** 2026-12-05
**Encoding:** UTF-8
**Artifact state:** Draft reviewer baseline; not publication authorization

## Identity

- Academy bundle: `sanad-academy`
- Bundle version: `1.0.0`
- Module: `module-understand-aes`
- Lesson: `lesson-aes-exposure-and-reporting`
- Objective: `objective-aes-factual-reporting`
- Activities: `activity-aes-factual-reporting`, `activity-aes-reporting-filing-boundary`
- Lesson lifecycle: draft
- Clinical sensitivity: non_clinical
- Content version: 1.0.0

## A33-to-A36 change identity

- Previous A33 M1 baseline hash: `283890CF3846D478E356682BC8F06BE4AF3CE0C78FD1C1900BDB0602BD30EAF0`
- A35 added: introduction, objective heading and closing summary.
- A35 changed no objective, activity, feedback, source mapping or lifecycle state.

## Exact artifact hashes

| Artifact | SHA-256 |
|---|---|
| Post-A35 M1 baseline | `FD504F067D114BE8EE868CF437184FC4A29636CD22535C87CB1DF7EA97514DA9` |
| Post-A35 M1 rubric | `4920A08F38CF3441BA15366E8F9E66CEC723C35CCD8AE15758AAEDCBFC82F300` |

The manifest does not hash itself. Recalculate every value after any future artifact edit.
