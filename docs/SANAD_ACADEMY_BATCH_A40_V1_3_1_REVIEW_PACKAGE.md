# SANAD Academy — Batch A40: v1.3.1 Independent Review Package

This single-file package contains the exact candidate baseline, independent review rubric and blank response template, A40 provenance report, and reproducibility manifest. Candidate content remains draft; no independent review, approval or publication is represented here. The exact baseline and rubric text are delimited below so their SHA-256 values can be reproduced without hashing the manifest itself.

## 1. Exact candidate baseline

<!-- A40-BASELINE-BEGIN -->
# SANAD Academy — Exact Review Baseline

## Candidate identity and boundary

- Pack: `sanad-academy`, version `1.0.0`
- Lesson: `lesson-active-retrieval-v1-3`
- Lesson/review version: `1.3.1`
- Curriculum scope: supplementary, educational, non-clinical
- Lesson, sections, objective and activities: `draft`
- Publication evidence: none for the candidate
- Production lesson: `lesson-active-retrieval`, review version `1.0.0`, remains the only published supplementary lesson. The published-only loader excludes this candidate.
- Estimated duration: 6 minutes
- Module association: `module-understand-aes`; that core module remains draft and is not the route by which this candidate is published.
- Other successors: distinct draft lessons `lesson-active-retrieval-v1-1` and `lesson-active-retrieval-v1-2` remain in the bundled source; they are not this review candidate.
- Separate development fixture: `sanad-academy-preview` (`preview-1`) is defined in `src/features/academy/preview.ts` for renderer/testing purposes. Its synthetic preview evidence is not reviewer evidence and is not merged into the production content pack.

This file is the exact candidate baseline for independent review. It reproduces authored learner-facing text in display order. An edit to candidate wording, activity, relationship, ordering or source context invalidates this baseline and requires a new version/hash and reviewer reassessment of affected material. No reviewer has reviewed or approved this baseline.

## Objective and learning purpose

**Objective ID:** `objective-active-retrieval-v1-3`  
**Lesson ID:** `lesson-active-retrieval-v1-3`  
**Cognitive level:** `apply`  
**Assessment activity IDs:** `activity-active-retrieval-discrimination-v1-3` only  
**Associated practice activities:** scenario `activity-active-retrieval-application-v1-3`; constructed recall `activity-active-retrieval-constructed-recall-v1-3`. These are linked to the objective as activities but are not mapped as objective assessment evidence.

| FR | EN | AR |
|---|---|---|
| Distinguer le rappel de la relecture, choisir une séquence de rappel-vérification dans un contexte fictif et en reconstruire les étapes avec ses propres mots. | Distinguish retrieval from rereading, choose a recall-and-check sequence in a fictional context, and reconstruct its steps in your own words. | ميّز الاستدعاء عن إعادة القراءة، واختر تسلسل التذكر والتحقق في سياق افتراضي، وأعد بناء خطواته بكلماتك الخاصة. |

## Lesson title

| FR | EN | AR |
|---|---|---|
| Rappeler, vérifier, reformuler — brouillon | Retrieve, check, restate — draft | تذكّر، تحقّق، أعد الصياغة — مسودة |

## Lesson sequence and exact content

### 1. Initial private reflection

**Section ID:** `lesson-active-retrieval-v1-3-initial-recall`  
**Type:** `reflection_prompt`  
**Display title:** none

| FR | EN | AR |
|---|---|---|
| Avant de lire la suite, essayez de rappeler une idée étudiée récemment sans ouvrir votre ressource. Gardez cette tentative pour vous ; rien n’est enregistré. | Before reading on, try to recall a recently studied idea without opening your source. Keep this attempt to yourself; nothing is recorded. | قبل المتابعة، حاول تذكر فكرة درستها مؤخراً دون فتح المصدر. احتفظ بالمحاولة لنفسك؛ لا يتم تسجيل أي شيء. |

### 2. Objective

**Section ID:** `lesson-active-retrieval-v1-3-objective`  
**Type:** `learning_objective`  
**Linked objective:** `objective-active-retrieval-v1-3`

The renderer presents the objective text above.

### 3. Principle

**Section ID:** `lesson-active-retrieval-v1-3-principle`  
**Type:** `explanatory_text`

| Field | FR | EN | AR |
|---|---|---|---|
| Title | Une tentative avant la vérification | An attempt before checking | محاولة قبل التحقق |
| Body | La récupération active consiste à essayer de retrouver une idée en mémoire avant de consulter à nouveau la ressource. La comparaison avec la source permet ensuite de vérifier et de corriger la formulation. Cette leçon présente une stratégie d’étude ; elle ne garantit aucun résultat. | Active retrieval means trying to bring an idea to mind before consulting the source again. Comparing with the source afterward allows you to check and correct your wording. This lesson presents a study strategy; it does not guarantee an outcome. | يعني الاستدعاء النشط محاولة استحضار فكرة من الذاكرة قبل الرجوع إلى المصدر. وتتيح المقارنة بالمصدر بعد ذلك التحقق من الصياغة وتصحيحها. يعرض هذا الدرس استراتيجية للدراسة؛ ولا يضمن أي نتيجة. |

### 4. Worked, non-clinical example

**Section ID:** `lesson-active-retrieval-v1-3-worked-example`  
**Type:** `explanatory_text`

| Field | FR | EN | AR |
|---|---|---|---|
| Title | Exemple guidé et non clinique | Worked, non-clinical example | مثال توضيحي غير سريري |
| Body | Un programme fictif annonce qu’une exposition de photos ouvre à 10 h et que l’entrée se trouve rue des Jardins. Relire et recopier ces détails pendant que le programme reste ouvert ne demande pas de les retrouver sans aide. Pour essayer le rappel, on peut masquer le programme, tenter de retrouver l’heure et le lieu, puis le rouvrir pour comparer et corriger. | A fictional photo-exhibition program says it opens at 10 and the entrance is on Garden Street. Rereading and copying these details while the program stays open does not require recalling them without help. To try retrieval, hide the program, attempt to recall the time and place, then reopen it to compare and correct. | يذكر برنامج افتراضي لمعرض صور أنه يفتح الساعة 10 وأن المدخل في شارع الحدائق. لا تتطلب إعادة قراءة التفاصيل ونسخها أثناء بقاء البرنامج مفتوحاً تذكرها دون مساعدة. لتجربة الاستدعاء، أخفِ البرنامج وحاول تذكر الوقت والمكان ثم أعد فتحه للمقارنة والتصحيح. |

### 5. Constructed recall — first activity

**Activity ID:** `activity-active-retrieval-constructed-recall-v1-3`  
**Type:** `constructed_recall`  
**Objective association:** `objective-active-retrieval-v1-3`  
**Assessment mapping:** not mapped as objective assessment evidence  
**Learner response:** private/component-local, not graded or recorded; model reveal is optional.

| Field | FR | EN | AR |
|---|---|---|---|
| Prompt | Sans revenir à l’explication, décrivez brièvement la séquence qui aide à essayer de retrouver une idée puis à vérifier votre formulation. | Without returning to the explanation, briefly describe the sequence for trying to recall an idea and then checking your wording. | دون الرجوع إلى الشرح، صِف بإيجاز التسلسل الذي يساعد على محاولة استحضار فكرة ثم التحقق من صياغتك. |
| Instructions | Écrivez avec vos propres mots, puis affichez la réponse modèle quand vous le souhaitez. | Write in your own words, then reveal the model answer whenever you are ready. | اكتب بكلماتك الخاصة، ثم اعرض الإجابة النموذجية عندما تكون مستعداً. |
| General feedback | Comparez librement votre formulation aux éléments proposés ; elle n’est ni notée ni interprétée. | Compare your wording with the elements shown; it is neither graded nor interpreted. | قارن صياغتك بالعناصر المعروضة باختيارك؛ لا تُمنح درجة ولا تُفسر. |
| Model answer | Masquer ou fermer la ressource ; essayer de rappeler ou d’expliquer l’idée sans la regarder ; rouvrir la source, comparer sa formulation et corriger les écarts utiles. | Hide or close the source; try to recall or explain the idea without looking; reopen the source, compare your wording and correct useful gaps. | أخفِ المصدر أو أغلقه؛ وحاول تذكر الفكرة أو شرحها دون النظر؛ ثم أعد فتح المصدر وقارن صياغتك وصحح الفجوات المفيدة. |
| Comparison guidance | La formulation peut varier. Les éléments essentiels sont l’essai sans consulter la ressource, puis la vérification avec celle-ci. | Wording can vary. The essential elements are an attempt without consulting the source, followed by checking against it. | يمكن أن تختلف الصياغة. والعناصر الأساسية هي المحاولة دون الرجوع إلى المصدر، ثم التحقق باستخدامه. |
| Optional private reflection | En silence, remarquez ce que vous aviez inclus ou oublié. Cette réflexion reste volontaire et n’est pas enregistrée. | Privately notice what you included or missed. This reflection is voluntary and is not recorded. | لاحظ لنفسك ما أدرجته أو أغفلته. هذا التأمل اختياري ولا يتم تسجيله. |

### 6. Discrimination MCQ — only mapped objective assessment

**Activity ID:** `activity-active-retrieval-discrimination-v1-3`  
**Type:** `mcq`  
**Objective association and assessment mapping:** `objective-active-retrieval-v1-3`  
**Retry:** allowed

| Field | FR | EN | AR |
|---|---|---|---|
| Prompt | Quelle séquence distingue le mieux une tentative de récupération d’une relecture ? | Which sequence best distinguishes a retrieval attempt from rereading? | أي تسلسل يميّز أفضل بين محاولة الاستدعاء وإعادة القراءة؟ |
| Instructions | Choisissez une réponse. | Choose one answer. | اختر إجابة واحدة. |
| General feedback | Une tentative de rappel précède la consultation de la ressource ; la vérification vient ensuite. | A retrieval attempt comes before consulting the source; checking follows. | تسبق محاولة الاستدعاء الرجوع إلى المصدر؛ ويأتي التحقق بعدها. |

| Option ID | FR option | EN option | AR option | Correct? |
|---|---|---|---|---|
| `retrieval-v1-3-reread-copy` | Laisser la fiche visible, la relire puis recopier les phrases. | Keep the note visible, reread it, then copy the sentences. | أبقِ البطاقة ظاهرة، وأعد قراءتها ثم انسخ الجمل. | No |
| `retrieval-v1-3-recall-check` | Masquer la fiche, essayer de rappeler l’idée, puis la rouvrir pour comparer et corriger. | Hide the note, try to recall the idea, then reopen it to compare and correct. | أخفِ البطاقة، وحاول تذكر الفكرة، ثم أعد فتحها للمقارنة والتصحيح. | Yes |
| `retrieval-v1-3-recall-stop` | Masquer la fiche, essayer de rappeler l’idée, puis s’arrêter sans vérifier. | Hide the note, try to recall the idea, then stop without checking. | أخفِ البطاقة، وحاول تذكر الفكرة، ثم توقف دون التحقق. | No |

| Option ID | Exact option-specific feedback (FR) | Exact option-specific feedback (EN) | Exact option-specific feedback (AR) |
|---|---|---|---|
| `retrieval-v1-3-reread-copy` | La ressource reste visible : la séquence ne commence pas par un essai de rappel sans aide. | The source stays visible: the sequence does not begin with an unsupported retrieval attempt. | يبقى المصدر ظاهراً؛ فلا يبدأ التسلسل بمحاولة استدعاء دون مساعدة. |
| `retrieval-v1-3-recall-check` | La tentative a lieu sans consulter la fiche, puis la vérification permet de comparer et corriger. | The attempt happens without consulting the note, then checking allows comparison and correction. | تحدث المحاولة دون الرجوع إلى البطاقة، ثم يتيح التحقق المقارنة والتصحيح. |
| `retrieval-v1-3-recall-stop` | Cette option comprend un essai de rappel, mais omet la vérification avec la ressource. | This option includes a retrieval attempt but omits checking against the source. | يتضمن هذا الخيار محاولة استدعاء لكنه يغفل التحقق بالرجوع إلى المصدر. |

**Correct option ID:** `retrieval-v1-3-recall-check`

### 7. Fictional application scenario

**Activity ID:** `activity-active-retrieval-application-v1-3`  
**Type:** `scenario_branch`  
**Objective association:** `objective-active-retrieval-v1-3`  
**Assessment mapping:** not mapped as objective assessment evidence  
**Retry:** allowed

| Field | FR | EN | AR |
|---|---|---|---|
| Prompt | Mina souhaite pouvoir retrouver demain deux détails d’un programme fictif de jardin communautaire. Quelle stratégie d’étude pourrait-elle essayer ? | Mina wants to recall two details from a fictional community-garden program tomorrow. Which study strategy could she try? | تريد مينا تذكر تفصيلين غداً من برنامج افتراضي لحديقة مجتمعية. ما استراتيجية الدراسة التي يمكنها تجربتها؟ |
| Instructions | Choisissez une option et lisez le retour correspondant. | Choose an option and read its feedback. | اختر خياراً واقرأ ملاحظاته. |
| General feedback | Le scénario illustre une stratégie d’étude possible ; il ne mesure ni mémoire durable ni compétence. | The scenario illustrates one possible study strategy; it measures neither lasting memory nor competence. | يوضح السيناريو استراتيجية دراسة ممكنة؛ ولا يقيس ذاكرة دائمة ولا كفاءة. |
| Scenario label | Mise en pratique fictive et non clinique | Fictional, non-clinical application | تطبيق افتراضي وغير سريري |
| Branch label | Choix d’étude | Study choice | خيار الدراسة |
| Branch outcome text | Comparer la stratégie choisie au principe. | Compare the chosen strategy with the principle. | قارن الاستراتيجية المختارة بالمبدأ. |
| Initial node | Le programme indique que les semis commencent à 9 h et que le matériel se récupère à la serre. Mina veut essayer de rappeler ces détails. | The program says seed planting starts at 9 and supplies are collected at the greenhouse. Mina wants to try recalling these details. | يذكر البرنامج أن زراعة البذور تبدأ الساعة 9 وأن الأدوات تؤخذ من البيت الزجاجي. تريد مينا محاولة تذكر هذه التفاصيل. |

| Choice ID | FR choice | EN choice | AR choice |
|---|---|---|---|
| `retrieval-v1-3-visible` | Garder le programme ouvert, relire les détails et les recopier. | Keep the program open, reread the details and copy them. | أبقِ البرنامج مفتوحاً، وأعد قراءة التفاصيل وانسخها. |
| `retrieval-v1-3-recall-check` | Masquer le programme, essayer de rappeler l’heure et le lieu, puis le rouvrir pour comparer. | Hide the program, try to recall the time and place, then reopen it to compare. | أخفِ البرنامج، وحاول تذكر الوقت والمكان، ثم أعد فتحه للمقارنة. |
| `retrieval-v1-3-no-check` | Masquer le programme, deviner les détails et s’arrêter sans vérifier. | Hide the program, guess the details and stop without checking. | أخفِ البرنامج، وخمّن التفاصيل، وتوقف دون التحقق. |

| Choice ID | Exact rationale (FR) | Exact rationale (EN) | Exact rationale (AR) |
|---|---|---|---|
| `retrieval-v1-3-visible` | La source reste disponible pendant la lecture et la copie ; Mina ne tente pas de retrouver les détails avant de les revoir. | The source remains available during reading and copying; Mina does not try recalling the details before seeing them again. | يبقى المصدر متاحاً أثناء القراءة والنسخ؛ ولا تحاول مينا استحضار التفاصيل قبل رؤيتها مجدداً. |
| `retrieval-v1-3-recall-check` | Mina essaie de retrouver les détails sans la source, puis la consulte pour vérifier et corriger. | Mina tries to recall the details without the source, then consults it to check and correct. | تحاول مينا تذكر التفاصيل دون المصدر، ثم ترجع إليه للتحقق والتصحيح. |
| `retrieval-v1-3-no-check` | Masquer la source permet un essai, mais sans vérification Mina ne compare pas sa réponse au programme. | Hiding the source allows an attempt, but without checking Mina does not compare her response with the program. | يتيح إخفاء المصدر المحاولة، لكن دون التحقق لا تقارن مينا إجابتها بالبرنامج. |

| Terminal node | FR text | EN text | AR text |
|---|---|---|---|
| `retrieval-v1-3-visible-end` | La ressource est restée visible. | The source stayed visible. | ظل المصدر ظاهراً. |
| `retrieval-v1-3-check-end` | Les détails sont rappelés avant la vérification. | The details are recalled before checking. | تم استدعاء التفاصيل قبل التحقق. |
| `retrieval-v1-3-no-check-end` | La réponse n’a pas été comparée à la ressource. | The response was not checked against the source. | لم تُقارن الإجابة بالمصدر. |

| Terminal node | Exact debrief (FR) | Exact debrief (EN) | Exact debrief (AR) |
|---|---|---|---|
| `retrieval-v1-3-visible-end` | Comparez cette lecture avec un essai de rappel effectué avant de consulter la ressource. | Compare this rereading with a retrieval attempt made before consulting the source. | قارن إعادة القراءة بمحاولة استدعاء تسبق الرجوع إلى المصدر. |
| `retrieval-v1-3-check-end` | Le contexte change, mais l’ordre reste : masquer, essayer de rappeler, puis vérifier et corriger. | The context changes, but the order remains: hide, try to recall, then check and correct. | يتغير السياق لكن الترتيب يبقى: أخفِ، وحاول التذكر، ثم تحقق وصحح. |
| `retrieval-v1-3-no-check-end` | L’essai de rappel est présent ; la consultation finale permettrait de comparer et corriger. | A retrieval attempt is present; a final source check would allow comparison and correction. | توجد محاولة استدعاء؛ ويمكن للتحقق النهائي من المصدر إتاحة المقارنة والتصحيح. |

### 8. Source card

**Section ID:** `lesson-active-retrieval-v1-3-source`  
**Type:** `reference_card`  
**Source ID:** `source-roediger-butler-2011`

| FR | EN | AR |
|---|---|---|
| La source étaye l’illustration d’une tentative de récupération avant la vérification. Elle ne justifie pas une promesse de résultat individuel, de transfert ou de compétence clinique. | The source supports illustrating a retrieval attempt before checking. It does not justify promising individual outcomes, transfer or clinical competence. | يدعم المصدر توضيح محاولة الاستدعاء قبل التحقق. ولا يبرر ضمان نتائج فردية أو انتقال التعلم أو الكفاءة السريرية. |

**Source record (as stored in the repository):**

- Author: Roediger III & Butler
- Title: *The critical role of retrieval practice in long-term retention*
- Publication: 2011; *Trends in Cognitive Sciences*, 15(1), 20–27
- URL: https://doi.org/10.1016/j.tics.2010.09.003
- `evidenceClassification`: `primary_study`
- `verificationStatus`: `verified_secondary_record`
- Context: “Research on retrieval practice and long-term retention.”
- Limitation: “The evidence supports learning methods; it does not establish clinical competence.”

The source metadata’s `primary_study` classification and `verified_secondary_record` verification status are both reproduced verbatim. This package does not independently resolve that classification tension, establish the full article’s evidentiary scope, or assert a SANAD learner outcome.

## Shared activity-renderer wording

The following localized interface text is supplied by the existing generic activity renderers, not authored specifically for this candidate. It is included because it is visible during the candidate activities. State-dependent text is shown when its condition occurs.

| UI condition/label | FR | EN | AR |
|---|---|---|---|
| Constructed recall response label | Votre réponse, avec vos propres mots | Your answer, in your own words | إجابتك بكلماتك الخاصة |
| Constructed recall placeholder | Écrivez quelques mots, ou affichez le modèle sans répondre. | Write a few words, or reveal the model without answering. | اكتب بضع كلمات، أو اعرض الإجابة النموذجية دون كتابة. |
| Constructed recall privacy note | Votre texte reste temporaire sur cet écran. Il n’est ni enregistré ni évalué. | Your text stays temporarily on this screen. It is not saved or assessed. | يبقى نصك مؤقتًا على هذه الشاشة. لا يُحفظ ولا يُقيّم. |
| Reveal model control | Afficher la réponse modèle | Reveal model answer | اعرض الإجابة النموذجية |
| Model answer heading | Réponse modèle | Model answer | الإجابة النموذجية |
| Clear/retry control after reveal | Effacer et recommencer | Clear and try again | امسح وأعد المحاولة |
| MCQ submit control | Valider ma réponse | Submit answer | إرسال الإجابة |
| MCQ correct result | Réponse correcte. | Correct answer. | إجابة صحيحة. |
| MCQ incorrect result | Cette réponse ne correspond pas à la réponse attendue. | This does not match the expected answer. | هذه الإجابة لا تطابق الإجابة المتوقعة. |
| MCQ retry control | Réessayer | Try again | أعد المحاولة |
| Expected-answer heading, shown after an incorrect answer | Réponse attendue | Expected answer | الإجابة المتوقعة |
| Scenario step label (with dynamic step number) | Étape {step} | Step {step} | الخطوة {step} |
| Scenario confirm control | Confirmer le choix | Confirm choice | تأكيد الاختيار |
| Scenario completion label | Scénario terminé. | Scenario complete. | اكتمل السيناريو. |
| Scenario review control | Examiner le parcours | Review completed scenario | مراجعة السيناريو المكتمل |

## Relationships and interaction semantics

- Lesson activity IDs, in the authored record: `activity-active-retrieval-discrimination-v1-3`, `activity-active-retrieval-application-v1-3`, `activity-active-retrieval-constructed-recall-v1-3`.
- Display sequence: initial private reflection → objective → principle → worked example → constructed recall → discrimination MCQ → fictional scenario → source card.
- Objective activity relationship: all three activities list `objective-active-retrieval-v1-3`; only `activity-active-retrieval-discrimination-v1-3` appears in `assessmentActivityIds`.
- Constructed recall: response is ephemeral, private and ungraded; it records no answer text and is not assessment evidence. Revealing the model completes ungraded participation under A29; it does not mark the objective correct.
- Scenario: completion is ungraded participation. Branch choice and debrief are not assessment evidence.
- MCQ: submitted correct/incorrect outcome is an observation under A29, not mastery or incompetence. Retry is allowed.
- Progress remains session-only and resettable. Due-revision timing is provisional; the v1.3.1 content does not claim an interval is validated.

## Package review boundary

This package enables independent educational/editorial and FR/EN/AR linguistic review. It is not a review result. Reviewer qualifications, identity, date, findings and recommendation must be supplied by the actual reviewer in the accompanying response template. No clinical claim, clinical review, institutional procedure, mastery, retention, competence or measured-effectiveness claim is authorized by this baseline.

<!-- A40-BASELINE-END -->

## 2. Review rubric and response template

<!-- A40-RUBRIC-BEGIN -->
# SANAD Academy — v1.3.1 Independent Review Rubric and Response

## Candidate and scope

- Candidate: `sanad-academy` / `lesson-active-retrieval-v1-3`
- Review version: `1.3.1`
- Exact content baseline: section 1, “Exact candidate baseline,” in `docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`, bounded by `A40-BASELINE-BEGIN` / `A40-BASELINE-END`
- Review scope: educational/editorial review and independent FR/EN/AR language review
- Publication state: draft; this review request is not publication approval

Review the exact baseline, including the language-specific copy and activity order. If any candidate content differs from the baseline supplied, stop and request a corrected package. Any content edit after review begins invalidates review of affected material; record precisely what was and was not reviewed.

## A. Educational/editorial review

For each item, provide an assessment, exact quoted evidence from the baseline, and a suggested correction for every substantive issue.

1. Is the objective clear, bounded and appropriate for this short supplementary lesson?
2. Does the explanation support the objective, and are its distinctions accurate and understandable?
3. Does constructed recall genuinely invite unaided generation before revealing the model answer?
4. Is the model answer accurate, sufficient and appropriately scoped?
5. Does the MCQ test the intended distinction rather than merely reward obvious recognition?
6. Are the distractors plausible, and is feedback explanatory for every option?
7. Does the fictional scenario add useful application practice without overstating what it assesses?
8. Are the sequence and reading burden appropriate for a short supplementary lesson?
9. Does any wording imply mastery, retention, competence or measured effectiveness without evidence?
10. What, if anything, should be corrected before the candidate advances?

For each finding, quote the exact affected text in its original language, explain the educational/editorial rationale, and propose replacement wording or behavior. Distinguish substantive findings from preferences. Do not infer clinical applicability from this non-clinical lesson.

## B. Independent language review

Review the complete FR/EN/AR baseline side by side. Assess each language separately for:

- Semantic equivalence across all three versions.
- Natural, professional and educational wording.
- Terminology consistency within each language and across languages.
- Clarity and reading burden for a short lesson.
- Arabic right-to-left readability, punctuation and mixed-direction text.
- Whether the model answer, comparison guidance and feedback communicate the same instructional meaning in each language.

Quote exact source-language text for every substantive concern and provide a suggested correction in the affected language. State when a phrase is acceptable but not equivalent, and identify any uncertainty that requires a qualified language reviewer. Automated localization checks are not linguistic approval.

## C. Reviewer response template

Leave reviewer identity, qualifications, date, findings and conclusion blank until completed by the actual reviewer.

### Review record

- Review domain (educational/editorial, FR, EN, AR, or other): 
- Reviewer name/identity: 
- Qualifications or relevant experience supplied by reviewer: 
- Candidate and exact version reviewed: 
- Baseline filename and SHA-256 checked: 
- Date supplied by reviewer: 
- Material actually reviewed (identify languages, activities and any exclusions): 
- Did the received content match the frozen baseline? (yes / no; explain): 

### Overall assessment

- Overall assessment and rationale: 
- Unresolved concerns: 
- Recommendation (select one): accept / accept with corrections / reject pending revision

### Findings

| # | Severity (critical / major / minor / editorial) | Domain/language | Exact affected text | Rationale | Proposed correction | Required before advancement? |
|---|---|---|---|---|---|---|
| 1 |  |  |  |  |  |  |
| 2 |  |  |  |  |  |  |
| 3 |  |  |  |  |  |  |

### Reviewer confirmation

- Limitations or conflicts of interest the reviewer wishes to disclose: 
- Reviewer conclusion (in the reviewer’s own words): 
- Signature or other confirmation, if used by the reviewer: 
- Date: 

No reviewer information, conclusions, endorsement, signature or approval is prefilled in this template.

<!-- A40-RUBRIC-END -->

## 3. A40 provenance report and A41 integrity reconciliation

# SANAD Academy — Batch A40: v1.3.1 Independent Review Readiness

## Research-first consultation

Research was consulted before inspecting the candidate source or preparing this package. The materials consulted were:

- The complete available Academy report set A1–A39: `docs/SANAD_ACADEMY_BATCH_A1_PRODUCT_REALITY_AND_BLUEPRINT.md` through `docs/SANAD_ACADEMY_BATCH_A39_PUBLISHED_SUPPLEMENTARY_LESSON_QUALITY.md`.
- Programme II Batches 1–5 in `docs/research/research-programme-ii/`, including both Batch 4 reports: `SANAD_Research_Programme_II_Batch4_NSI_Epidemiology_Tunisia.md` and `SANAD_Research_Programme_II_Batch_4_React_Native_Architecture_Offline_Implementation.md`.
- Programme III Batches 1–6 in `docs/research/research-programme-iii/`.
- The master synthesis, approved scope/roadmap, requirements and decision register, evidence/source register, clinical content/validation register, file inventory and handover in `docs/research/master-synthesis/`.
- In particular, A25–A29 for retrieval, feedback and progress semantics; A32–A36 for reviewer readiness and frozen-baseline handling; A37–A38 for revision display and session lifecycle; and A39 for the v1.3.1 draft change and its verification.

Programme I remains unavailable and was not reconstructed.

**Governing decisions retained:** production loading remains published-only; v1.0.0 stays published and unchanged; v1.3.1 and its related records remain draft with no publication evidence; constructed recall is private and ungraded; only the discrimination MCQ is objective-assessment evidence; retries and scenario completion do not imply mastery; learner progress is session-only; and this non-clinical candidate cannot support claims of clinical competence or measured learning effectiveness. No clinical content or publication decision was reopened.

**Evidence limitation/contradiction recorded:** the current source record labels the Roediger–Butler reference `primary_study` while its verification status is `verified_secondary_record`. The package preserves both values and explicitly leaves their classification tension unresolved. The source record limitation says it supports learning methods but does not establish clinical competence. There is no independent educational/editorial review, independent FR/EN/AR review, learner evaluation, or effectiveness result. No claims are made on their behalf.

## Exact source baseline verified

The current repository source was inspected directly; the A39 report was not treated as the authoritative text. The candidate is pack `sanad-academy` version `1.0.0`, supplementary lesson `lesson-active-retrieval-v1-3`, review version `1.3.1`, estimated six minutes. Its objective, sections and all three activities are draft, with no publication evidence. The sequence is initial private reflection → objective → principle → worked example → constructed recall → discrimination MCQ → fictional scenario → source card.

The objective’s assessment mapping contains only `activity-active-retrieval-discrimination-v1-3`. The constructed-recall and scenario activities are associated practice only. The constructed response is private, ephemeral and ungraded; it is not objective evidence. The production supplementary ID remains `lesson-active-retrieval`; the published-only loader returns the original v1.0.0 lesson and activity, not the v1.3.1 candidate. Distinct draft successors v1.1.0 and v1.2.0 remain bundled. A separate `sanad-academy-preview` (`preview-1`) fixture exists for development/testing; its synthetic preview evidence is not reviewer evidence and the existing test confirms it is not merged into the production pack. No source implementation, publication state or content was modified in A40.

## Review package

- Canonical package: `docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md` — the sole deliverable; no standalone baseline, rubric or manifest files are part of this package.
- Exact baseline: section 1, “Exact candidate baseline,” bounded by `A40-BASELINE-BEGIN` / `A40-BASELINE-END`.
- Rubric and blank response template: section 2, “Review rubric and response template,” bounded by `A40-RUBRIC-BEGIN` / `A40-RUBRIC-END`.
- Provenance report and A41 integrity reconciliation: section 3.
- Manifest and hash procedure: section 4, “Manifest and reproducibility.”

The reviewer must verify the exact baseline bytes between the section 1 delimiters using the section 4 procedure; the baseline-block SHA-256 below identifies those bytes. The rubric has its own block hash. Neither value is a standalone-file hash, and the manifest is not self-hashed.

The single-file package was the only A40 review artifact found in the repository. Earlier internal descriptions still named three separate files and described hashes as those standalone files, even though the recorded values were calculated from delimited blocks after consolidation. Those descriptions were inconsistent and are superseded by this explicit block-hash convention. No content outside the rubric and provenance/manifest text was changed to reconcile packaging.

Any edit to the baseline block changes its hash and invalidates the frozen candidate baseline; candidate content changes require a new versioned baseline and reviewer reassessment of affected content. An edit to the rubric block changes its separate rubric hash.

## Verification and remaining action

- Academy content/publication-boundary test: passed, 1 suite / 44 tests.
- `git diff --check`: passed.
- No implementation file was touched, so typecheck and lint were not run.
- A40 added documentation only. Pre-existing worktree changes and generated Android/Gradle files were preserved.
- No reviewer was contacted. Reviewer identity, qualifications, date, findings and conclusion remain blank.
- No independent review, linguistic approval, endorsement, content approval or publication occurred.

**Next action:** provide this single canonical package to independent educational/editorial and FR/EN/AR reviewers. Their responses must refer to the recorded baseline-block hash. If candidate content changes after review, freeze a new baseline and obtain reassessment of affected material before any separate publication decision.

### A41 package-integrity reconciliation

**Research-first consultation:** the A40 provenance report records prior consultation of the complete available Academy report set A1–A39, Programme II Batches 1–5 (including both Batch 4 reports), Programme III Batches 1–6, the master synthesis and project registers. For A41, I reviewed that record and revisited the A25, A27 and A29 retrieval/constructed-recall/progress decisions; A32, A33 and A36 reviewer-baseline decisions; A34–A39 scope and publication decisions; and the full A40 package/provenance record. I also reviewed the current master synthesis, approved scope/roadmap, requirements and decision register, evidence/source register, clinical-validation register, research file inventory and consolidation handover. Programme I remains unavailable and was not reconstructed. Governing requirements are to preserve the exact v1.3.1 draft, published-only production boundary and A36 frozen artifacts; keep reviewer and publication claims truthful; and leave the Roediger–Butler classification discrepancy unresolved absent new evidence.

**Actual artifact inspection:** the only A40 v1.3.1 package artifact found is `docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`. No standalone baseline, rubric or manifest file matching the former paths is present. The combined file contains the baseline and rubric blocks delimited above, followed by its provenance report and manifest. The package is UTF-8 without a BOM and has mixed outer line endings (CRLF and LF); the delimited blocks are verified from exact raw byte ranges, not line-normalized text.

**Discrepancy:** the embedded rubric and A40 report named three standalone files that do not exist in the current repository. The A40 report also called block-derived values file hashes, while the actual reviewer artifact was one combined file. When the separate files existed, their previously recorded whole-file hashes were baseline `5892FC3BD1B36957B337713C32F871F82AF1E35220A49E4C58BA06C26E9D778F` and rubric `4867A2977E1EE2D0E77F7CED951F204D0C83B86753BB9E0D255A326A60F67287`. Those are historical standalone-file hashes, not current deliverables and not interchangeable with the combined-file block hashes below. The A40 section 4 procedure already targeted delimited blocks, but the report/rubric language contradicted that procedure.

**Resolution:** this combined file is explicitly the sole canonical package. Section 1 is the exact baseline, section 2 the rubric and blank response form, section 3 the provenance report, and section 4 the manifest/procedure. The reviewer must verify the baseline bytes between the section 1 delimiters and record that baseline-block hash. The baseline block itself is unchanged; rubric references and the report/manifest descriptions were reconciled to this packaging model. No candidate content, source classification, review state or publication boundary changed.

**Integrity outcome:** after the final hash verification recorded in section 4, this single package is ready to hand to independent educational/editorial and FR/EN/AR reviewers. No independent review or approval is implied.

## 4. Manifest and reproducibility

### Canonical package locations

- Canonical package filename: `docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md`.
- Exact baseline: section 1, between `A40-BASELINE-BEGIN` and `A40-BASELINE-END`; this is the byte sequence reviewers must verify.
- Rubric and blank response template: section 2, between `A40-RUBRIC-BEGIN` and `A40-RUBRIC-END`.
- Provenance report: section 3.
- Manifest and hash procedure: this section 4.
- There are no separate baseline, rubric or manifest files in the canonical package.

### Frozen candidate

- Pack: `sanad-academy` version `1.0.0`.
- Candidate lesson: `lesson-active-retrieval-v1-3`, review version `1.3.1`.
- Candidate, objective, sections and associated activities: draft; no candidate publication evidence.
- Baseline verification date: 2026-12-05.
- The published production lesson remains `lesson-active-retrieval` version `1.0.0`; v1.3.1 remains excluded by the published-only loader.

### Hash scope and procedure

The hashes below cover only the exact byte sequences inside the marked baseline and rubric blocks in this same package file. Each sequence begins immediately after the CRLF ending its `BEGIN` marker and ends immediately before the `END` marker line. All intervening bytes are included exactly, including any terminal CRLF and blank lines. The package is UTF-8 without a BOM; the block bytes are hashed as-is, with no decoding, newline conversion, trimming or normalization. The outer package contains both CRLF and LF line endings; this does not affect the defined delimited byte ranges. Hashing a standalone extraction is not interchangeable unless its bytes are demonstrated to be identical. This procedure does not hash the manifest or claim a self-hash. Any edit inside the baseline block invalidates the baseline hash and requires reassessment of affected candidate content. An edit inside the rubric block invalidates its rubric hash.

From the repository root, reproduce both hashes with Python 3:

```python
from pathlib import Path
import hashlib

package = Path("docs/SANAD_ACADEMY_BATCH_A40_V1_3_1_REVIEW_PACKAGE.md").read_bytes()
for name in ("BASELINE", "RUBRIC"):
    begin = f"<!-- A40-{name}-BEGIN -->\r\n".encode("ascii")
    end = f"<!-- A40-{name}-END -->\r\n".encode("ascii")
    start = package.index(begin) + len(begin)
    finish = package.index(end, start)
    print(name, hashlib.sha256(package[start:finish]).hexdigest().upper())
```

Expected output must match the two block hashes below. The package file path, delimiters, and byte-range rules above define the verification artifact; reviewers should record the baseline-block hash with their response.

### SHA-256

| Block | SHA-256 |
|---|---|
| Exact candidate baseline block in section 1 | `1F4E995B7AD58DC5556DAEE484920D539FA64B5E91E514005541F8EB0C00F8AA` |
| Review rubric/response block in section 2 | `783ECD8CEA4C2EB5DCFB2D2D2CA96FBB35147B8C8101BD647A90C120801BCAD9` |

### Integrity and review boundary

The package includes exact candidate copy and shared visible renderer text in FR/EN/AR, relationships and source limitations, review criteria and a blank reviewer template. Reviewer identity, qualifications, date, findings and conclusion must be supplied by actual reviewers. No independent review, linguistic approval, endorsement, content approval or publication has occurred. Subsequent content edits invalidate the affected baseline and require reviewer reassessment before any separate publication decision.