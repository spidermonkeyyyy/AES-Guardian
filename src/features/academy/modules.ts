import type { AcademyContentPack, AcademyModule, LocalizedText } from './types';
import { HAND_HYGIENE_ASSET_REFERENCES } from './hand-hygiene-asset-references';
import { PPE_DONNING_DOFFING_ASSET_REFERENCES } from './ppe-donning-doffing-asset-references';
import { IMMEDIATE_EXPOSURE_RESPONSE_ASSET_REFERENCES } from './ImmediateExposureResponseAssetReferences';

export const ACADEMY_MODULE_IDS = [
  'module-understand-aes',
  'module-react-immediately',
  'module-consult-promptly',
  'module-understand-followup',
  'module-prevent-aes',
] as const;

const localized = (
  fr: string,
  en: string,
  ar: string,
): LocalizedText => ({ fr, en, ar });

const publicationEvidence = (categories: import('./types').ReviewEvidenceCategory[]) =>
  categories.map(category => ({
    category,
    reviewerReference: category === 'technical'
      ? 'SANAD-A5-automated-pack-validation'
      : category === 'bilingual_linguistic'
        ? 'SANAD-A5-content-localization-validation'
        : category === 'editorial'
          ? 'SANAD-A5-source-and-editorial-validation'
          : 'SANAD-A5-nursing-learning-fit-validation',
    reviewedAt: '2026-12-03',
    contentVersion: '1.0.0',
    status: 'approved' as const,
  }));

const educationalEvidence = () => publicationEvidence([
  'technical',
  'bilingual_linguistic',
  'editorial',
  'nursing_educational',
]);

const handHygieneAnimation = {
  id: 'animation-hand-hygiene-rubbing-movements',
  definitionVersion: '0.1.0',
  title: localized(
    'Mouvements de friction des mains',
    'Hand-rubbing movements',
    'حركات فرك اليدين',
  ),
  description: localized(
    'Une séquence visuelle des six mouvements numérotés 2 à 7 sur l’affiche OMS « How to handrub? ». Elle ne définit pas un protocole local.',
    'A visual sequence of the six movements numbered 2–7 on the WHO “How to handrub?” poster. It does not define a local protocol.',
    'تسلسل بصري للحركات الست المرقمة من 2 إلى 7 في ملصق منظمة الصحة العالمية «How to handrub?». ولا يحدد إجراءً محلياً.',
  ),
  clinicalSensitivity: 'clinical_sensitive' as const,
  contentCategory: 'clinical' as const,
  status: 'under_clinical_review' as const,
  sourceReferenceIds: ['source-who-handrub-poster-2009'],
  review: {
    version: '0.1.0',
    sourceReferences: ['source-who-handrub-poster-2009'],
  },
  scenes: [
    {
      id: 'handrub-palms',
      assetReference: HAND_HYGIENE_ASSET_REFERENCES.palms,
      label: localized('Paume contre paume', 'Palm to palm', 'راحة مقابل راحة'),
      explanation: localized(
        'Frotter les paumes l’une contre l’autre.',
        'Rub the palms together.',
        'فرك راحتَي اليدين إحداهما بالأخرى.',
      ),
      altText: localized(
        'Deux paumes se font face et frottent l’une contre l’autre.',
        'Two facing palms rub against each other.',
        'راحتا اليدين متقابلتان وتفرك إحداهما الأخرى.',
      ),
      sourceReferenceIds: ['source-who-handrub-poster-2009'],
      clinicalReviewStatus: 'pending' as const,
    },
    {
      id: 'handrub-dorsum',
      assetReference: HAND_HYGIENE_ASSET_REFERENCES.dorsum,
      label: localized(
        'Paume sur le dos de l’autre main',
        'Palm over the back of the other hand',
        'راحة اليد على ظهر اليد الأخرى',
      ),
      explanation: localized(
        'Frotter une paume sur le dos de l’autre main, doigts entrelacés, puis changer de main.',
        'Rub one palm over the back of the other hand with fingers interlaced, then change hands.',
        'فرك راحة يد على ظهر اليد الأخرى مع تشابك الأصابع، ثم تبديل اليدين.',
      ),
      altText: localized(
        'Une paume frotte le dos de l’autre main avec les doigts entrelacés.',
        'One palm rubs the back of the other hand with fingers interlaced.',
        'راحة يد تفرك ظهر اليد الأخرى مع تشابك الأصابع.',
      ),
      sourceReferenceIds: ['source-who-handrub-poster-2009'],
      clinicalReviewStatus: 'pending' as const,
    },
    {
      id: 'handrub-interlaced',
      assetReference: HAND_HYGIENE_ASSET_REFERENCES.interlaced,
      label: localized(
        'Paumes jointes, doigts entrelacés',
        'Palms together, fingers interlaced',
        'الراحتان متقابلتان مع تشابك الأصابع',
      ),
      explanation: localized(
        'Frotter les paumes l’une contre l’autre avec les doigts entrelacés.',
        'Rub the palms together with the fingers interlaced.',
        'فرك راحتَي اليدين إحداهما بالأخرى مع تشابك الأصابع.',
      ),
      altText: localized(
        'Les paumes se font face; les doigts des deux mains sont entrelacés.',
        'The palms face each other with the fingers of both hands interlaced.',
        'الراحتان متقابلتان وأصابع اليدين متشابكة.',
      ),
      sourceReferenceIds: ['source-who-handrub-poster-2009'],
      clinicalReviewStatus: 'pending' as const,
    },
    {
      id: 'handrub-backs',
      assetReference: HAND_HYGIENE_ASSET_REFERENCES.backs,
      label: localized(
        'Dos des doigts contre la paume opposée',
        'Backs of fingers against the opposite palm',
        'ظهر الأصابع على راحة اليد المقابلة',
      ),
      explanation: localized(
        'Frotter le dos des doigts contre la paume opposée, doigts emboîtés.',
        'Rub the backs of the fingers against the opposite palm with the fingers interlocked.',
        'فرك ظهور الأصابع على راحة اليد المقابلة مع تداخل الأصابع.',
      ),
      altText: localized(
        'Le dos des doigts pliés frotte contre la paume opposée.',
        'The backs of bent fingers rub against the opposite palm.',
        'ظهر الأصابع المثنية يفرك راحة اليد المقابلة.',
      ),
      sourceReferenceIds: ['source-who-handrub-poster-2009'],
      clinicalReviewStatus: 'pending' as const,
    },
    {
      id: 'handrub-thumbs',
      assetReference: HAND_HYGIENE_ASSET_REFERENCES.thumbs,
      label: localized(
        'Friction rotative de chaque pouce',
        'Rotational rubbing of each thumb',
        'فرك كل إبهام بحركة دورانية',
      ),
      explanation: localized(
        'Entourer chaque pouce avec la paume opposée et le frotter par rotation.',
        'Enclose each thumb with the opposite palm and rub it with a rotating movement.',
        'إحاطة كل إبهام براحة اليد المقابلة وفركه بحركة دورانية.',
      ),
      altText: localized(
        'Une main entoure le pouce opposé et le frotte par rotation.',
        'One hand encloses the opposite thumb and rubs it with a rotating movement.',
        'إحدى اليدين تحيط بإبهام اليد الأخرى وتفركه بحركة دورانية.',
      ),
      sourceReferenceIds: ['source-who-handrub-poster-2009'],
      clinicalReviewStatus: 'pending' as const,
    },
    {
      id: 'handrub-fingertips',
      assetReference: HAND_HYGIENE_ASSET_REFERENCES.fingertips,
      label: localized(
        'Friction rotative des bouts des doigts',
        'Rotational rubbing of fingertips',
        'فرك أطراف الأصابع بحركة دورانية',
      ),
      explanation: localized(
        'Frotter les bouts des doigts réunis dans la paume opposée, par rotation.',
        'Rub the grouped fingertips in the opposite palm with a rotating movement.',
        'فرك أطراف الأصابع مجتمعة في راحة اليد المقابلة بحركة دورانية.',
      ),
      altText: localized(
        'Les bouts des doigts réunis frottent par rotation dans la paume opposée.',
        'Grouped fingertips rub in a rotating movement in the opposite palm.',
        'أطراف الأصابع مجتمعة تفرك راحة اليد المقابلة بحركة دورانية.',
      ),
      sourceReferenceIds: ['source-who-handrub-poster-2009'],
      clinicalReviewStatus: 'pending' as const,
    },
  ],
};

const handHygieneLesson = {
  id: 'lesson-hand-hygiene-rubbing-movements',
  moduleId: 'module-prevent-aes',
  title: localized(
    'Reconnaître les mouvements de friction des mains',
    'Recognize hand-rubbing movements',
    'التعرّف على حركات فرك اليدين',
  ),
  learningObjectives: [],
  objectiveIds: ['objective-hand-hygiene-rubbing-movements'],
  sections: [{
    id: 'lesson-hand-hygiene-rubbing-movements-objective',
    type: 'learning_objective' as const,
    objectiveId: 'objective-hand-hygiene-rubbing-movements',
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.1.0',
      sourceReferences: ['source-who-handrub-poster-2009'],
    },
  }, {
    id: 'lesson-hand-hygiene-rubbing-movements-scope',
    type: 'explanatory_text' as const,
    title: localized('Portée de cette séquence', 'Scope of this sequence', 'نطاق هذا التسلسل'),
    body: localized(
      'Cette séquence illustre uniquement les six mouvements de friction numérotés 2 à 7 sur l’affiche de l’OMS. Elle ne définit pas un protocole tunisien et ne traite ni du moment où réaliser l’hygiène des mains, ni du choix ou de la quantité de produit, ni du lavage ou de la durée. Suivre les consignes locales approuvées.',
      'This sequence illustrates only the six hand-rubbing movements numbered 2–7 on the WHO poster. It does not define a Tunisian protocol and does not address when to perform hand hygiene, product choice or amount, handwashing, or duration. Follow locally approved instructions.',
      'يوضح هذا التسلسل حركات فرك اليدين الست المرقمة من 2 إلى 7 في ملصق منظمة الصحة العالمية فقط. ولا يحدد بروتوكولاً تونسياً، ولا يتناول توقيت نظافة اليدين أو اختيار المنتج أو كميته أو غسل اليدين أو المدة. تُتبع التعليمات المحلية المعتمدة.',
    ),
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.1.0',
      sourceReferences: [
        'source-who-handrub-poster-2009',
        'source-guide-national-aes-2025',
        'source-cdc-ppe-sequence',
      ],
    },
  }, {
    id: 'lesson-hand-hygiene-rubbing-movements-animation',
    type: 'educational_animation' as const,
    animationId: 'animation-hand-hygiene-rubbing-movements',
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.1.0',
      sourceReferences: ['source-who-handrub-poster-2009'],
    },
  }, {
    id: 'lesson-hand-hygiene-rubbing-movements-boundary',
    type: 'warning' as const,
    body: localized(
      'Les formulations françaises et arabes, ainsi que l’interprétation des gestes dessinés, nécessitent une validation clinique et linguistique qualifiée avant toute publication.',
      'The French and Arabic wording, and the interpretation of the illustrated movements, require qualified clinical and linguistic review before publication.',
      'تحتاج الصياغتان الفرنسية والعربية وتفسير الحركات المصورة إلى مراجعة سريرية ولغوية مؤهلة قبل أي نشر.',
    ),
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.1.0',
      sourceReferences: ['source-who-handrub-poster-2009'],
    },
  }, {
    id: 'lesson-hand-hygiene-rubbing-movements-sources',
    type: 'reference_card' as const,
    sourceReferenceIds: ['source-who-handrub-poster-2009', 'source-guide-national-aes-2025'],
    body: localized(
      'OMS, affiche « How to handrub? », 4 mai 2009, mouvements 2–7. Le Guide National AES 2025, p. 22, §8.3, cite l’hygiène des mains parmi les précautions standard, mais ne décrit pas cette séquence.',
      'WHO, “How to handrub?” poster, 4 May 2009, movements 2–7. The National AES Guide 2025, p. 22, §8.3, lists hand hygiene among standard precautions but does not describe this sequence.',
      'منظمة الصحة العالمية، ملصق «How to handrub?»، 4 مايو 2009، الحركات 2–7. ويذكر دليل AES الوطني 2025، ص. 22، §8.3، نظافة اليدين ضمن الاحتياطات القياسية، لكنه لا يصف هذا التسلسل.',
    ),
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.1.0',
      sourceReferences: ['source-who-handrub-poster-2009', 'source-guide-national-aes-2025'],
    },
  }],
  activityIds: [],
  glossaryTermIds: ['term-hand-hygiene', 'term-standard-precautions'],
  estimatedMinutes: 3,
  status: 'under_clinical_review' as const,
  contentCategory: 'clinical' as const,
  curriculumScope: 'supplementary' as const,
  review: {
    version: '0.1.0',
    sourceReferences: ['source-who-handrub-poster-2009', 'source-guide-national-aes-2025'],
  },
};

const immediateExposureResponseAnimation = {
  id: 'animation-immediate-exposure-response',
  definitionVersion: '0.1.0',
  title: localized(
    'Réponse immédiate après une exposition professionnelle',
    'Immediate response after occupational exposure',
    'الاستجابة الفورية بعد التعرض المهني',
  ),
  description: localized(
    'Concepts éducatifs neutres sur la reconnaissance de l’exposition, les soins immédiats selon le type d’exposition et l’orientation professionnelle rapide.',
    'Neutral educational concepts covering exposure recognition, immediate care by exposure type and prompt professional evaluation.',
    'مفاهيم تعليمية محايدة تتناول التعرف على التعرض، والرعاية الفورية حسب نوع التعرض، والتوجيه المهني السريع.',
  ),
  clinicalSensitivity: 'clinical_sensitive' as const,
  contentCategory: 'clinical' as const,
  status: 'under_clinical_review' as const,
  sourceReferenceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
  review: {
    version: '0.1.0',
    sourceReferences: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
  },
  scenes: [{
    id: 'immediate-exposure-recognize',
    assetReference: IMMEDIATE_EXPOSURE_RESPONSE_ASSET_REFERENCES.exposureRecognized,
    label: localized('1. Reconnaître l’exposition', '1. Recognize the exposure', '1. التعرف على التعرض'),
    explanation: localized(
      'Une piqûre ou blessure cutanée, une projection oculaire ou une exposition des muqueuses doit être reconnue immédiatement. Cette vue ne classe aucun risque.',
      'A needle or cutaneous injury, an eye splash or mucosal exposure should be recognized immediately. This view does not classify risk.',
      'يجب التعرف فوراً على الوخز أو الجرح الجلدي أو رش العين أو تعرض الأغشية المخاطية. ولا يصنف هذا المنظر أي خطر.',
    ),
    altText: localized(
      'Deux contextes sont visibles: une blessure cutanée marquée près d’un bras et une projection près d’un œil. Une pause neutre invite à passer à l’action immédiate.',
      'Two contexts are visible: a marked cutaneous injury near an arm and a splash near an eye. A neutral pause mark indicates the need to act immediately.',
      'يظهر سياقان: إصابة جلدية معلّمة قرب ذراع ورش قرب عين. علامة توقف محايدة تشير إلى ضرورة التصرف فوراً.',
    ),
    sourceReferenceIds: ['source-guide-national-aes-2025'],
    clinicalReviewStatus: 'pending' as const,
  }, {
    id: 'immediate-exposure-skin',
    assetReference: IMMEDIATE_EXPOSURE_RESPONSE_ASSET_REFERENCES.skinResponse,
    label: localized('2. Pour une exposition cutanée', '2. For skin or puncture exposure', '2. للتعرض الجلدي أو الوخز'),
    explanation: localized(
      'Pour une blessure cutanée ou percutanée, nettoyer avec de l’eau courante et du savon, puis rincer et sécher. Ne pas faire saigner la plaie. Le produit antiseptique local n’est pas défini ici.',
      'For cutaneous or puncture exposure, wash with running water and soap, then rinse and dry. Do not make the wound bleed. A local antiseptic product is not specified here.',
      'للتعرض الجلدي أو الوخز، اغسل بالماء الجاري والصابون، ثم اشطف وجفف. لا تعصر الجرح لإحداث النزف. ولا يُحدد هنا منتج مطهر محلي.',
    ),
    altText: localized(
    'Une blessure cutanée est montrée avant le nettoyage. Une main passe sous l’eau courante avec du savon; une forme neutre indique ensuite une surface séchée; un symbole barre toute tentative de comprimer ou faire saigner.',
    'A cutaneous injury is shown before washing. A hand receives running water and soap; a neutral form then indicates a dried surface; a crossed mark rejects squeezing or making the wound bleed.',
    'تُعرض إصابة جلدية قبل الغسل. تمر يد تحت الماء الجاري والصابون؛ ثم يشير شكل محايد إلى سطح جاف؛ وعلامة إبطال ترفض عصر الجرح أو محاولة إدمائه.',
    ),
    sourceReferenceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    clinicalReviewStatus: 'pending' as const,
  }, {
    id: 'immediate-exposure-eye-mucosal',
    assetReference: IMMEDIATE_EXPOSURE_RESPONSE_ASSET_REFERENCES.eyeMucosalResponse,
    label: localized('3. Pour l’œil ou les muqueuses', '3. For eye or mucosal exposure', '3. للعين أو الأغشية المخاطية'),
    explanation: localized(
      'Pour une exposition oculaire ou muqueuse, effectuer un rinçage abondant à l’eau ou au sérum physiologique selon les moyens disponibles. Aucun antiseptique oculaire n’est ajouté dans cette animation.',
      'For eye or mucosal exposure, rinse abundantly with water or saline when available. This animation adds no ocular or mucosal antiseptic.',
      'للتعرض للعين أو الأغشية المخاطية، اشطف بغزارة بالماء أو محلول ملحي حسب المتاح. ولا يضيف هذا الرسم مطهراً للعين أو الأغشية.',
    ),
    altText: localized(
      'Une projection vers l’œil précède un rinçage abondant à l’eau ou au sérum physiologique. Aucun produit antiseptique n’est représenté.',
      'A splash toward the eye precedes abundant rinsing with water or saline. No antiseptic product is depicted.',
      'سابقاً لرش نحو العين، يظهر شطف بغزارة بالماء أو محلول ملحي دون تمثيل أي مطهر.',
    ),
    sourceReferenceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    clinicalReviewStatus: 'pending' as const,
  }, {
    id: 'immediate-exposure-avoid-actions',
    assetReference: IMMEDIATE_EXPOSURE_RESPONSE_ASSET_REFERENCES.prohibitedActions,
    label: localized('4. Éviter les gestes contre-indiqués', '4. Avoid contraindicated actions', '4. تجنب التصرفات غير المناسبة'),
    explanation: localized(
      'Ne pas comprimer la plaie pour la faire saigner, ne pas aspirer ou sucer la blessure et ne pas appliquer de garrot. Ne pas utiliser de produit caustique.',
      'Do not squeeze the wound to make it bleed, do not suck or aspirate it and do not apply a tourniquet. Do not use caustic products.',
      'لا تعصر الجرح لإحداث النزف، ولا تمصّه أو تستنشفه، ولا تضَع رباطاً ضاغطاً. ولا تستخدم منتجاً كاوياً.',
    ),
    altText: localized(
      'Trois panneaux barrés représentent l’évitement de la compression pour saignement, de l’aspiration et de l’application d’un garrot.',
      'Three crossed panels show avoiding squeezing for bleeding, sucking or aspirating, and applying a tourniquet.',
      'ثلاثة ألواح مشطوبة توضح تجنب عصر الجرح لإحداث النزف، والامتصاص أو الاستنشاط، ووضع رباط ضاغط.',
    ),
    sourceReferenceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    clinicalReviewStatus: 'pending' as const,
  }, {
    id: 'immediate-exposure-professional-handoff',
    assetReference: IMMEDIATE_EXPOSURE_RESPONSE_ASSET_REFERENCES.professionalHandoff,
    label: localized('5. Consulter rapidement', '5. Seek prompt professional evaluation', '5. اطلب تقييماً مهنياً سريعاً'),
    explanation: localized(
      'Après les premiers soins, demander une évaluation professionnelle rapide. Cette animation ne pose aucun diagnostic, ne calcule aucun risque et ne choisit aucun traitement ou PEP.',
      'After immediate care, seek prompt professional evaluation. This animation makes no diagnosis, risk calculation or treatment/PEP decision.',
      'بعد الرعاية الفورية، اطلب تقييماً مهنياً سريعاً. لا يقدم هذا الرسم تشخيصاً ولا حساب خطر ولا قرار علاج أو وقاية بعد التعرض.',
    ),
    altText: localized(
      'Une exposition est reliée à une personne professionnelle de santé. Aucun médicament, test ou délai de suivi n’est représenté.',
      'An exposure connects to a healthcare professional. No drug, test or follow-up interval is depicted.',
      'يرتبط التعرض بمختص رعاية صحية. ولا يُعرض أي دواء أو اختبار أو موعد متابعة.',
    ),
    sourceReferenceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    clinicalReviewStatus: 'pending' as const,
  }],
};

const ppeDonningDoffingAnimation = {
  id: 'animation-ppe-donning-doffing-cdc-example-1',
  definitionVersion: '0.1.0',
  title: localized(
    'Repères visuels : habillage et retrait des EPI — exemple CDC 1',
    'Visual guide: PPE donning and removal — CDC example 1',
    'دليل بصري: ارتداء معدات الوقاية ونزعها — مثال CDC 1',
  ),
  description: localized(
    'Une illustration d’un ordre de mise en place et d’un exemple de retrait publiés par le CDC. Ce n’est ni un protocole tunisien ni une tenue universelle.',
    'An illustration of one CDC donning order and one removal example. It is neither Tunisian policy nor a universal PPE set.',
    'يوضح هذا التسلسل ترتيباً واحداً لارتداء معدات الوقاية ومثالاً واحداً لنزعها من CDC. ولا يمثل بروتوكولاً تونسياً أو مجموعة معدات عامة.',
  ),
  clinicalSensitivity: 'clinical_sensitive' as const,
  contentCategory: 'clinical' as const,
  status: 'under_clinical_review' as const,
  sourceReferenceIds: ['source-cdc-ppe-sequence', 'source-guide-national-aes-2025'],
  review: {
    version: '0.1.0',
    sourceReferences: ['source-cdc-ppe-sequence', 'source-guide-national-aes-2025'],
  },
  scenes: [{
    id: 'ppe-donning-gown',
    assetReference: PPE_DONNING_DOFFING_ASSET_REFERENCES.donningGown,
    label: localized('1. Enfiler la blouse', '1. Put on the gown', '1. ارتداء الرداء'),
    explanation: localized(
      'Le CDC indique de couvrir le torse du cou aux genoux et les bras jusqu’aux poignets, puis d’attacher la blouse derrière le cou et à la taille.',
      'CDC says to cover the torso from neck to knees and arms to wrists, then fasten the gown behind the neck and at the waist.',
      'يذكر CDC تغطية الجذع من الرقبة إلى الركبتين والذراعين حتى المعصمين، ثم ربط الرداء خلف الرقبة وعند الخصر.',
    ),
    altText: localized(
      'Les vues de face et de dos montrent une blouse longue couvrant le torse et les bras jusqu’aux poignets; des attaches sont visibles au cou et à la taille dans la vue arrière. Aucun geste de fermeture ni repère des genoux n’est montré.',
      'Front and back views show a long gown covering the torso and arms to the wrists; ties are visible at the neck and waist in the rear view. No fastening movement or knee landmarks are shown.',
      'يُظهر المنظران الأمامي والخلفي رداءً طويلاً يغطي الجذع والذراعين حتى المعصمين؛ وتظهر أربطة عند الرقبة والخصر في المنظر الخلفي. ولا تظهر حركة ربط أو علامات تحدد موضع الركبتين.',
    ),
    sourceReferenceIds: ['source-cdc-ppe-sequence'],
    clinicalReviewStatus: 'pending' as const,
  }, {
    id: 'ppe-donning-mask',
    assetReference: PPE_DONNING_DOFFING_ASSET_REFERENCES.donningMask,
    label: localized('2. Mettre le masque', '2. Put on the mask', '2. وضع الكمامة'),
    explanation: localized(
      'Cette scène montre le masque sur le nez et sous le menton, avec les attaches visibles vers l’arrière de la tête et du cou. Elle ne montre ni le geste de fixation ni un nœud.',
      'This scene shows the mask over the nose and below the chin, with ties visible toward the back of the head and neck. It does not show fastening or a knot.',
      'تُظهر هذه اللقطة الكمامة فوق الأنف وتحت الذقن، مع ظهور الأربطة ممتدة نحو خلف الرأس والرقبة. ولا تُظهر حركة تثبيتها أو عقدها.',
    ),
    altText: localized(
      'Le premier profil montre les extrémités libres des attaches derrière la tête; le second montre les bandes suivant l’arrière de la tête et du cou. Aucun geste de fixation ni nœud n’est représenté.',
      'The first profile shows free tie ends behind the head; the second shows the bands following the back of the head and neck. No fastening movement or knot is depicted.',
      'يُظهر المنظر الجانبي الأول أطراف الأربطة حرة خلف الرأس؛ ويُظهر الثاني امتداد الأربطة بمحاذاة خلف الرأس والرقبة. لا تظهر حركة تثبيت أو عقدة.',
    ),
    sourceReferenceIds: ['source-cdc-ppe-sequence'],
    clinicalReviewStatus: 'pending' as const,
  }, {
    id: 'ppe-donning-eye-protection',
    assetReference: PPE_DONNING_DOFFING_ASSET_REFERENCES.donningEyeProtection,
    label: localized('3. Ajuster les lunettes de protection', '3. Fit the goggles', '3. ضبط النظارات الواقية'),
    explanation: localized(
      'Le poster propose des lunettes ou un écran facial. Les deux vues montrent les lunettes sous le visage, puis sur les yeux, avec les mains au contact des extrémités latérales dans la seconde vue; le mouvement de réglage n’est pas animé.',
      'The poster lists goggles or a face shield. The two views show goggles below the face, then over the eyes, with hands contacting the outer side-arm ends in the second view; the adjustment movement is not animated.',
      'يذكر الملصق النظارات الواقية أو واقي الوجه. يُظهر المنظران النظارات أسفل الوجه ثم فوق العينين، مع ملامسة اليدين لطرفي الذراعين الجانبيين في المنظر الثاني؛ ولا تُعرض حركة الضبط.',
    ),
    altText: localized(
      'Deux visages de face montrent les lunettes sous le visage puis sur les yeux; dans la seconde vue, les mains touchent les extrémités extérieures des branches.',
      'Two front-facing views show goggles below the face and then over the eyes; in the second view, hands touch the outer ends of the side arms.',
      'يُظهر منظران أماميان النظارات أسفل الوجه ثم فوق العينين؛ وفي المنظر الثاني تلامس اليدان الطرفين الخارجيين للذراعين الجانبيين.',
    ),
    sourceReferenceIds: ['source-cdc-ppe-sequence'],
    clinicalReviewStatus: 'pending' as const,
  }, {
    id: 'ppe-donning-gloves',
    assetReference: PPE_DONNING_DOFFING_ASSET_REFERENCES.donningGloves,
    label: localized('4. Enfiler les gants', '4. Put on the gloves', '4. ارتداء القفازات'),
    explanation: localized(
      'Le CDC indique que les gants couvrent les poignets de la blouse. Une vue montre une main gantée au-dessus de la manche; l’autre montre une main qui tire le bord du gant par-dessus une manche claire.',
      'CDC says gloves should cover the gown wrists. One view shows a gloved hand over the sleeve; the other shows a hand pulling the glove cuff over a light-colored sleeve.',
      'يذكر CDC أن القفازات تغطي معصمي الرداء. يُظهر أحد المنظرين يداً مرتدية قفازاً فوق الكم، ويُظهر الآخر يداً تسحب طرف القفاز فوق كم فاتح اللون.',
    ),
    altText: localized(
      'Deux gros plans montrent une main gantée et une main tirant le bord du gant au-dessus d’une manche claire.',
      'Two close views show a gloved hand and a hand pulling the glove cuff over a light-colored sleeve.',
      'تُظهر لقطتان مقرّبتان يداً مرتدية قفازاً ويداً تسحب طرف القفاز فوق كم فاتح اللون.',
    ),
    sourceReferenceIds: ['source-cdc-ppe-sequence'],
    clinicalReviewStatus: 'pending' as const,
  }, {
    id: 'ppe-doffing-first-glove',
    assetReference: PPE_DONNING_DOFFING_ASSET_REFERENCES.doffingFirstGlove,
    label: localized('5. Retirer le premier gant', '5. Remove the first glove', '5. نزع القفاز الأول'),
    explanation: localized(
      'Dans cet exemple, l’extérieur des gants est considéré contaminé. Les vues montrent la prise de la paume du gant opposé, puis la main libérée; le mouvement de retrait lui-même n’est pas animé.',
      'In this example, glove exteriors are considered contaminated. The views show a grasp on the opposite glove palm, then the bare hand; the peeling movement itself is not animated.',
      'في هذا المثال، يُعد السطح الخارجي للقفازات ملوثاً. تُظهر المناظر الإمساك براحة القفاز المقابل ثم اليد بعد تحررها؛ ولا تُعرض حركة النزع نفسها.',
    ),
    altText: localized(
      'Le premier panneau montre une main gantée saisissant la paume de l’autre gant; le suivant montre la main libérée et le gant retiré tenu par l’autre main gantée.',
      'The first panel shows a gloved hand grasping the palm of the other glove; the next shows the bare hand and the removed glove held by the other gloved hand.',
      'يُظهر اللوح الأول يداً مرتدية قفازاً تمسك براحة القفاز الآخر؛ ويُظهر التالي اليد العارية والقفاز المنزوع ممسوكاً باليد الأخرى التي ما زالت مرتدية قفازاً.',
    ),
    sourceReferenceIds: ['source-cdc-ppe-sequence'],
    clinicalReviewStatus: 'pending' as const,
  }, {
    id: 'ppe-doffing-second-glove',
    assetReference: PPE_DONNING_DOFFING_ASSET_REFERENCES.doffingSecondGlove,
    label: localized('6. Retirer le second gant', '6. Remove the second glove', '6. نزع القفاز الثاني'),
    explanation: localized(
      'Le CDC décrit le retrait du gant restant en glissant les doigts nus sous son poignet puis en le retournant par-dessus le premier gant. Les vues fixes montrent les doigts sous le bord et les gants réunis, sans animer le retournement.',
      'CDC describes removing the remaining glove by sliding bare fingers under its cuff and turning it over the first glove. The still views show fingers under the edge and the gloves together, without animating the turning.',
      'يصف CDC نزع القفاز المتبقي بإدخال الأصابع العارية تحت طرفه ثم قلبه فوق القفاز الأول. تُظهر اللقطات الثابتة الأصابع تحت الطرف والقفازين معاً، دون عرض حركة القلب.',
    ),
    altText: localized(
      'Le premier panneau montre les doigts nus sous le bord du gant restant; le suivant montre la main nue et les deux gants réunis, sans montrer clairement leur retournement.',
      'The first panel shows bare fingers beneath the remaining glove cuff; the next shows the bare hand and both gloves together, without clearly showing their inversion.',
      'يُظهر اللوح الأول أصابع عارية تحت طرف القفاز المتبقي؛ ويُظهر التالي اليد العارية والقفازين معاً، دون إظهار قلبهما بوضوح.',
    ),
    sourceReferenceIds: ['source-cdc-ppe-sequence'],
    clinicalReviewStatus: 'pending' as const,
  }, {
    id: 'ppe-doffing-eye-protection',
    assetReference: PPE_DONNING_DOFFING_ASSET_REFERENCES.doffingEyeProtection,
    label: localized('7. Retirer la protection oculaire', '7. Remove eye protection', '7. نزع واقي العينين'),
    explanation: localized(
      'Le CDC indique de retirer la protection par l’arrière sans toucher sa face avant. Les vues fixes montrent les doigts au niveau de l’extrémité arrière d’une branche, puis les lunettes relevées; le mouvement n’est pas animé.',
      'CDC directs removal from the back without touching the front. The still views show fingers at the rear end of a side arm, then the goggles raised; the movement is not animated.',
      'يوجه CDC إلى نزع الواقي من الخلف دون لمس واجهته. تُظهر اللقطات الثابتة الأصابع عند الطرف الخلفي لأحد الذراعين الجانبيين ثم النظارات مرفوعة؛ ولا تُعرض الحركة.',
    ),
    altText: localized(
      'Deux profils montrent les lunettes sur les yeux puis relevées. Dans chaque vue, une main rejoint l’extrémité arrière d’une branche sans recouvrir les verres; les hachures distinguent la face avant.',
      'Two profiles show goggles over the eyes and then raised. In each view, a hand reaches the rear end of a side arm without covering the lenses; hatching distinguishes the front surface.',
      'يُظهر منظران جانبيان النظارات فوق العينين ثم مرفوعة. تصل اليد في كل منظر إلى الطرف الخلفي لأحد الذراعين الجانبيين دون تغطية العدسات؛ وتُميز الخطوط سطحها الأمامي.',
    ),
    sourceReferenceIds: ['source-cdc-ppe-sequence'],
    clinicalReviewStatus: 'pending' as const,
  }, {
    id: 'ppe-doffing-gown',
    assetReference: PPE_DONNING_DOFFING_ASSET_REFERENCES.doffingGown,
    label: localized('8. Retirer la blouse', '8. Remove the gown', '8. نزع الرداء'),
    explanation: localized(
      'Le CDC indique de détacher la blouse, de ne toucher que sa face intérieure et de la retourner en la roulant en paquet. Les panneaux fixes montrent des mains sur la face intérieure, le vêtement écarté du torse, puis une forme compacte; ils n’animent pas le retournement.',
      'CDC says to unfasten the gown, touch only its inside, and turn it inside out while rolling it into a bundle. The still panels show hands on the inside, the garment held away from the torso, then a compact form; they do not animate the turning.',
      'يذكر CDC فك الرداء ولمس سطحه الداخلي فقط وقلبه إلى الداخل مع لفه في حزمة. تُظهر اللوحات الثابتة اليدين على السطح الداخلي والرداء بعيداً عن الجذع ثم شكلاً مضغوطاً؛ ولا تعرض حركة القلب.',
    ),
    altText: localized(
      'Trois panneaux montrent le dos de la blouse avec les attaches relâchées; deux mains au contact des faces intérieures claires d’un vêtement écarté du torse; puis une forme compacte tenue sur les côtés. Le retournement n’est pas animé.',
      'Three panels show the gown back with ties released; two hands contacting the light inner surfaces of a garment held away from the torso; then a compact form held at its sides. The turning motion is not animated.',
      'تُظهر ثلاثة ألواح ظهر الرداء مع إرخاء الأربطة؛ ويدين تلامسان السطحين الداخليين الفاتحين لرداء بعيد عن الجذع؛ ثم شكلاً مضغوطاً ممسوكاً من جانبيه. لا تُعرض حركة القلب.',
    ),
    sourceReferenceIds: ['source-cdc-ppe-sequence'],
    clinicalReviewStatus: 'pending' as const,
  }, {
    id: 'ppe-doffing-mask',
    assetReference: PPE_DONNING_DOFFING_ASSET_REFERENCES.doffingMask,
    label: localized('9. Retirer le masque', '9. Remove the mask', '9. نزع الكمامة'),
    explanation: localized(
      'Le poster indique de retirer le masque par ses attaches, d’abord celle du bas puis celle du haut, sans toucher le devant. Les vues fixes montrent une main au niveau de chaque attache dans cet ordre; le mouvement de retrait n’est pas animé.',
      'The poster directs removal by the ties, lower first and then upper, without touching the front. The still views show a hand at each tie in that order; the removal movement is not animated.',
      'يوجه الملصق إلى نزع الكمامة من الأربطة، السفلية أولاً ثم العلوية، دون لمس الجزء الأمامي. تُظهر اللقطات الثابتة يداً عند كل رباط بهذا الترتيب؛ ولا تُعرض حركة النزع.',
    ),
    altText: localized(
      'Trois profils montrent une main au niveau de l’attache inférieure relâchée, puis une main au niveau de l’attache supérieure relâchée, puis le visage sans masque. Aucun contact avec le devant du masque n’est dessiné.',
      'Three profiles show a hand at the released lower tie, then a hand at the released upper tie, then the face without a mask. No contact with the mask front is drawn.',
      'تُظهر ثلاثة مناظر جانبية يداً عند الرباط السفلي المحرر، ثم يداً عند الرباط العلوي المحرر، ثم الوجه دون كمامة. لا يُرسم أي تماس مع الجزء الأمامي للكمامة.',
    ),
    sourceReferenceIds: ['source-cdc-ppe-sequence'],
    clinicalReviewStatus: 'pending' as const,
  }, {
    id: 'ppe-doffing-hand-hygiene',
    assetReference: PPE_DONNING_DOFFING_ASSET_REFERENCES.doffingHandHygiene,
    label: localized('10. Hygiène des mains après le retrait', '10. Hand hygiene after removal', '10. نظافة اليدين بعد النزع'),
    explanation: localized(
      'Le CDC indique de réaliser l’hygiène des mains immédiatement après le retrait de tout l’EPI. Le produit et la méthode ne sont pas définis ici.',
      'CDC says to perform hand hygiene immediately after all PPE is removed. This animation does not specify a product or method.',
      'يذكر CDC إجراء نظافة اليدين فور نزع جميع معدات الوقاية. ولا يحدد هذا التسلسل منتجاً أو طريقة.',
    ),
    altText: localized(
      'La personne apparaît sans l’EPI représenté et les mains séparées; aucun geste d’hygiène des mains ni équipement de lavage n’est montré.',
      'The person appears without the depicted PPE and with hands apart; no hand-hygiene action or washing equipment is shown.',
      'يظهر الشخص دون معدات الوقاية المعروضة ويداه متباعدتان؛ ولا تظهر حركة لنظافة اليدين أو أدوات للغسل.',
    ),
    sourceReferenceIds: ['source-cdc-ppe-sequence'],
    clinicalReviewStatus: 'pending' as const,
  }],
};

const immediateExposureResponseLesson = {
  id: 'lesson-immediate-exposure-response',
  moduleId: 'module-react-immediately',
  status: 'under_clinical_review' as const,
  contentCategory: 'clinical' as const,
  curriculumScope: 'supplementary' as const,
  estimatedMinutes: 3,
  review: {
    version: '0.1.0',
    sourceReferences: [
      'source-guide-national-aes-2025',
      'source-who-post-exposure-prophylaxis-2024',
    ],
  },
  activityIds: [],
  glossaryTermIds: [
    'term-first-aid',
    'term-percutaneous',
    'term-mucocutaneous',
    'term-consultation',
  ],
  title: localized(
    'Réagir immédiatement après une exposition',
    'React immediately after exposure',
    'التصرف فوراً بعد التعرض',
  ),
  learningObjectives: [],
  objectiveIds: ['objective-immediate-exposure-response'],
  sections: [{
    id: 'lesson-immediate-exposure-objective',
    type: 'learning_objective' as const,
    objectiveId: 'objective-immediate-exposure-response',
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    },
  }, {
    id: 'lesson-immediate-exposure-animation',
    type: 'educational_animation' as const,
    animationId: 'animation-immediate-exposure-response',
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    },
  }, {
    id: 'lesson-immediate-exposure-boundary',
    type: 'warning' as const,
    body: localized(
      'Cette séquence est éducative et ne remplace pas une procédure approuvée du service. Elle ne définit ni antiseptique, ni durée de rinçage, ni PEP, ni calendrier de suivi.',
      'This sequence is educational and does not replace an approved facility procedure. It defines no antiseptic, rinse duration, PEP decision or follow-up schedule.',
      'هذا التسلسل تعليمي ولا يحل محل إجراء معتمد في المؤسسة. ولا يحدد مطهراً ولا مدة شطف ولا قرار وقاية بعد التعرض ولا جدول متابعة.',
    ),
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    },
  }, {
    id: 'lesson-immediate-exposure-sources',
    type: 'reference_card' as const,
    sourceReferenceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    body: localized(
      'Guide National AES 2025, p. 13: nettoyage cutané, rinçage muqueux/oculaire et action rapide. OMS, « Guidelines for HIV post-exposure prophylaxis », 22 juillet 2024: premiers soins généraux, évitement des agents caustiques et évaluation rapide.',
      'National AES Guide 2025, p. 13: cutaneous cleaning, mucosal/ocular rinsing and rapid action. WHO, “Guidelines for HIV post-exposure prophylaxis,” 22 July 2024: general first aid, avoiding caustic agents and prompt evaluation.',
      'الدليل الوطني لحوادث التعرض للدم 2025، ص. 13: التنظيف الجلدي وشطف العين والأغشية المخاطية والتصرف السريع. منظمة الصحة العالمية، «Guidelines for HIV post-exposure prophylaxis»، 22 يوليو 2024: الإسعاف الأولي العام وتجنب المواد الكاوية والتقييم السريع.',
    ),
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    },
  }],
};

const p14BranchingScenarioLesson = {
  id: 'lesson-p14-reporting-and-prevention-scenario',
  moduleId: 'module-react-immediately',
  status: 'under_clinical_review' as const,
  contentCategory: 'clinical' as const,
  curriculumScope: 'supplementary' as const,
  estimatedMinutes: 4,
  review: {
    version: '0.2.0',
    sourceReferences: ['source-guide-national-aes-2025'],
  },
  activityIds: ['activity-p14-workplace-exposure-scenario'],
  glossaryTermIds: [
    'term-aes',
    'term-first-aid',
    'term-declaration',
    'term-consultation',
  ],
  title: localized(
    'Réagir à une situation d’exposition fictive',
    'Respond to a fictional exposure situation',
    'التصرف في حالة تعرض افتراضية',
  ),
  learningObjectives: [],
  objectiveIds: ['objective-p14-branching-exposure-response'],
  sections: [{
    id: 'lesson-p14-scenario-objective',
    type: 'learning_objective' as const,
    objectiveId: 'objective-p14-branching-exposure-response',
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'lesson-p14-scenario-boundary',
    type: 'warning' as const,
    body: localized(
      'Ce scénario est fictif et pédagogique. Il ne diagnostique pas une exposition, ne calcule aucun risque, ne choisit aucun traitement ni PEP et ne remplace pas l’évaluation professionnelle.',
      'This scenario is fictional and educational. It does not diagnose an exposure, calculate risk, choose treatment or PEP, or replace professional evaluation.',
      'هذا السيناريو افتراضي وتعليمي. ولا يشخص التعرض ولا يحسب خطرًا ولا يختار علاجاً أو وقاية بعد التعرض ولا يحل محل التقييم المهني.',
    ),
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'lesson-p14-scenario-source',
    type: 'reference_card' as const,
    sourceReferenceIds: ['source-guide-national-aes-2025'],
    body: localized(
      'Guide National AES 2025, p. 13: premiers soins locaux, gestes à proscrire et signalement au médecin du travail ou au médecin référent.',
      'National AES Guide 2025, p. 13: immediate local care, actions to avoid and notification to the occupational-health physician or referring physician.',
      'الدليل الوطني لحوادث التعرض للدم 2025، ص. 13: الرعاية المحلية الفورية والأفعال الواجب تجنبها والإبلاغ للطبيب المهني أو الطبيب المرجع.',
    ),
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }],
};

const ppeDonningDoffingLesson = {
  id: 'lesson-ppe-donning-doffing-cdc-example-1',
  moduleId: 'module-prevent-aes',
  title: localized(
    'Repérer un exemple d’habillage et de retrait des EPI',
    'Recognize one example of PPE donning and removal',
    'التعرّف على مثال لارتداء معدات الوقاية ونزعها',
  ),
  learningObjectives: [],
  objectiveIds: ['objective-ppe-donning-doffing-cdc-example-1'],
  sections: [{
    id: 'lesson-ppe-donning-doffing-objective',
    type: 'learning_objective' as const,
    objectiveId: 'objective-ppe-donning-doffing-cdc-example-1',
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.1.0',
      sourceReferences: ['source-cdc-ppe-sequence'],
    },
  }, {
    id: 'lesson-ppe-donning-doffing-scope',
    type: 'explanatory_text' as const,
    title: localized('Portée et limites', 'Scope and limits', 'النطاق والحدود'),
    body: localized(
      'Le CDC précise que l’EPI varie selon le niveau de précaution et que la procédure doit correspondre à l’équipement utilisé. Cette séquence montre uniquement son ordre d’habillage puis son exemple 1 de retrait, avec masque non respiratoire et lunettes. Elle n’est pas une politique tunisienne ni un équipement universel. Le retrait d’un respirateur, les soins des équipements et leur élimination ne sont pas illustrés; suivre les procédures locales approuvées.',
      'CDC says PPE varies with the required precautions and the procedure must match the equipment used. This sequence shows only its donning order and removal Example 1, using a non-respirator mask and goggles. It is not Tunisian policy or a universal PPE set. Respirator removal, equipment reprocessing and disposal are not illustrated; follow approved local procedures.',
      'يوضح CDC أن معدات الوقاية تختلف بحسب مستوى الاحتياطات، وأن الإجراء يجب أن يلائم المعدات المستخدمة. يعرض هذا التسلسل ترتيب الارتداء ومثال النزع 1 فقط، باستخدام كمامة لا جهاز تنفس ونظارات واقية. ولا يمثل سياسة تونسية أو مجموعة معدات عامة. ولا يوضح نزع جهاز التنفس أو معالجة المعدات أو التخلص منها؛ وتُتبع الإجراءات المحلية المعتمدة.',
    ),
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.1.0',
      sourceReferences: ['source-cdc-ppe-sequence', 'source-guide-national-aes-2025'],
    },
  }, {
    id: 'lesson-ppe-donning-doffing-animation',
    type: 'educational_animation' as const,
    animationId: 'animation-ppe-donning-doffing-cdc-example-1',
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.1.0',
      sourceReferences: ['source-cdc-ppe-sequence'],
    },
  }, {
    id: 'lesson-ppe-donning-doffing-hand-contact-boundary',
    type: 'warning' as const,
    body: localized(
      'Le CDC recommande une hygiène des mains entre les étapes si les mains sont contaminées. Cette contingence et les décisions de retrait, retraitement ou élimination selon le matériel local ne sont pas animées. Cette illustration ne certifie pas une capacité pratique.',
      'CDC calls for hand hygiene between steps if hands become contaminated. That contingency and equipment-specific removal, reprocessing or disposal decisions are not animated. Viewing this illustration does not certify practical ability.',
      'يدعو CDC إلى نظافة اليدين بين الخطوات إذا تلوثت اليدان. ولا يعرض هذا التسلسل هذه الحالة أو قرارات النزع أو إعادة المعالجة أو التخلص المرتبطة بالمعدات المحلية. ولا يثبت عرض الرسم القدرة العملية.',
    ),
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.1.0',
      sourceReferences: ['source-cdc-ppe-sequence', 'source-guide-national-aes-2025'],
    },
  }, {
    id: 'lesson-ppe-donning-doffing-sources',
    type: 'reference_card' as const,
    sourceReferenceIds: ['source-cdc-ppe-sequence', 'source-guide-national-aes-2025'],
    body: localized(
      'CDC, « Sequence for Putting On and Removing Personal Protective Equipment (PPE) », pages 1–2, ordre d’habillage et exemple 1 de retrait. Le Guide National AES 2025, p. 22, §8.3, cite des protections adaptées à l’activité sans définir cet ordre.',
      'CDC, “Sequence for Putting On and Removing Personal Protective Equipment (PPE),” pages 1–2, donning order and removal Example 1. The National AES Guide 2025, p. 22, §8.3, gives activity-matched PPE examples but does not define this order.',
      'CDC، «Sequence for Putting On and Removing Personal Protective Equipment (PPE)»، الصفحتان 1 و2، ترتيب الارتداء ومثال النزع 1. ويورد دليل AES الوطني 2025، ص. 22، §8.3، أمثلة لمعدات تلائم النشاط ولا يحدد هذا الترتيب.',
    ),
    status: 'under_clinical_review' as const,
    contentCategory: 'clinical' as const,
    review: {
      version: '0.1.0',
      sourceReferences: ['source-cdc-ppe-sequence', 'source-guide-national-aes-2025'],
    },
  }],
  activityIds: [],
  glossaryTermIds: ['term-ppe', 'term-standard-precautions', 'term-hand-hygiene'],
  estimatedMinutes: 5,
  status: 'under_clinical_review' as const,
  contentCategory: 'clinical' as const,
  curriculumScope: 'supplementary' as const,
  review: {
    version: '0.1.0',
    sourceReferences: ['source-cdc-ppe-sequence', 'source-guide-national-aes-2025'],
  },
};

export const ACADEMY_MODULES: AcademyModule[] = [
  {
    id: ACADEMY_MODULE_IDS[0],
    title: localized('Comprendre les AES', 'Understanding blood exposure incidents', 'فهم حوادث التعرض للدم'),
    description: localized(
      'Identifier une exposition au sang, distinguer les situations concernées et comprendre les notions fondamentales.',
      'Identify a blood exposure, distinguish relevant situations and understand the basic concepts.',
      'التعرّف إلى التعرض للدم وتمييز الحالات ذات الصلة وفهم المفاهيم الأساسية.',
    ),
    learningObjectives: [],
    objectiveIds: [
      'objective-aes-definition',
      'objective-aes-routes',
      'objective-aes-fluids',
      'objective-aes-factual-reporting',
    ],
    lessonIds: [
      'lesson-aes-definition',
      'lesson-aes-routes-categories',
      'lesson-aes-fluids-and-risk',
      'lesson-aes-exposure-and-reporting',
    ],
    plannedLessonIds: [],
    status: 'draft',
  },
  {
    id: ACADEMY_MODULE_IDS[1],
    title: localized('Réagir immédiatement', 'Respond immediately', 'التصرف فوراً'),
    description: localized(
      'Comprendre pourquoi les voies d’exposition nécessitent une distinction professionnelle sans remplacer l’évaluation clinique.',
      'Understand why exposure routes require professional distinction without replacing clinical evaluation.',
      'فهم لماذا تتطلب مسارات التعرض تمييزاً مهنياً دون استبدال التقييم السريري.',
    ),
    learningObjectives: [],
    objectiveIds: [
      'objective-exposure-route-boundary',
      'objective-skin-percutaneous-wash',
      'objective-prohibited-gestures',
    ],
    lessonIds: [
      'lesson-immediate-response-boundary',
      `${ACADEMY_MODULE_IDS[1]}-lesson-02`,
      `${ACADEMY_MODULE_IDS[1]}-lesson-03`,
      `${ACADEMY_MODULE_IDS[1]}-lesson-04`,
    ],
    plannedLessonIds: [
      `${ACADEMY_MODULE_IDS[1]}-lesson-03`,
    ],
    status: 'draft',
  },
  {
    id: ACADEMY_MODULE_IDS[2],
    title: localized('Consulter sans délai', 'Seek medical consultation promptly', 'طلب الاستشارة الطبية دون تأخير'),
    description: localized(
      'Comprendre le rôle de l’évaluation professionnelle et distinguer les faits de la décision clinique.',
      'Understand professional evaluation and distinguish facts from clinical decision-making.',
      'فهم دور التقييم المهني وتمييز الوقائع عن القرار السريري.',
    ),
    learningObjectives: [],
    objectiveIds: ['objective-professional-consultation-boundary'],
    lessonIds: [
      'lesson-professional-consultation-boundary',
      `${ACADEMY_MODULE_IDS[2]}-lesson-02`,
      `${ACADEMY_MODULE_IDS[2]}-lesson-03`,
      `${ACADEMY_MODULE_IDS[2]}-lesson-04`,
    ],
    plannedLessonIds: [
      `${ACADEMY_MODULE_IDS[2]}-lesson-02`,
      `${ACADEMY_MODULE_IDS[2]}-lesson-03`,
      `${ACADEMY_MODULE_IDS[2]}-lesson-04`,
    ],
    status: 'draft',
  },
  {
    id: ACADEMY_MODULE_IDS[3],
    title: localized('Comprendre le suivi', 'Understand follow-up', 'فهم المتابعة'),
    description: localized(
      'Comprendre la continuité professionnelle du suivi sans définir soi-même les rendez-vous ou les examens.',
      'Understand professional follow-up continuity without defining appointments or tests independently.',
      'فهم الاستمرار المهني في المتابعة دون تحديد المواعيد أو الفحوصات بصورة مستقلة.',
    ),
    learningObjectives: [],
    objectiveIds: ['objective-professional-follow-up-boundary'],
    lessonIds: [
      'lesson-professional-follow-up-boundary',
      `${ACADEMY_MODULE_IDS[3]}-lesson-02`,
      `${ACADEMY_MODULE_IDS[3]}-lesson-03`,
      `${ACADEMY_MODULE_IDS[3]}-lesson-04`,
    ],
    plannedLessonIds: [],
    status: 'draft',
  },
  {
    id: ACADEMY_MODULE_IDS[4],
    title: localized('Prévenir les AES', 'Prevent blood exposure incidents', 'الوقاية من حوادث التعرض للدم'),
    description: localized(
      'Étudier la collaboration entre métiers et la connaissance des circonstances AES comme repères de prévention, sans conclure à une procédure locale.',
      'Explore cross-role collaboration and knowledge of AES circumstances as prevention points, without inferring a local procedure.',
      'استكشاف التعاون بين المهن ومعرفة ظروف التعرض للدم كمبادئ للوقاية، دون استنتاج إجراء محلي.',
    ),
    learningObjectives: [],
    objectiveIds: [
      'objective-system-level-prevention',
      'objective-standard-precautions',
      'objective-sharps-workspace',
    ],
    lessonIds: [
      'lesson-prevention-system-safety',
      'lesson-prevention-standard-precautions',
      'lesson-prevention-sharps-workspace',
    ],
    plannedLessonIds: [],
    status: 'draft',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-who-handrub-poster-2009', 'source-guide-national-aes-2025'],
    },
  },
];

export const BUNDLED_ACADEMY_CONTENT: AcademyContentPack = {
  id: 'sanad-academy',
  version: '1.0.0',
  supportedLocales: ['fr', 'ar'],
  modules: ACADEMY_MODULES,
  lessons: [{
    id: 'lesson-active-retrieval',
    moduleId: 'module-understand-aes',
    title: localized(
      'Se rappeler avant de relire',
      'Retrieve before rereading',
      'الاستدعاء قبل إعادة القراءة',
    ),
    learningObjectives: [],
    objectiveIds: ['objective-active-retrieval'],
    sections: [
      {
        id: 'lesson-active-retrieval-objective',
        type: 'learning_objective',
        objectiveId: 'objective-active-retrieval',
        status: 'under_clinical_review',
        contentCategory: 'educational',
        review: {
          version: '1.0.0',
          publicationEvidence: educationalEvidence(),
        },
      },
      {
        id: 'lesson-active-retrieval-explanation',
        type: 'explanatory_text',
        title: localized('Récupérer puis vérifier', 'Retrieve, then verify', 'استدعِ ثم تحقّق'),
        body: localized(
          'Avant de relire une idée, fermez la ressource et tentez de la formuler avec vos propres mots. Vérifiez ensuite les détails et corrigez uniquement les écarts utiles.',
          'Before rereading an idea, close the resource and try to state it in your own words. Then verify the details and correct only the useful gaps.',
          'قبل إعادة قراءة فكرة، أغلق المورد وحاول صياغتها بكلماتك، ثم تحقق من التفاصيل وصحح الفجوات المفيدة فقط.',
        ),
        status: 'under_clinical_review',
        contentCategory: 'educational',
        review: {
          version: '1.0.0',
          sourceReferences: ['source-roediger-butler-2011'],
          publicationEvidence: educationalEvidence(),
        },
      },
      {
        id: 'lesson-active-retrieval-example',
        type: 'comparison',
        items: [
          {
            id: 'passive-example',
            label: localized('Lecture passive', 'Passive rereading', 'قراءة سلبية'),
            body: localized(
              'Relire plusieurs fois sans formuler l’idée.',
              'Rereading repeatedly without stating the idea.',
              'إعادة القراءة عدة مرات دون صياغة الفكرة.',
            ),
          },
          {
            id: 'active-example',
            label: localized('Récupération active', 'Active retrieval', 'استدعاء نشط'),
            body: localized(
              'Formuler l’idée de mémoire, puis comparer avec la ressource.',
              'State the idea from memory, then compare it with the resource.',
              'صياغة الفكرة من الذاكرة ثم مقارنتها بالمورد.',
            ),
          },
        ],
        status: 'under_clinical_review',
        contentCategory: 'educational',
        review: {
          version: '1.0.0',
          publicationEvidence: educationalEvidence(),
        },
      },
      {
        id: 'lesson-active-retrieval-source',
        type: 'reference_card',
        sourceReferenceIds: ['source-roediger-butler-2011'],
        body: localized(
          'Cette courte activité illustre la récupération active décrite dans la littérature sur l’apprentissage.',
          'This short activity illustrates active retrieval described in the learning literature.',
          'يوضح هذا النشاط القصير الاستدعاء النشط الموصوف في أدبيات التعلّم.',
        ),
        status: 'under_clinical_review',
        contentCategory: 'educational',
        review: {
          version: '1.0.0',
          sourceReferences: ['source-roediger-butler-2011'],
          publicationEvidence: educationalEvidence(),
        },
      },
    ],
    activityIds: ['activity-active-retrieval'],
    glossaryTermIds: [],
    estimatedMinutes: 3,
    status: 'under_clinical_review',
    contentCategory: 'educational',
    curriculumScope: 'supplementary',
    review: {
      version: '1.0.0',
      sourceReferences: ['source-roediger-butler-2011'],
      publicationEvidence: educationalEvidence(),
    },
  }, {
    id: 'lesson-active-retrieval-v1-1',
    moduleId: 'module-understand-aes',
    title: localized(
      'Se rappeler avant de relire — révision en attente',
      'Retrieve before rereading — revision pending',
      'الاستدعاء قبل إعادة القراءة — مراجعة قيد الانتظار',
    ),
    learningObjectives: [],
    objectiveIds: ['objective-active-retrieval-v1-1'],
    sections: [{
      id: 'lesson-active-retrieval-v1-1-initial-recall',
      type: 'reflection_prompt',
      prompt: localized(
        'Avant de poursuivre, essayez de rappeler sans relire : comment vérifier si vous pouvez expliquer une idée sans regarder la ressource ? Gardez votre réponse en tête ; rien n’est enregistré.',
        'Before continuing, try to recall without rereading: how could you check whether you can explain an idea without looking at the source? Keep your answer in mind; nothing is recorded.',
        'قبل المتابعة، حاول أن تتذكر دون إعادة القراءة: كيف تتحقق من قدرتك على شرح فكرة دون النظر إلى المصدر؟ احتفظ بإجابتك في ذهنك؛ لا يتم تسجيل أي شيء.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.1.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-1-objective',
      type: 'learning_objective',
      objectiveId: 'objective-active-retrieval-v1-1',
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.1.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-1-explanation',
      type: 'explanatory_text',
      title: localized('Rappeler, vérifier, corriger', 'Recall, check, correct', 'تذكّر، تحقّق، صحّح'),
      body: localized(
        'La récupération active consiste à essayer de retrouver une idée en mémoire avant de consulter à nouveau la ressource. Comparez ensuite votre formulation à la source et corrigez les écarts utiles. Cette activité illustre une stratégie d’étude ; elle ne garantit pas un résultat et n’évalue pas une compétence clinique.',
        'Active retrieval means trying to bring an idea to mind before consulting the source again. Then compare your wording with the source and correct useful gaps. This activity illustrates a study strategy; it does not guarantee an outcome or assess clinical competence.',
        'يعني الاستدعاء النشط محاولة استحضار فكرة من الذاكرة قبل الرجوع إلى المصدر. ثم قارن صياغتك بالمصدر وصحح الفجوات المفيدة. يوضح هذا النشاط استراتيجية للدراسة؛ ولا يضمن نتيجة ولا يقيّم كفاءة سريرية.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.1.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-1-worked-example',
      type: 'explanatory_text',
      title: localized('Exemple guidé, fictif et non clinique', 'Fictional, non-clinical worked example', 'مثال توضيحي افتراضي وغير سريري'),
      body: localized(
        'Un horaire fictif indique qu’une bibliothèque ouvre à 9 h et ferme à 17 h. Une personne relit plusieurs fois la ligne en la gardant sous les yeux. Une autre ferme la page, essaie de rappeler les deux heures, puis rouvre la source pour vérifier et corriger sa réponse. La différence illustrée est la tentative de rappel avant la vérification.',
        'A fictional schedule says a library opens at 9 and closes at 5. One learner rereads the line several times while it remains visible. Another closes the page, tries to recall both times, then reopens the source to check and correct the response. The illustrated difference is the retrieval attempt before checking.',
        'يذكر جدول افتراضي أن مكتبة تفتح الساعة 9 وتغلق الساعة 5. يعيد شخص قراءة السطر عدة مرات وهو ظاهر أمامه. ويغلق شخص آخر الصفحة ويحاول تذكر الوقتين، ثم يعيد فتح المصدر للتحقق وتصحيح إجابته. والفرق الموضح هو محاولة الاستدعاء قبل التحقق.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.1.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-1-source',
      type: 'reference_card',
      sourceReferenceIds: ['source-roediger-butler-2011'],
      body: localized(
        'La source étaye l’illustration d’une stratégie de récupération ; elle ne permet pas de promettre un effet identique pour chaque personne ni une compétence clinique.',
        'The source supports illustrating a retrieval strategy; it does not justify promising the same effect for every person or clinical competence.',
        'يدعم المصدر توضيح استراتيجية الاستدعاء؛ ولا يبرر ضمان الأثر نفسه لكل شخص أو إثبات كفاءة سريرية.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.1.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }],
    activityIds: [
      'activity-active-retrieval-application-v1-1',
      'activity-active-retrieval-final-v1-1',
    ],
    learningSequence: [
      { type: 'section', id: 'lesson-active-retrieval-v1-1-initial-recall' },
      { type: 'section', id: 'lesson-active-retrieval-v1-1-objective' },
      { type: 'section', id: 'lesson-active-retrieval-v1-1-explanation' },
      { type: 'section', id: 'lesson-active-retrieval-v1-1-worked-example' },
      { type: 'activity', id: 'activity-active-retrieval-application-v1-1' },
      { type: 'section', id: 'lesson-active-retrieval-v1-1-source' },
      { type: 'activity', id: 'activity-active-retrieval-final-v1-1' },
    ],
    glossaryTermIds: ['term-retrieval'],
    estimatedMinutes: 5,
    status: 'draft',
    contentCategory: 'educational',
    curriculumScope: 'supplementary',
    review: {
      version: '1.1.0',
      sourceReferences: ['source-roediger-butler-2011'],
    },
  }, {
    id: 'lesson-active-retrieval-v1-2',
    moduleId: 'module-understand-aes',
    title: localized(
      'Récupérer, vérifier et appliquer — version de travail',
      'Retrieve, check and apply — working draft',
      'تذكّر وتحقّق وطبّق — مسودة عمل',
    ),
    learningObjectives: [],
    objectiveIds: ['objective-active-retrieval-v1-2'],
    sections: [{
      id: 'lesson-active-retrieval-v1-2-initial-recall',
      type: 'reflection_prompt',
      prompt: localized(
        'Avant l’explication, repensez à une courte révision récente : sans rouvrir vos notes, essayez de retrouver ce que vous avez fait. Avez-vous rappelé l’idée avant de vérifier, relu avec la source ouverte, ou autre chose ? Gardez votre réponse en tête ; rien n’est saisi ni enregistré. Vous y reviendrez à la fin.',
        'Before the explanation, think back to a recent short study session: without reopening your notes, try to recall what you did. Did you retrieve the idea before checking, reread with the source open, or do something else? Keep your answer in mind; nothing is entered or saved. You will revisit it at the end.',
        'قبل الشرح، تذكر مراجعة قصيرة قمت بها مؤخراً: حاول أن تتذكر ما فعلته دون فتح ملاحظاتك. هل استدعيت الفكرة قبل التحقق، أم أعدت القراءة والمصدر مفتوح، أم فعلت شيئاً آخر؟ احتفظ بإجابتك في ذهنك؛ لا تُدخل ولا تُحفظ أي إجابة. ستعود إليها في النهاية.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-2-objective',
      type: 'learning_objective',
      objectiveId: 'objective-active-retrieval-v1-2',
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-2-principle',
      type: 'explanatory_text',
      title: localized('Une séquence simple', 'A simple sequence', 'تسلسل بسيط'),
      body: localized(
        'Pour essayer la récupération active, fermez ou masquez la ressource, tentez de formuler l’idée de mémoire, puis rouvrez-la pour comparer et corriger ce qui manque. La différence clé est la tentative de rappel avant de revoir le contenu. Cette activité présente une stratégie d’étude ; elle ne promet pas un résultat identique pour tous et ne mesure pas une compétence.',
        'To try active retrieval, close or cover the source, attempt to state the idea from memory, then reopen it to compare and correct what is missing. The key distinction is attempting recall before seeing the material again. This lesson presents a study strategy; it does not promise the same result for everyone or measure competence.',
        'لتجربة الاستدعاء النشط، أغلق المصدر أو غطّه، وحاول صياغة الفكرة من الذاكرة، ثم أعد فتحه للمقارنة وتصحيح ما ينقص. والفرق الأساسي هو محاولة التذكر قبل رؤية المحتوى مرة أخرى. يعرض هذا الدرس استراتيجية للدراسة؛ ولا يضمن النتيجة نفسها للجميع ولا يقيس الكفاءة.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-2-worked-example',
      type: 'comparison',
      title: localized('Exemple guidé : un horaire fictif', 'Worked example: a fictional schedule', 'مثال توضيحي: جدول افتراضي'),
      items: [{
        id: 'source-visible',
        label: localized('Source visible', 'Source visible', 'المصدر ظاهر'),
        body: localized(
          'Une personne relit l’horaire du jardin communautaire et copie « ouverture à 8 h » pendant que la page reste ouverte. Elle consulte directement l’information.',
          'A learner rereads the community garden schedule and copies “opens at 8” while the page stays open. The information is being consulted directly.',
          'يعيد متعلم قراءة جدول الحديقة المجتمعية وينسخ «تفتح الساعة 8» بينما تظل الصفحة مفتوحة. إنه يطالع المعلومة مباشرة.',
        ),
      }, {
        id: 'recall-before-check',
        label: localized('Rappel puis vérification', 'Recall, then check', 'تذكّر ثم تحقّق'),
        body: localized(
          'La personne ferme la page, tente de rappeler l’heure d’ouverture, puis rouvre l’horaire pour comparer et corriger. Même si l’heure rappelée est inexacte, la vérification permet de repérer l’écart.',
          'The learner closes the page, tries to recall the opening time, then reopens the schedule to compare and correct. Even if the recalled time is inaccurate, checking can reveal the gap.',
          'يغلق المتعلم الصفحة ويحاول تذكر وقت الافتتاح، ثم يعيد فتح الجدول للمقارنة والتصحيح. حتى إذا لم يكن الوقت المتذكّر دقيقاً، يمكن للتحقق كشف الفجوة.',
        ),
      }],
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-2-source',
      type: 'reference_card',
      sourceReferenceIds: ['source-roediger-butler-2011'],
      body: localized(
        'Cette source soutient l’illustration limitée du rappel avant vérification. Elle ne permet pas de promettre une amélioration garantie, un effet durable, un transfert vers une tâche professionnelle ou une compétence.',
        'This source supports the bounded illustration of recall before checking. It does not justify promising guaranteed improvement, a lasting effect, transfer to a professional task, or competence.',
        'يدعم هذا المصدر التوضيح المحدود للتذكر قبل التحقق. ولا يبرر ضمان تحسن أو أثر دائم أو انتقال إلى مهمة مهنية أو إثبات الكفاءة.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-2-final-recall',
      type: 'reflection_prompt',
      title: localized('Retour au rappel initial', 'Return to your initial recall', 'العودة إلى التذكر الأولي'),
      prompt: localized(
        'Sans regarder les sections précédentes, essayez de rappeler les étapes de la séquence et de les expliquer avec vos propres mots. Puis ouvrez l’auto-vérification ci-dessous. Vous n’avez pas à saisir ni partager votre réponse.',
        'Without looking at the earlier sections, try to recall the sequence and explain it in your own words. Then open the self-check below. You do not need to enter or share your response.',
        'دون النظر إلى الأقسام السابقة، حاول تذكر خطوات التسلسل وشرحها بكلماتك. ثم افتح التحقق الذاتي أدناه. لا يلزم إدخال إجابتك أو مشاركتها.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-2-self-check',
      type: 'summary',
      title: localized('Vérification', 'Self-check', 'تحقق ذاتي'),
      body: localized(
        'Comparez votre formulation à ces trois repères : (1) fermer ou masquer la ressource ; (2) tenter de rappeler ou d’expliquer l’idée ; (3) rouvrir la source, comparer et corriger. Une réponse ou une activité correcte ne prouve ni maîtrise durable ni compétence.',
        'Compare your explanation with these three checkpoints: (1) close or cover the source; (2) try to recall or explain the idea; (3) reopen the source, compare and correct. A correct response or activity does not prove lasting mastery or competence.',
        'قارن شرحك بهذه النقاط الثلاث: (1) أغلق المصدر أو غطّه؛ (2) حاول تذكر الفكرة أو شرحها؛ (3) أعد فتح المصدر وقارن وصحح. لا تثبت الإجابة أو النشاط الصحيح إتقاناً دائماً أو كفاءة.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }],
    activityIds: [
      'activity-active-retrieval-discrimination-v1-2',
      'activity-active-retrieval-application-v1-2',
      'activity-active-retrieval-final-order-v1-2',
    ],
    learningSequence: [
      { type: 'section', id: 'lesson-active-retrieval-v1-2-initial-recall' },
      { type: 'section', id: 'lesson-active-retrieval-v1-2-objective' },
      { type: 'section', id: 'lesson-active-retrieval-v1-2-principle' },
      { type: 'section', id: 'lesson-active-retrieval-v1-2-worked-example' },
      { type: 'activity', id: 'activity-active-retrieval-discrimination-v1-2' },
      { type: 'activity', id: 'activity-active-retrieval-application-v1-2' },
      { type: 'section', id: 'lesson-active-retrieval-v1-2-source' },
      { type: 'activity', id: 'activity-active-retrieval-final-order-v1-2' },
      { type: 'section', id: 'lesson-active-retrieval-v1-2-final-recall' },
      { type: 'section', id: 'lesson-active-retrieval-v1-2-self-check' },
    ],
    glossaryTermIds: ['term-retrieval'],
    estimatedMinutes: 7,
    status: 'draft',
    contentCategory: 'educational',
    curriculumScope: 'supplementary',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-roediger-butler-2011'],
    },
  }, {
    id: 'lesson-active-retrieval-v1-3',
    moduleId: 'module-understand-aes',
    title: localized(
      'Rappeler, vérifier, reformuler — brouillon',
      'Retrieve, check, restate — draft',
      'تذكّر، تحقّق، أعد الصياغة — مسودة',
    ),
    learningObjectives: [],
    objectiveIds: ['objective-active-retrieval-v1-3'],
    sections: [{
      id: 'lesson-active-retrieval-v1-3-initial-recall',
      type: 'reflection_prompt',
      prompt: localized(
        'Vous venez de relire deux fois une fiche d’organisation du service affichée en salle de garde. Pourquoi semble-t-elle évidente fiche ouverte, et que reste-t-il vraiment une fois hors de vue ? Gardez votre essai mental pour vous ; rien n’est enregistré.',
        'You just reread a ward organization sheet in the duty room twice. Why does it feel obvious while open, and what really remains once it is out of sight? Keep your mental check to yourself; nothing is recorded.',
        'أعدتَ للتو قراءة ورقة تنظيم العمل في قاعة المداومة مرتين. لماذا تبدو واضحة وهي مفتوحة أمامك، وما الذي يبقى فعلاً عند إخفائها؟ احتفظ بمحاولة التذكر لنفسك؛ لا يُسجل أي شيء.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.3.3',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-3-objective',
      type: 'learning_objective',
      objectiveId: 'objective-active-retrieval-v1-3',
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.3.3',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-3-principle',
      type: 'explanatory_text',
      title: localized('Dépasser l’illusion de familiarité', 'Moving past fluency illusion', 'تجاوز وهم الإلمام السطحي'),
      body: localized(
        'Relire fiche ouverte crée une impression de maîtrise immédiate.\n\nLa récupération active inverse l’ordre : masquer le support, tenter de formuler l’idée, rouvrir la source pour repérer l’écart, puis revenir à distance après un intervalle utile.\n\nCette leçon présente une méthode d’étude et ne garantit aucun résultat.',
        'Rereading with the note open creates an illusion of fluency.\n\nActive retrieval reverses the order: hide the sheet, try to state the idea, reopen the source to spot gaps, then revisit later after a meaningful delay.\n\nThis lesson teaches a study method and guarantees no outcome.',
        'تولد إعادة القراءة والورقة مفتوحة انطباعاً سريعاً بالإتقان.\n\nويعكس الاستدعاء النشط الترتيب: أخفِ المرجع، حاول صياغة الفكرة، أعد فتحه لكشف الفجوة وتصحيحها، ثم أعد الاختبار بعد فترة زمنية.\n\nيعرض هذا الدرس منهجية دراسة ولا يضمن نتائج محددة.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.3.3',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-3-visual',
      type: 'image',
      title: localized('Boucle complète et piège de relecture', 'Full retrieval loop and passive bypass', 'دورة الاستدعاء الكاملة وفخ إعادة القراءة'),
      assetReference: 'bundled://educational/retrieval-practice-loop',
      altText: localized(
        'Schéma en boucle fermée à quatre temps (rappeler sans fiche, vérifier sur la source, corriger l’écart, reprendre à distance) opposé au raccourci pointillé de la relecture passive.',
        'Closed four-step cycle diagram (unaided recall, source check, gap repair, delayed revisit) contrasted with a dashed passive-rereading shortcut.',
        'مخطط حلقة مغلقة من أربع مراحل (الاستدعاء دون ورقة، التحقق من المصدر، تصحيح الفجوة، المراجعة المتباعدة) مقابل مسار متقطع لإعادة القراءة السلبية.',
      ),
      caption: localized(
        '1. Rappeler sans aide -> 2. Vérifier -> 3. Corriger l’écart -> 4. Revenir à distance (vs boucle passive pointillée).',
        '1. Recall unaided -> 2. Check -> 3. Repair gap -> 4. Revisit later (vs dashed passive bypass).',
        '1. استدعاء دون مساعدة ← 2. تحقق ← 3. تصحيح الفجوة ← 4. مراجعة متباعدة (مقابل المسار السلبي المتقطع).',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.3.3',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-3-comparison',
      type: 'comparison',
      title: localized('Comparer deux stratégies d’étude', 'Compare two study strategies', 'مقارنة استراتيجيتين للدراسة'),
      items: [{
        id: 'v1-3-passive-familiarity',
        label: localized('Relecture passive en bloc', 'Passive blocked rereading', 'قراءة سلبية متكررة'),
        body: localized(
          'Relire et recopier la fiche affichée sans effort de rappel : la familiarité visuelle immédiate masque les oublis du lendemain.',
          'Rereading and copying a visible sheet without trying to recall: immediate visual familiarity hides next-day forgetting.',
          'إعادة قراءة الورقة الظاهرة ونسخها دون محاولة تذكر: تخفي الألفة البصرية السريعة مواضع النسيان لاحقاً.',
        ),
      }, {
        id: 'v1-3-active-check',
        label: localized('Rappel puis vérification différée', 'Recall then delayed check', 'استدعاء ثم تحقق متباعد'),
        body: localized(
          'Masquer la fiche, formuler les repères de mémoire, vérifier immédiatement ce qui manque, puis tester de nouveau plus tard.',
          'Hide the sheet, state key points from memory, check immediately to pinpoint misses, then test again later.',
          'إخفاء الورقة واستحضار النقاط من الذاكرة ثم المقارنة فوراً لتحديد ما فُقد وإعادة الاختبار بعد فاصل زمني.',
        ),
      }],
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.3.3',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-3-worked-example',
      type: 'explanatory_text',
      title: localized('Exemple guidé en contexte professionnel (non clinique)', 'Workplace worked example (non-clinical)', 'مثال تطبيقي غير سريري في بيئة العمل'),
      body: localized(
        'Une note fictive d’accueil du service indique que la réunion de relève commence à 7 h 45 et que le classeur administratif est rangé au poste B. Relire page ouverte ne prouve pas le rappel. Fermez la note, formulez l’heure et le local, puis rouvrez-la pour vérifier l’écart.',
        'A fictional ward orientation sheet notes that the handover briefing starts at 7:45 and the administrative binder is kept at Station B. Reading it open does not test recall. Close the sheet, recall the time and room, then reopen it to verify gaps.',
        'تشير ورقة توجيه افتراضية بالقسم إلى أن اجتماع تسليم النوبة يبدأ الساعة 7:45 وأن ملف التنظيم الإداري محفوظ في المكتب ب. القراءة والورقة مفتوحة لا تختبر التذكر. أغلق الورقة، استدعِ الوقت والمكان، ثم أعد فتحها للتحقق.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.3.3',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-3-source',
      type: 'reference_card',
      sourceReferenceIds: ['source-roediger-butler-2011'],
      body: localized(
        'Référence pédagogique (enregistrement bibliographique secondaire sans texte intégral archivé localement) : appuie l’illustration du rappel suivi de vérification, sans promettre de rétention individuelle ni de compétence clinique.',
        'Educational reference (secondary bibliographic record without locally archived full text): supports illustrating recall-then-check practice, without promising individual retention or clinical competence.',
        'مرجع تربوي (سجل ببليوغرافي ثانوي دون نسخة نصية كاملة مؤرشفة محلياً): يدعم توضيح التذكر ثم التحقق دون ضمان نتائج فردية أو كفاءة سريرية.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.3.3',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }, {
      id: 'lesson-active-retrieval-v1-3-summary',
      type: 'summary',
      title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
      body: localized(
        'Fermez ou masquez la fiche, formulez de mémoire ce que vous retenez, rouvrez la source pour réparer les écarts, puis revenez-y après un intervalle — sans confondre aisance à la lecture et rappel durable.',
        'Hide the note first, reconstruct key points from memory, check the source to repair gaps, and revisit later—never mistaking easy rereading for lasting recall.',
        'أخفِ الورقة أولاً، واستدعِ النقاط الأساسية من الذاكرة، ثم راجع المصدر لتصحيح الفجوات وأعد الاختبار لاحقاً دون الخلط بين سهولة القراءة والاستذكار الحقيقي.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.3.3',
        sourceReferences: ['source-roediger-butler-2011'],
      },
    }],
    activityIds: [
      'activity-active-retrieval-discrimination-v1-3',
      'activity-active-retrieval-application-v1-3',
      'activity-active-retrieval-constructed-recall-v1-3',
    ],
    learningSequence: [
      { type: 'section', id: 'lesson-active-retrieval-v1-3-initial-recall' },
      { type: 'section', id: 'lesson-active-retrieval-v1-3-objective' },
      { type: 'section', id: 'lesson-active-retrieval-v1-3-visual' },
      { type: 'section', id: 'lesson-active-retrieval-v1-3-principle' },
      { type: 'section', id: 'lesson-active-retrieval-v1-3-comparison' },
      { type: 'section', id: 'lesson-active-retrieval-v1-3-worked-example' },
      { type: 'activity', id: 'activity-active-retrieval-constructed-recall-v1-3' },
      { type: 'activity', id: 'activity-active-retrieval-discrimination-v1-3' },
      { type: 'activity', id: 'activity-active-retrieval-application-v1-3' },
      { type: 'section', id: 'lesson-active-retrieval-v1-3-source' },
      { type: 'section', id: 'lesson-active-retrieval-v1-3-summary' },
    ],
    glossaryTermIds: ['term-retrieval'],
    estimatedMinutes: 7,
    status: 'draft',
    contentCategory: 'educational',
    curriculumScope: 'supplementary',
    readinessCategory: 'category_a',
    review: {
      version: '1.3.3',
      sourceReferences: ['source-roediger-butler-2011'],
    },
  }, {
    id: 'lesson-aes-definition',
    moduleId: 'module-understand-aes',
    title: localized(
      'Qu’est-ce qu’une AES ?',
      'What counts as a blood exposure incident?',
      'ما المقصود بحادث التعرض للدم؟',
    ),
    learningObjectives: [],
    objectiveIds: ['objective-aes-definition'],
    sections: [{
      id: 'lesson-aes-definition-curiosity',
      type: 'reflection_prompt',
      title: localized('Avant de commencer', 'Before you start', 'قبل أن تبدأ'),
      prompt: localized(
        'En préparant une perfusion en salle de garde, le mandrin d’un cathéter stérile pique votre gant avant tout contact avec un patient. S’agit-il d’une AES ? Et si l’aiguille avait déjà servi, cela signifierait-il qu’une infection est déjà certaine ?',
        'While preparing an IV line, a sterile unused catheter stylet pricks your gloved finger before any patient contact. Does that count as a blood exposure incident? And if the needle had already been used, would infection already be certain?',
        'أثناء تحضير تقطير وريدي، وخزت إبرة قسطرة معقمة غير مستعملة إصبعك عبر القفاز قبل أي تلامس مع المريض. هل يعد هذا حادث تعرض للدم؟ وإذا كانت الإبرة مستعملة، فهل يعني التعرض حدوث العدوى حتماً؟',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-aes-definition-objective',
      type: 'learning_objective',
      objectiveId: 'objective-aes-definition',
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
      },
    }, {
      id: 'lesson-aes-definition-visual',
      type: 'image',
      title: localized('Les trois critères d’une AES et les trois états distincts', 'Three AES ingredients and three distinct states', 'العناصر الثلاثة لحادث التعرض والحالات الثلاث المنفصلة'),
      assetReference: 'bundled://educational/aes-contact-chain',
      altText: localized(
        'Schéma en deux bandes : en haut, fluide biologique potentiellement infectieux + porte d’entrée (brèche cutanée, muqueuse ou peau lésée) + contact professionnel involontaire = AES ; en bas, trois blocs séparés montrant Exposition ≠ Infection ≠ Maladie.',
        'Two-band diagram: top combines potentially infectious fluid + entry portal (cut, mucosa, or damaged skin) + unintended occupational contact = AES; bottom separates Exposure ≠ Infection ≠ Disease.',
        'مخطط من مستويين: يجمع الأعلى السائل البيولوجي + منفذ الدخول + التلامس المهني غير المقصود = حادث تعرض؛ ويفصل الأسفل بين التعرض ≠ العدوى ≠ المرض.',
      ),
      caption: localized(
        'Haut : les 3 conditions du contact AES · Bas : Exposition ≠ Infection ≠ Maladie.',
        'Top: 3 exposure conditions · Bottom: Exposure ≠ Infection ≠ Disease.',
        'الأعلى: شروط التلامس الثلاثة · الأسفل: التعرض ≠ العدوى ≠ المرض.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
      },
    }, {
      id: 'lesson-aes-definition-explanation',
      type: 'explanatory_text',
      title: localized('Une définition à trois repères', 'A three-part definition', 'تعريف ثلاثي المعايير'),
      body: localized(
        'Selon le Guide national (p. 6), une AES est un contact professionnel involontaire avec du sang ou un liquide biologique potentiellement contaminé.\n\nCe contact survient par l’une de trois portes d’entrée :\n• une brèche cutanée (piqûre ou coupure) ;\n• une muqueuse ;\n• une peau lésée.\n\nTrois conditions se cumulent :\n• un fluide biologique concerné ;\n• une porte d’entrée ;\n• un contact imprévu.\n\nDeux repères pour raisonner :\n• une piqûre avec du matériel stérile أبدًا utilisé n’expose pas à un fluide biologique ;\n• même lors d’une vraie AES, l’événement observable reste distinct de l’infection et de la maladie, qui ne se confirment أبدًا sur le seul instant du contact.',
        'Under the national Guide (p. 6), a blood exposure incident is an unintended occupational contact with blood or a potentially contaminating biological fluid.\n\nThe contact occurs through one of three entry portals:\n• a skin breach (puncture or cut);\n• a mucous membrane;\n• damaged skin.\n\nThree criteria combine:\n• a relevant biological fluid;\n• an entry portal;\n• unintended contact.\n\nTwo reasoning cues:\n• a puncture from sterile unused equipment carries no biological fluid;\n• even after a real AES, the observable contact remains distinct from infection and disease, neither of which can be assumed at the moment of exposure.',
        'وفقاً للدليل الوطني (ص 6)، حادث التعرض للدم هو تلامس مهني غير مقصود مع الدم أو سائل بيولوجي محتمل التلوث.\n\nيحدث هذا التلامس عبر أحد ثلاثة منافذ دخول:\n• اختراق جلدي (وخز أو جرح)؛\n• غشاء مخاطي؛\n• جلد متضرر.\n\nتجتمع ثلاثة عناصر:\n• سائل بيولوجي معني؛\n• منفذ دخول؛\n• تلامس غير مقصود.\n\nمعياران للاستدلال:\n• الوخز بأداة معقمة لم تُستعمل لا يحمل سائلاً بيولوجياً؛\n• حتى في حالة تعرض حقيقي، يظل الحدث الملحوظ منفصلاً عن العدوى والمرض اللذين لا يُجزم بهما عند لحظة التلامس.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.3.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
      },
    }, {
      id: 'lesson-aes-definition-example',
      type: 'comparison',
      title: localized('Exposition ≠ Infection ≠ Maladie', 'Exposure ≠ Infection ≠ Disease', 'التعرض ≠ العدوى ≠ المرض'),
      items: [{
        id: 'definition-exposure',
        label: localized('1. Exposition (l’événement)', '1. Exposure (the contact event)', '1. التعرض (الحدث)'),
        body: localized(
          'Contact involontaire observable sur le moment avec un fluide biologique par brèche, muqueuse ou peau lésée. Il motive une évaluation médicale rapide sans préjuger de la suite.',
          'Immediately observable unintended contact with blood or fluid via skin breach, mucosa, or damaged skin. It prompts timely medical evaluation without predicting outcome.',
          'تلامس غير مقصود قابل للملاحظة فور وقوعه مع سائل بيولوجي عبر جرح أو غشاء مخاطي أو جلد متضرر، ويستدعي التقييم الطبي دون الجزم بالنتيجة.',
        ),
      }, {
        id: 'definition-infection',
        label: localized('2. Infection (établissement éventuel)', '2. Infection (possible establishment)', '2. العدوى (احتمال الاستقرار)'),
        body: localized(
          'Pénétration et installation d’un agent transmissible : c’est une issue biologique ultérieure que seule l’évaluation médicale et biologique autorisée permet d’apprécier, أبدًا le contact seul.',
          'Entry and establishment of a transmissible agent: a biological outcome that only authorized medical and laboratory evaluation can assess, never the contact alone.',
          'دخول عامل معدٍ واستقراره في الجسم: نتيجة بيولوجية لاحقة لا يقدّرها إلا التقييم الطبي والمخبري المخوّل، وليس مجرد التلامس.',
        ),
      }, {
        id: 'definition-disease',
        label: localized('3. Maladie (atteinte clinique)', '3. Disease (clinical illness)', '3. المرض (الحالة السريرية)'),
        body: localized(
          'Manifestations cliniques éventuelles liées à une infection, parfois différées ou absentes au début : leur diagnostic relève exclusivement du médecin.',
          'Potential clinical manifestations linked to infection, which may be absent initially or appear later: diagnosis belongs exclusively to a physician.',
          'مظاهر سريرية قد تنتج عن العدوى وقد تغيب بدايةً أو تظهر لاحقاً، ويخضع تشخيصها حصراً للطبيب.',
        ),
      }],
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-aes-definition-misconception',
      type: 'warning',
      body: localized(
        'À garder présent : ne sous-estimez pas une exposition douteuse, mais ne la confondez أبدًا avec une infection certaine. La qualification médicale exacte relève du clinicien référent.',
        'Important boundary: neither dismiss an uncertain exposure nor equate contact with certain infection. Final clinical qualification belongs to the evaluating clinician.',
        'حدّ مهم: لا تستهِن بتعرض مشكوك فيه ولا تخلط أبداً بين التلامس وحدوث عدوى مؤكدة؛ فالتقييم السريري يعود للطبيب المختص.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
      },
    }, {
      id: 'lesson-aes-definition-source',
      type: 'reference_card',
      sourceReferenceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
      body: localized(
        'Guide National AES 2025, p. 6 ; DSSB/PNLS ARV 2020/2022, chap. VI.2. Contenu pédagogique clinique en attente de validation clinique tunisienne et bilingue avant publication.',
        'National AES Guide 2025, p. 6; DSSB/PNLS ARV 2020/2022, Ch. VI.2. Clinical educational draft awaiting Tunisian clinical and bilingual approval before publication.',
        'الدليل الوطني لحوادث التعرض للدم 2025، ص 6؛ الدليل الوطني لمضادات الفيروسات القهقرية 2020/2022، الفصل VI.2. مسودة سريرية تعليمية بانتظار المصادقة السريرية واللغوية التونسية.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
      },
    }, {
      id: 'lesson-aes-definition-summary',
      type: 'summary',
      title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
      body: localized(
        'Une AES réunit trois repères (fluide biologique + porte d’entrée + contact involontaire), tout en restant distincte de l’infection et de la maladie.',
        'An AES combines three features (biological fluid + entry portal + unintended contact), while remaining separate from infection and disease.',
        'يجتمع في حادث التعرض ثلاثة عناصر (سائل بيولوجي + منفذ دخول + تلامس غير مقصود)، مع بقائه منفصلاً عن العدوى والمرض.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }],
    activityIds: [
      'activity-aes-definition',
      'activity-aes-definition-triage-matching',
    ],
    learningSequence: [
      { type: 'section', id: 'lesson-aes-definition-curiosity' },
      { type: 'section', id: 'lesson-aes-definition-objective' },
      { type: 'section', id: 'lesson-aes-definition-visual' },
      { type: 'section', id: 'lesson-aes-definition-explanation' },
      { type: 'section', id: 'lesson-aes-definition-example' },
      { type: 'section', id: 'lesson-aes-definition-misconception' },
      { type: 'activity', id: 'activity-aes-definition' },
      { type: 'activity', id: 'activity-aes-definition-triage-matching' },
      { type: 'section', id: 'lesson-aes-definition-source' },
      { type: 'section', id: 'lesson-aes-definition-summary' },
    ],
    glossaryTermIds: [
      'term-aes',
      'term-biological-fluid',
      'term-percutaneous',
      'term-mucocutaneous',
    ],
    estimatedMinutes: 6,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    readinessCategory: 'category_b',
    review: {
      version: '1.3.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    },
  }, {
      id: 'lesson-aes-fluids-and-risk',
      moduleId: 'module-understand-aes',
      title: localized(
        'Fluides biologiques : contexte d’exposition',
        'Biological fluids and exposure context',
        'السوائل البيولوجية وسياق التعرض',
      ),
      learningObjectives: [],
      objectiveIds: ['objective-aes-fluids'],
      sections: [{
        id: 'lesson-aes-fluids-curiosity',
        type: 'reflection_prompt',
        title: localized('Avant de commencer', 'Before you start', 'قبل أن تبدأ'),
        prompt: localized(
          'Pendant une toilette et des soins buccaux, un soignant reçoit de la salive claire sur une petite excoriation, puis remarque du sang visible sur un deuxième soin urinaire. Le contexte biologique est-il identique dans les deux cas ?',
          'During hygiene and oral care, a nurse notices clear saliva touching a minor abrasion, then later encounters urine visibly tinged with blood. Is the fluid context identical in both situations?',
          'أثناء العناية اليومية والفموية، لامس لعاب صافٍ خدشاً بسيطاً، وفي موقف ثانٍ كان البول مختلطاً بدم ظاهر. هل السياق البيولوجي متطابق في الحالتين؟',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
        },
      }, {
        id: 'lesson-aes-fluids-objective',
        type: 'learning_objective',
        objectiveId: 'objective-aes-fluids',
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
        },
      }, {
        id: 'lesson-aes-fluids-visual',
        type: 'image',
        title: localized('Critère du sang visible dans les fluides', 'Visible-blood threshold across fluids', 'معيار الدم المرئي في السوائل'),
        assetReference: 'bundled://educational/fluid-blood-context',
        altText: localized(
          'Schéma à porte de tri : à gauche le sang et les liquides biologiques retenus ; au centre le filtre « sang visible présent ? » ; à droite la séparation entre fluides non hématiques sans sang visible (hors critère hématique) et avec sang visible (retenus).',
          'Decision-gate diagram: left shows blood and specified fluids; center checks “visible blood present?”; right separates non-bloody fluids without visible blood (outside blood threshold) from those with visible blood (included).',
          'مخطط بوابة فرز: اليسار يعرض الدم والسوائل المحددة، الوسط يختبر «هل يوجد دم مرئي؟»، واليمين يفصل بين السوائل غير الدموية دون دم ظاهر ومع وجود دم ظاهر.',
        ),
        caption: localized(
          'Gauche : sang & liquides organiques · Centre : « Sang visible ? » · Droite : avec vs sans sang visible.',
          'Left: blood & specified fluids · Center: “Visible blood?” · Right: with vs without visible blood.',
          'اليسار: الدم والسوائل المحددة · الوسط: «دم مرئي؟» · اليمين: بوجود دم ظاهر أو دونه.',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
        },
      }, {
        id: 'lesson-aes-fluids-explanation',
        type: 'explanatory_text',
        title: localized('Le sang visible change le contexte', 'Visible blood changes the context', 'الدم المرئي يغيّر السياق'),
        body: localized(
          'Les repères nationaux étudiés (Guide pp. 10–11 ; DSSB chap. VI.2, p. 35) séparent deux groupes :\n• le sang, certains liquides organiques spécifiques et les tissus ;\n• les fluides non hématiques.\n\nRestent hors critère hématique, tant qu’aucune trace visible de sang n’y est mêlée :\n• l’urine ;\n• les sécrétions nasales ;\n• la salive ;\n• les larmes ;\n• la sueur.\n\nDès qu’un sang visible apparaît, le classement pédagogique change immédiatement.\n\nLe détail des autres liquides organiques spéciaux attend une validation clinique explicite. En cas d’aspect incertain, décrivez ce doute et laissez l’évaluation médicale trancher.',
          'The referenced national guidance (Guide pp. 10–11; DSSB Ch. VI.2, p. 35) separates two groups:\n• blood, specified organic fluids, and tissues;\n• non-bloody fluids.\n\nThese stay outside the blood category unless visibly contaminated with blood:\n• urine;\n• nasal secretions;\n• saliva;\n• tears;\n• sweat.\n\nAs soon as visible blood appears, the educational classification shifts immediately.\n\nDetailed classification of other specialized body fluids awaits explicit clinical review. Whenever appearance is unclear, note the uncertainty and defer to medical evaluation.',
          'تفصل المراجع الوطنية المعتمدة (الدليل ص 10–11؛ ودليل مضادات الفيروسات القهقرية ص 35) بين مجموعتين:\n• الدم وبعض السوائل العضوية المحددة والأنسجة؛\n• السوائل غير الدموية.\n\nتبقى هذه السوائل خارج المعيار الدموي ما لم تختلط بدم مرئي:\n• البول؛\n• الإفرازات الأنفية؛\n• اللعاب؛\n• الدموع؛\n• العرق.\n\nبمجرد ظهور دم مرئي يتغيّر التصنيف التعليمي فوراً.\n\nأما تصنيف السوائل العضوية الخاصة الأخرى فينتظر المصادقة السريرية الصريحة. وعند أي غموض في مظهر السائل، يُسجَّل الشك ويُترك القرار للتقييم الطبي.',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.3.0',
          sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
        },
      }, {
        id: 'lesson-aes-fluids-comparison',
        type: 'comparison',
        title: localized('Comparer trois situations de liquide', 'Compare three fluid encounters', 'مقارنة ثلاث حالات للسوائل'),
        items: [{
          id: 'fluid-compare-hematic',
          label: localized('1. Sang et liquides spécifiés', '1. Blood and specified fluids', '1. الدم والسوائل العضوية المحددة'),
          body: localized(
            'Sang pur, liquides biologiques spécifiés et tissus cités dans les repères : relèvent directement de l’évaluation médicale.',
            'Whole blood, specified organic fluids, and tissues named in guidance: directly within clinical evaluation scope.',
            'الدم الكامل والسوائل العضوية المحددة والأنسجة المذكورة في المراجع: تدخل مباشرة في نطاق التقييم الطبي.',
          ),
        }, {
          id: 'fluid-compare-clear-nonbloody',
          label: localized('2. Fluide non hématique clair', '2. Clear non-bloody fluid', '2. سائل غير دموي صافٍ'),
          body: localized(
            'Urine, salive, larmes, sueur ou sécrétions nasales SANS aucune trace visible de sang.',
            'Urine, saliva, tears, sweat, or nasal secretions with NO visible blood contamination.',
            'البول أو اللعاب أو الدموع أو العرق أو الإفرازات الأنفية من دون أي أثر دم مرئي.',
          ),
        }, {
          id: 'fluid-compare-visible-blood',
          label: localized('3. Fluide mêlé de sang visible', '3. Fluid with visible blood', '3. سائل مختلط بدم مرئي'),
          body: localized(
            'Dès qu’un filet ou une teinte visible de sang apparaît (même dans la salive ou les urines), l’exclusion ne s’applique plus.',
            'As soon as streaks or visible blood appear (even in saliva or urine), exclusion no longer holds.',
            'بمجرد ظهور خيوط أو لون دم مرئي (حتى في اللعاب أو البول) ينتقل السياق إلى التقييم السريري.',
          ),
        }],
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
        },
      }, {
        id: 'lesson-aes-fluids-boundary',
        type: 'warning',
        body: localized(
          'Cette distinction aide à décrire factuellement la nature du fluide ; elle ne constitue ni un calcul de probabilité individuelle de transmission ni une décision autonome de traitement post-exposition.',
          'This distinction supports factual description of the fluid involved; it provides neither an individual transmission probability nor a standalone PEP treatment decision.',
          'يساعد هذا التمييز على الوصف الواقعي لطبيعة السائل، ولا يمثل حساباً لاحتمال انتقال فردي ولا قراراً مستقلاً بشأن العلاج الوقائي.',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
        },
      }, {
        id: 'lesson-aes-fluids-source',
        type: 'reference_card',
        sourceReferenceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
        body: localized(
          'Guide National AES 2025, pp. 10–11 ; DSSB/PNLS ARV 2020/2022, chap. VI.2, p. 35 (mention dans les critères d’indication du TPE). Statut probant secondaire soumis à vérification clinique et bilingue tunisienne avant publication.',
          'National AES Guide 2025, pp. 10–11; DSSB/PNLS ARV 2020/2022, Ch. VI.2, p. 35 (listed within PEP guidance). Secondary evidence record awaiting Tunisian clinical and bilingual verification before publication.',
          'الدليل الوطني لحوادث التعرض للدم 2025، ص 10–11؛ ودليل مضادات الفيروسات القهقرية 2020/2022، ص 35. سجل مرجعي بانتظار التحقق السريري واللغوي التونسي قبل النشر.',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
        },
      }, {
        id: 'lesson-aes-fluids-summary',
        type: 'summary',
        title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
        body: localized(
          'Repérez la nature du fluide et signalez objectivement la présence ou l’absence de sang visible ; en cas de doute sur l’aspect du fluide, laissez l’évaluation clinique trancher.',
          'Observe the fluid involved and note objectively whether visible blood is present; whenever the fluid’s appearance is uncertain, defer qualification to clinical evaluation.',
          'حدّد نوع السائل وسجّل بموضوعية وجود دم مرئي من عدمه؛ وعند الشك في مظهر السائل يُترك التوصيف للتقييم السريري.',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
        },
      }],
      activityIds: [
        'activity-aes-fluids',
        'activity-aes-fluids-matching',
      ],
      learningSequence: [
        { type: 'section', id: 'lesson-aes-fluids-curiosity' },
        { type: 'section', id: 'lesson-aes-fluids-objective' },
        { type: 'section', id: 'lesson-aes-fluids-visual' },
        { type: 'section', id: 'lesson-aes-fluids-explanation' },
        { type: 'section', id: 'lesson-aes-fluids-comparison' },
        { type: 'section', id: 'lesson-aes-fluids-boundary' },
        { type: 'activity', id: 'activity-aes-fluids' },
        { type: 'activity', id: 'activity-aes-fluids-matching' },
        { type: 'section', id: 'lesson-aes-fluids-source' },
        { type: 'section', id: 'lesson-aes-fluids-summary' },
      ],
      glossaryTermIds: ['term-biological-fluid', 'term-aes'],
      estimatedMinutes: 6,
      status: 'draft',
      contentCategory: 'clinical',
      curriculumScope: 'core',
      readinessCategory: 'category_b',
      review: {
        version: '1.3.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
      },
    }, {
      id: 'lesson-aes-exposure-and-reporting',
      moduleId: 'module-understand-aes',
      title: localized(
        'Décrire factuellement une AES',
        'Describe a blood exposure factually',
        'وصف التعرض للدم بعبارات واقعية',
      ),
      learningObjectives: [],
      objectiveIds: ['objective-aes-factual-reporting'],
      sections: [{
        id: 'lesson-aes-reporting-curiosity',
        type: 'reflection_prompt',
        title: localized('Avant de commencer', 'Before you start', 'قبل أن تبدأ'),
        prompt: localized(
          'Imaginez une relève mouvementée : un collègue écrit « À 9 h 20, par précipitation au tri, l’agent s’est piqué : il faut lancer un dossier AT ». Quels mots rapportent un fait réellement observé — et lesquels glissent déjà vers le jugement, la cause non prouvée ou la démarche administrative ?',
          'Picture a busy handover: a colleague writes “At 9:20, rushing during sorting, the worker pricked themselves: an occupational claim must be opened.” Which words state an observed fact — and which already slip into blame, unverified cause, or administrative filing?',
          'تخيل تسليماً مزدحماً كتب فيه زميل: «عند 9:20، بسبب التسرع أثناء الفرز وخز العامل نفسه: يجب فتح ملف حادث شغل». ما الكلمات التي تنقل واقعة ملحوظة فعلاً، وما الذي ينزلق نحو الحكم أو السبب غير المثبت أو الإجراء الإداري؟',
        ),
        status: 'draft',
        contentCategory: 'educational',
        review: {
          version: '1.2.2',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-aes-reporting-objective',
        type: 'learning_objective',
        objectiveId: 'objective-aes-factual-reporting',
        title: localized('Objectif', 'Objective', 'الهدف'),
        status: 'draft',
        contentCategory: 'educational',
        review: {
          version: '1.2.3',
          sourceReferences: ['source-tunisia-privacy-law-2004-63', 'source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-aes-reporting-introduction',
        type: 'explanatory_text',
        title: localized('Pourquoi décrire précisément?', 'Why describe accurately?', 'لماذا نوصِف بدقة؟'),
        body: localized(
          'Pendant une relève chargée, une note brève et factuelle évite les malentendus : elle rapporte ce qui a été observé et signale ouvertement ce qui reste inconnu.',
          'During a busy handover, a concise factual note prevents misunderstanding: it records what was directly observed and openly marks what remains unknown.',
          'أثناء تسليم مزدحم، يمنع الوصف الموجز والواقعي سوء الفهم: فهو يسجل ما لوحظ فعلاً ويبقي العناصر المجهولة واضحة.',
        ),
        status: 'draft',
        contentCategory: 'educational',
        review: {
          version: '1.2.2',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-aes-reporting-visual',
        type: 'image',
        title: localized('Trier trois registres distincts', 'Separating three distinct registers', 'التمييز بين ثلاثة مجالات مختلفة'),
        assetReference: 'bundled://educational/aes-reporting-registers',
        altText: localized(
          'Schéma à trois colonnes distinctes : Colonne 1 Faits observables et inconnues explicites (cadre plein), Colonne 2 Suppositions, blâme et identifiants à exclure (cadre pointillé), Colonne 3 Démarches administratives séparées (double cadre).',
          'Three-column swimlane diagram: Column 1 Observable facts and explicit unknowns (solid card), Column 2 Excluded guesses, blame, and identifiers (dashed card), Column 3 Separate administrative procedures (double frame).',
          'مخطط من ثلاثة أعمدة منفصلة: العمود 1 الوقائع الملحوظة وما هو مجهول (إطار متصل)، العمود 2 استبعاد الافتراضات واللوم والمعرفات (إطار متقطع)، العمود 3 الإجراءات الإدارية المستقلة (إطار مزدوج).',
        ),
        caption: localized(
          'Col. 1 Faits observables | Col. 2 Suppositions & identité exclues (Art. 23) | Col. 3 Démarches externes séparées.',
          'Col. 1 Observable facts | Col. 2 Excluded guesses & identity (Art. 23) | Col. 3 Separate filings.',
          'العمود 1 الوقائع الملحوظة | العمود 2 استبعاد التأويلات والهوية (المادة 23) | العمود 3 المساطر الإدارية المستقلة.',
        ),
        status: 'draft',
        contentCategory: 'educational',
        review: {
          version: '1.2.2',
          sourceReferences: ['source-tunisia-privacy-law-2004-63', 'source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-aes-reporting-explanation',
        type: 'explanatory_text',
        title: localized('Faits observés et limites', 'Observed facts and limits', 'الوقائع الملحوظة وحدود الوصف'),
        body: localized(
          'Le Guide national prévoit le recueil de circonstances factuelles d’une AES (pp. 13 et 24). Notez le moment, l’activité et le point atteint, sans déduire une cause ou un jugement que la scène ne prouve pas.',
          'The national Guide supports recording factual AES circumstances (pp. 13 and 24). Capture time, task, and contact area without inferring causes or blame that the event does not establish.',
          'يدعم الدليل الوطني تسجيل الظروف الواقعية لحادثة التعرض للدم (ص 13 و24). دوّن التوقيت والنشاط وموضع التلامس دون استنتاج سبب أو حكم لا يثبته المشهد.',
        ),
        status: 'draft',
        contentCategory: 'educational',
        review: {
          version: '1.2.2',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-aes-reporting-comparison',
        type: 'comparison',
        title: localized('Comparer trois formulations de salle de garde', 'Compare three duty-room statements', 'مقارنة ثلاث صياغات في قاعة المداومة'),
        items: [{
          id: 'reporting-compare-factual',
          label: localized('Énoncé factuel vérifiable', 'Verifiable factual statement', 'عبارة واقعية قابلة للتحقق'),
          body: localized(
            '« Lors d’une aspiration bronchique, une projection est survenue vers les lunettes de protection ; contact conjonctival incertain. »',
            '“During suctioning, a splash struck the protective eyewear shield; conjunctival contact uncertain.”',
            '«أثناء الشفط، حدث تناثر نحو نظارات الحماية؛ ولا يُجزم بملامسة الملتحمة.»',
          ),
        }, {
          id: 'reporting-compare-interpretive',
          label: localized('Interprétation ou jugement non prouvé', 'Unsupported judgement or cause', 'تفسير أو حكم غير مثبت'),
          body: localized(
            '« L’agent s’est trompé par fatigue » : attribue une cause non observée.',
            '“The worker erred from fatigue”: attributes an unobserved cause.',
            '«أخطأ العون بسبب التعب»: ينسب سبباً لم تتم ملاحظته.',
          ),
        }, {
          id: 'reporting-compare-administrative',
          label: localized('Démarche administrative distincte', 'Separate administrative process', 'إجراء إداري مستقل'),
          body: localized(
            '« Déclaration CNAM / demande d’indemnisation » : procédure externe au simple récit factuel.',
            '“CNAM declaration / compensation filing”: an external procedure distinct from factual notes.',
            '«التصريح لدى الصندوق أو طلب التعويض»: مسار مستقل عن مجرد وصف الوقائع.',
          ),
        }],
        status: 'draft',
        contentCategory: 'educational',
        review: {
          version: '1.2.2',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-aes-reporting-worked-example',
        type: 'fictional_scenario',
        title: localized('Exemple guidé (9 h 20)', 'Worked example (9:20)', 'مثال تطبيقي موجّه (9:20)'),
        body: localized(
          'Reprise de l’exemple d’ouverture : « À 9 h 20, lors du tri du matériel, une piqûre a traversé le gant ; atteinte cutanée exacte non précisée. » Cette formulation retient le temps, l’activité et l’incertitude, et retire l’hypothèse (« par précipitation ») ainsi que l’injonction administrative.',
          'Revisiting the opening draft: “At 9:20, during material sorting, a sharp punctured the glove; exact skin involvement unspecified.” This phrasing keeps time, activity, and uncertainty while stripping both the unproven assumption (“rushing”) and the administrative directive.',
          'عودة إلى مسودة البداية: «عند 9:20 أثناء الفرز، اخترقت أداة القفاز؛ وإصابة الجلد الدقيقة غير محددة.» تحفظ هذه الصياغة الوقت والنشاط والحدود غير المؤكدة وتزيل الافتراض («التسرع») والتوجيه الإداري.',
        ),
        status: 'draft',
        contentCategory: 'educational',
        review: {
          version: '1.2.2',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-aes-reporting-privacy',
        type: 'key_concept',
        title: localized('Confidentialité et données personnelles', 'Confidentiality and personal data', 'السرية والمعطيات الشخصية'),
        body: localized(
          'L’article 23 porte sur la confidentialité des données personnelles traitées. Il n’établit pas à lui seul une règle de minimisation des données.\n\nEn situation pédagogique, n’associez أبدًا d’identité réelle ([Nom du patient]), de localisation ([Numéro de chambre]) ni d’information médicale confidentielle ([Information médicale confidentielle]) : seules comptent les circonstances factuelles utiles.',
          'Article 23 concerns the confidentiality of personal data being processed. It does not by itself establish a data-minimization rule.\n\nIn learning examples, never pair a real identity ([Patient name]), room locator ([Room number]), and confidential clinical status ([Confidential medical status])—keep only verifiable exposure circumstances.',
          'تتناول المادة 23 سرية البيانات الشخصية التي تتم معالجتها، ولا تقرر وحدها قاعدة لتقليل البيانات.\n\nوفي الأمثلة التعليمية لا تجمع أبداً بين هوية حقيقية ([اسم المريض]) وموقع ([رقم الغرفة]) ومعطى طبي سري ([معلومة طبية سرية])؛ فالمطلوب هو الظروف الواقعية المفيدة فقط.',
        ),
        status: 'draft',
        contentCategory: 'educational',
        review: {
          version: '1.2.2',
          sourceReferences: ['source-tunisia-privacy-law-2004-63'],
        },
      }, {
        id: 'lesson-aes-reporting-source',
        type: 'reference_card',
        sourceReferenceIds: ['source-tunisia-privacy-law-2004-63', 'source-guide-national-aes-2025'],
        body: localized(
          'Guide National AES 2025, pp. 13 et 24 ; Loi organique n° 2004-63, Art. 23 (confidentialité des données traitées). Un récit factuel ne vaut pas dépôt de déclaration administrative ni indemnisation ; aucun circuit ou délai n’est défini ici.',
          'National AES Guide 2025, pp. 13 and 24; Organic Law 2004-63, Art. 23 (confidentiality of processed data). A factual note does not file an administrative or compensation claim; no route or deadline is defined here.',
          'الدليل الوطني لحوادث التعرض للدم 2025، ص 13 و24؛ والقانون الأساسي عدد 2004-63، المادة 23 (سرية البيانات المعالجة). لا يُعد الوصف الواقعي تصريحاً إدارياً ولا طلب تعويض، ولا يحدد الدرس مساراً أو مهلة.',
        ),
        status: 'draft',
        contentCategory: 'educational',
        review: {
          version: '1.2.2',
          sourceReferences: ['source-tunisia-privacy-law-2004-63', 'source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-aes-reporting-summary',
        type: 'summary',
        title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
        body: localized(
          'Gardez uniquement les faits observés et les inconnues explicites, sans donnée identifiante, sans blâme et sans confondre ce récit avec une démarche administrative.',
          'Keep only observed facts and explicit unknowns—no identifying details, no blame, and no conflation with administrative filing.',
          'احتفظ بالوقائع الملحوظة والعناصر المجهولة صراحةً، دون معطيات معرّفة أو لوم أو خلط مع الإجراءات الإدارية.',
        ),
        status: 'draft',
        contentCategory: 'educational',
        review: {
          version: '1.2.2',
          sourceReferences: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63'],
        },
      }],
      activityIds: [
        'activity-aes-factual-reporting',
        'activity-aes-reporting-register-matching',
        'activity-aes-reporting-filing-boundary',
        'activity-aes-reporting-constructed-recall',
      ],
      learningSequence: [
        { type: 'section', id: 'lesson-aes-reporting-curiosity' },
        { type: 'section', id: 'lesson-aes-reporting-objective' },
        { type: 'section', id: 'lesson-aes-reporting-introduction' },
        { type: 'section', id: 'lesson-aes-reporting-visual' },
        { type: 'section', id: 'lesson-aes-reporting-explanation' },
        { type: 'section', id: 'lesson-aes-reporting-comparison' },
        { type: 'section', id: 'lesson-aes-reporting-worked-example' },
        { type: 'activity', id: 'activity-aes-factual-reporting' },
        { type: 'section', id: 'lesson-aes-reporting-privacy' },
        { type: 'activity', id: 'activity-aes-reporting-register-matching' },
        { type: 'activity', id: 'activity-aes-reporting-filing-boundary' },
        { type: 'activity', id: 'activity-aes-reporting-constructed-recall' },
        { type: 'section', id: 'lesson-aes-reporting-source' },
        { type: 'section', id: 'lesson-aes-reporting-summary' },
      ],
      glossaryTermIds: [
        'term-aes',
        'term-reporting',
        'term-declaration',
        'term-source-patient',
      ],
      estimatedMinutes: 7,
      status: 'draft',
      contentCategory: 'educational',
      curriculumScope: 'core',
      readinessCategory: 'category_b',
      review: {
        version: '1.2.3',
        sourceReferences: ['source-tunisia-privacy-law-2004-63', 'source-guide-national-aes-2025'],
      },
    }, {
    id: 'lesson-immediate-response-boundary',
    moduleId: 'module-react-immediately',
    title: localized(
      'Distinguer les voies avant l’évaluation professionnelle',
      'Distinguish exposure routes before professional evaluation',
      'تمييز مسارات التعرض قبل التقييم المهني',
    ),
    learningObjectives: [],
    objectiveIds: ['objective-exposure-route-boundary'],
    sections: [{
      id: 'lesson-immediate-response-curiosity',
      type: 'reflection_prompt',
      title: localized('Avant de commencer', 'Before you start', 'قبل أن تبدأ'),
      prompt: localized(
        'En cinq minutes sur un chariot agité, une projection atteint le coin de l’œil et, juste à côté, une piqûre superficielle traverse le gant. Pourquoi distinguer dès la première seconde la voie concernée — tout en laissant le protocole exact à la décision clinique validée ?',
        'Within five minutes on a busy ward cart, fluid splashes toward an eye and a shallow needle prick breaches a glove. Why distinguish the portal right away while still reserving the exact care sequence and products for validated clinical protocols?',
        'خلال دقائق متقاربة في قسم مزدحم، يصل رشاش نحو العين وفي موقف آخر يخترق وخز سطحي القفاز. لماذا يُميَّز مسار التعرض فوراً مع ترك اختيار العلاج الدقيق والمدة للبروتوكول السريري المعتمد؟',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-immediate-response-boundary-objective',
      type: 'learning_objective',
      objectiveId: 'objective-exposure-route-boundary',
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-immediate-response-boundary-visual',
      type: 'image',
      title: localized('Identifier la voie sans improviser la prescription', 'Identify the route without improvising care', 'تحديد المسار دون ارتجال العلاج'),
      assetReference: 'bundled://educational/m2-route-boundary',
      altText: localized(
        'Schéma en deux colonnes : à gauche les trois portes d’entrée factuelles à repérer (cutanée/percutanée, muqueuse, doute cutané), reliées vers la droite à un cadre pointillé réservant le choix d’antiseptique, la durée de rinçage et la décision de soin aux protocoles cliniques validés.',
        'Two-stage diagram: solid cards on the left show the factual exposure portals (percutaneous/skin breach, mucosal splash, uncertain skin integrity) flowing to a dashed clinical boundary reserving antiseptic agents, rinse duration, and care decisions for validated protocols.',
        'مخطط من مرحلتين: تعرض البطاقات المتصلة على اليسار مسارات التعرض الواقعية (عبر الجلد، المخاطية، أو الشك الجلدي) متجهة إلى إطار متقطع يحصر اختيار المطهر ومدة الغسل وقرار العلاج في البروتوكول السريري المعتمد.',
      ),
      caption: localized(
        'Gauche : décrire la voie · Droite (pointillés) : antiseptique et durée réservés aux protocoles validés.',
        'Left: state exposure route · Right (dashed): care agent and rinse timing reserved for validated protocols.',
        'اليسار: توصيف المسار · اليمين (متقطع): المطهر والمدة ضمن البروتوكول المعتمد.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-immediate-response-boundary-explanation',
      type: 'explanatory_text',
      title: localized('Une même exposition, des voies distinctes', 'One exposure event, distinct routes', 'حدث تعرض واحد ومسارات مختلفة'),
      body: localized(
        'Une description professionnelle distingue une atteinte cutanée ou percutanée d’une projection sur une muqueuse. Cette distinction sert à préparer une évaluation professionnelle; elle ne choisit pas elle-même une technique de soins, une durée ou un traitement.',
        'A professional description distinguishes cutaneous or percutaneous injury from a splash onto a mucous membrane. This distinction prepares professional evaluation; it does not itself select a care technique, duration or treatment.',
        'يميّز الوصف المهني إصابة جلدية أو عبر الجلد عن رشاشات تصل إلى غشاء مخاطي. تساعد هذه المتابعة في التقييم المهني، ولا تختار بحد ذاتها تقنية علاجية أو مدة أو دواء.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-immediate-response-boundary-applied',
      type: 'comparison',
      title: localized('Séparer le repérage de la voie et le soin validé', 'Separate route recognition from validated treatment choice', 'فصل تمييز المسار عن اختيار العلاج المعتمد'),
      items: [{
        id: 'boundary-factual-description',
        label: localized('1. Description factuelle', '1. Factual description', '1. الوصف الواقعي'),
        body: localized(
          'Identifier ce qui a été exposé et préciser si la voie est cutanée/percutanée ou muqueuse (Guide pp. 6, 13).',
          'Identify what was contacted and state whether the portal is cutaneous/percutaneous or mucosal (Guide pp. 6, 13).',
          'تحديد موضع التلامس وتوضيح ما إذا كان المسار جلدياً/عبر الجلد أو مخاطياً (الدليل ص 6 و13).',
        ),
      }, {
        id: 'boundary-skin-doubt',
        label: localized('2. Doute sur la barrière', '2. Skin-integrity uncertainty', '2. الشك في سلامة الجلد'),
        body: localized(
          'Si une gerçure ou micro-lésion paraît incertaine, conserver ce doute explicite plutôt que s’auto-écarter.',
          'When chapping or hairline skin breaks look uncertain, record that doubt clearly instead of dismissing the event.',
          'عند الشك في تشقق أو آفة دقيقة، يُسجّل الشك بوضوح دون استبعاد الحالة ذاتياً.',
        ),
      }, {
        id: 'boundary-clinical-decision',
        label: localized('3. Décision clinique réservée', '3. Reserved clinical decision', '3. القرار السريري الحصري'),
        body: localized(
          'Le choix exact d’un antiseptique, d’une durée de rinçage ou d’un traitement relève uniquement du protocole validé.',
          'Selecting specific antiseptic agents, rinse timings, or medical therapy belongs solely to validated clinical protocols.',
          'تحديد المطهر الدقيق أو مدة الشطف أو العلاج يعود حصراً للبروتوكول المعتمد.',
        ),
      }],
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-immediate-response-boundary-warning',
      type: 'warning',
      body: localized(
        'Points cliniques et linguistiques ouverts : cette leçon n’établit ni choix d’antiseptique, ni durée de rinçage muqueux, et conserve en revue bilingue la formulation arabe « هذه المتابعة » en attente de validation formelle.',
        'Open clinical and linguistic boundaries: this lesson sets neither antiseptic choice nor mucosal rinse duration, and keeps the Arabic wording “هذه المتابعة” pending formal bilingual sign-off.',
        'حدود سريرية ولغوية معلّقة: لا يحدد هذا الدرس نوع المطهر ولا مدة الشطف المخاطي، وتبقى مراجعة عبارة «هذه المتابعة» قيد التحكيم اللغوي المعتمد.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-immediate-response-boundary-source',
      type: 'reference_card',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
      body: localized(
        'Guide National AES 2025, pp. 6 et 13 (§7.1–7.2). Le protocole exact de soins, les antiseptiques et les durées restent soumis à l’autorisation clinique tunisienne.',
        'National AES Guide 2025, pp. 6 and 13 (§7.1–7.2). Exact care procedures, antiseptics, and timings remain subject to Tunisian clinical authorization.',
        'الدليل الوطني لحوادث التعرض للدم 2025، ص 6 و13 (§7.1–7.2). يظل البروتوكول التفصيلي والمطهرات والمدد خاضعة للتصديق السريري التونسي.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-immediate-response-boundary-summary',
      type: 'summary',
      title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
      body: localized(
        'Nommez factuellement la voie exposée (cutanée/percutanée, muqueuse ou doute cutané) pour orienter rapidement vers l’évaluation professionnelle, sans improviser de produit ni de durée.',
        'Identify the exposed portal accurately (cutaneous/percutaneous, mucosal, or uncertain barrier) to guide rapid professional assessment without improvising agents or durations.',
        'حدّد المسار الواقعي للتعرض (عبر الجلد أو المخاطي أو شك جلدي) لتهيئة التقييم المهني السريع دون ارتجال مادة مطهرة أو مدة زمنية.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }],
    activityIds: [
      'activity-exposure-route-boundary',
      'activity-m201-route-role-matching',
      'activity-m201-route-handover-scenario',
    ],
    learningSequence: [
      { type: 'section', id: 'lesson-immediate-response-curiosity' },
      { type: 'section', id: 'lesson-immediate-response-boundary-objective' },
      { type: 'section', id: 'lesson-immediate-response-boundary-visual' },
      { type: 'section', id: 'lesson-immediate-response-boundary-explanation' },
      { type: 'section', id: 'lesson-immediate-response-boundary-applied' },
      { type: 'section', id: 'lesson-immediate-response-boundary-warning' },
      { type: 'activity', id: 'activity-exposure-route-boundary' },
      { type: 'activity', id: 'activity-m201-route-role-matching' },
      { type: 'activity', id: 'activity-m201-route-handover-scenario' },
      { type: 'section', id: 'lesson-immediate-response-boundary-source' },
      { type: 'section', id: 'lesson-immediate-response-boundary-summary' },
    ],
    glossaryTermIds: ['term-first-aid', 'term-percutaneous', 'term-mucocutaneous'],
    estimatedMinutes: 6,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    readinessCategory: 'category_b',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'module-react-immediately-lesson-02',
    moduleId: 'module-react-immediately',
    title: localized(
      'Le nettoyage à l’eau courante et au savon : ce que le Guide cite',
      'Cleaning with running water and soap: what the Guide states',
      'فهم ما يذكره الدليل: الماء الجاري والصابون',
    ),
    learningObjectives: [],
    objectiveIds: ['objective-skin-percutaneous-wash'],
    sections: [{
      id: 'module-react-immediately-lesson-02-curiosity',
      type: 'reflection_prompt',
      title: localized('Avant de commencer', 'Before you start', 'قبل أن تبدأ'),
      prompt: localized(
        'En salle de soins, une piqûre au doigt survient. Un collègue évoque « l’eau courante et le savon », sans préciser de durée ni de produit. Que dit exactement le Guide — et qu’est-ce qu’il ne permet pas d’improviser ?',
        'In the treatment room, a finger puncture occurs. A colleague mentions “running water and soap” without naming a duration or product. What does the Guide state exactly — and what must not be improvised?',
        'في قاعة العلاج تحدث وخزة في الإصبع. يذكر زميل «الماء الجاري والصابون» دون تحديد مدة أو منتج. ما الذي ينص عليه الدليل بدقة، وما الذي لا يجوز ارتجاله؟',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'module-react-immediately-lesson-02-objective',
      type: 'learning_objective',
      objectiveId: 'objective-skin-percutaneous-wash',
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'module-react-immediately-lesson-02-explanation',
      type: 'explanatory_text',
      title: localized(
        'Un repère du Guide, pas une conduite complète',
        'A Guide cue, not a complete response protocol',
        'عبارة من الدليل وليست بروتوكولاً كاملاً',
      ),
      body: localized(
        'Après avoir distingué la voie d’exposition (leçon précédente), cette leçon porte sur un geste cité par le Guide national.\n\nPour les piqûres, les blessures ou le contact direct sur peau lésée, le Guide mentionne un nettoyage à l’eau courante avec du savon.\n\nCe repère reste une formulation du texte. Il ne constitue pas une conduite complète à appliquer seule : la suite du passage et les éléments non précisés relèvent d’une validation clinique distincte.',
        'After distinguishing the exposure route (previous lesson), this lesson focuses on one action cited by the national Guide.\n\nFor punctures, injuries or direct contact on damaged skin, the Guide mentions cleaning with running water and soap.\n\nThis cue remains a wording from the text. It is not a complete response protocol to apply on its own: the rest of the passage and unspecified elements require separate clinical validation.',
        'بعد تمييز مسار التعرض (الدرس السابق)، يتناول هذا الدرس إجراءً ورد في الدليل الوطني.\n\nفي حالات الوخز أو الإصابة أو التلامس المباشر مع جلد متضرر، يذكر الدليل التنظيف بالماء الجاري والصابون.\n\nتبقى هذه العبارة صياغة واردة في النص، ولا تشكل بروتوكول استجابة كاملاً يُطبّق بمفرده: فباقي المقطع والعناصر غير المحددة يحتاجان إلى تحقق سريري مستقل.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'module-react-immediately-lesson-02-comparison',
      type: 'comparison',
      title: localized('Trois repères de lecture', 'Three reading cues', 'ثلاثة معايير للقراءة'),
      items: [{
        id: 'm202-compare-cited',
        label: localized('1. Ce que le Guide cite', '1. What the Guide cites', '1. ما يذكره الدليل'),
        body: localized(
          'Nettoyage à l’eau courante avec du savon pour les piqûres, les blessures ou le contact direct sur peau lésée.',
          'Cleaning with running water and soap for punctures, injuries or direct contact on damaged skin.',
          'التنظيف بالماء الجاري والصابون عند الوخز أو الإصابة أو التلامس المباشر مع جلد متضرر.',
        ),
      }, {
        id: 'm202-compare-unspecified',
        label: localized('2. Ce que le passage ne précise pas', '2. What the passage leaves unspecified', '2. ما لم يحدده المقطع'),
        body: localized(
          'Durée chiffrée du rinçage et nom précis d’un antiseptique : ces éléments ne sont pas fixés dans ce passage.',
          'A numbered rinse duration and a specific antiseptic name: these elements are not fixed in this passage.',
          'مدة الشطف الرقمية واسم مطهر محدد: هذان العنصران غير محددين في هذا المقطع.',
        ),
      }, {
        id: 'm202-compare-other-route',
        label: localized('3. Ce qui relève d’une autre situation', '3. What belongs to another situation', '3. ما يخص حالة أخرى'),
        body: localized(
          'Une projection vers l’œil ou une muqueuse suit la voie muqueuse : ce repère cutané ne s’y applique pas.',
          'A splash toward the eye or a mucous membrane follows the mucosal route: this skin cue does not apply to it.',
          'الرشاش نحو العين أو الغشاء المخاطي يتبع المسار المخاطي: ولا تنطبق عليه عبارة الجلد هذه.',
        ),
      }],
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'module-react-immediately-lesson-02-boundary',
      type: 'warning',
      body: localized(
        'Le passage mentionne aussi le rinçage, le séchage et l’application locale d’antiseptiques, sans nommer d’agent ni de durée. La séquence complète et la formulation clinique restent à valider; aucun produit ni temps n’est proposé ici.',
        'The passage also mentions rinsing, drying and local application of antiseptics, without naming an agent or duration. The complete sequence and clinical wording remain subject to review; no product or timing is specified here.',
        'يذكر المقطع أيضاً الشطف والتجفيف والتطبيق الموضعي للمطهرات دون تسمية مادة أو مدة. ولا تزال الصياغة السريرية والتسلسل الكامل بحاجة إلى مراجعة؛ ولا يُقترح هنا منتج أو توقيت.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'module-react-immediately-lesson-02-source',
      type: 'reference_card',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
      body: localized(
        'Guide National AES 2025, p. 13, §7.1. La source primaire soutient uniquement la formulation citée; elle ne fournit ni durée ni choix d’antiseptique.',
        'National AES Guide 2025, p. 13, §7.1. The primary source supports only the cited wording; it provides neither a duration nor an antiseptic choice.',
        'الدليل الوطني لحوادث التعرض للدم 2025، ص. 13، §7.1. يدعم المصدر الأولي العبارة المذكورة فقط؛ ولا يحدد مدة أو نوع مطهر.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'module-react-immediately-lesson-02-summary',
      type: 'summary',
      title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
      body: localized(
        'Retenez la mention exacte du Guide (nettoyage à l’eau courante et au savon pour piqûre, blessure ou peau lésée) tout en réservant durée, antiseptique et séquence complète aux protocoles cliniques validés.',
        'Keep the Guide’s exact cue (cleaning with running water and soap for punctures, wounds, or damaged skin) separate from wash timings, antiseptic choice, or a full sequence awaiting clinical validation.',
        'احتفظ بنص الدليل المحدد (التنظيف بالماء الجاري والصابون عند الوخز أو الجرح أو الجلد المتضرر) مع إبقاء المدة ونوع المطهر والتسلسل الكامل ضمن البروتوكولات المعتمدة.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }],
    activityIds: ['activity-skin-percutaneous-wash', 'activity-skin-percutaneous-wash-scope-matching'],
    learningSequence: [
      { type: 'section', id: 'module-react-immediately-lesson-02-curiosity' },
      { type: 'section', id: 'module-react-immediately-lesson-02-objective' },
      { type: 'section', id: 'module-react-immediately-lesson-02-explanation' },
      { type: 'section', id: 'module-react-immediately-lesson-02-comparison' },
      { type: 'section', id: 'module-react-immediately-lesson-02-boundary' },
      { type: 'activity', id: 'activity-skin-percutaneous-wash' },
      { type: 'activity', id: 'activity-skin-percutaneous-wash-scope-matching' },
      { type: 'section', id: 'module-react-immediately-lesson-02-source' },
      { type: 'section', id: 'module-react-immediately-lesson-02-summary' },
    ],
    glossaryTermIds: ['term-first-aid', 'term-percutaneous'],
    estimatedMinutes: 5,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    readinessCategory: 'category_b',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'module-react-immediately-lesson-04',
    moduleId: 'module-react-immediately',
    title: localized(
      'Repérer les gestes explicitement à proscrire',
      'Identify actions explicitly listed as prohibited',
      'التعرّف على الأفعال التي ينص الدليل صراحة على تجنبها',
    ),
    learningObjectives: [],
    objectiveIds: ['objective-prohibited-gestures'],
    sections: [{
      id: 'module-react-immediately-lesson-04-curiosity',
      type: 'reflection_prompt',
      title: localized('Avant de commencer', 'Before you start', 'قبل أن تبدأ'),
      prompt: localized(
        'Sous le coup du stress juste après une piqûre accidentelle au doigt, un collègue suggère parfois « vite, fais sortir le sang » ou « serre au-dessus ». Ces réflexes figurent-ils justement parmi les gestes explicitement à proscrire à la page 13 (§7.1) du Guide ?',
        'Right after an accidental finger prick, stress can prompt reactions like “make it bleed” or “tie something tight above it.” Are those the very actions explicitly listed as prohibited on page 13 (§7.1) of the Guide?',
        'تحت ضغط التوتر بعد وخز عرضي بالإصبع، قد يقترح البعض «أخرجِ الدم» أو «اربط أعلى الإصبع». هل هذه الأفعال تحديداً ضمن ما ينص الدليل في ص 13 (§7.1) على منعه صراحة؟',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'module-react-immediately-lesson-04-objective',
      type: 'learning_objective',
      objectiveId: 'objective-prohibited-gestures',
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'module-react-immediately-lesson-04-explanation',
      type: 'explanatory_text',
      title: localized(
        'La liste explicite du guide',
        'The guide’s explicit list',
        'القائمة الصريحة الواردة في الدليل',
      ),
      body: localized(
        'Après avoir repéré la voie d’exposition (leçon précédente), cette leçon isole trois gestes explicitement proscrits.\n\nÀ la page 13, §7.1, le Guide national énonce exactement trois gestes à proscrire :\n1. faire saigner ;\n2. sucer la lésion ;\n3. mettre un garrot en amont de la lésion.\n\nRepérer ces trois réflexes dès le premier instant évite d’y céder dans l’urgence. Ce contenu reprend fidèlement la liste source sans ajouter de motif physiologique non sourcé ni statuer sur d’autres gestes hors de ce passage.',
        'After identifying the exposure route (previous lesson), this lesson isolates three explicitly prohibited actions.\n\nOn page 13, §7.1, the national guide explicitly lists three actions to avoid:\n1. making the wound bleed;\n2. sucking the lesion;\n3. placing a tourniquet above the lesion.\n\nRecognizing these three impulses early helps reject them under stress. This lesson stays strictly within the source list without adding unverified physiological claims or judging unlisted gestures.',
        'بعد تمييز مسار التعرض (الدرس السابق)، يعزل هذا الدرس ثلاثة أفعال منصوص على تجنبها صراحة.\n\nفي الصفحة 13، §7.1، يذكر الدليل الوطني صراحة ثلاثة أفعال ينبغي تجنبها:\n1. جعل الجرح ينزف؛\n2. مصّ موضع الإصابة؛\n3. وضع عاصبة أعلى موضع الإصابة.\n\nالتعرّف المبكر عليها يمنع الانسياق لها وقت الارتباك، مع الالتزام بنص القائمة دون إضافة تعليلات غير مسندة أو تعميمات على أفعال غير مذكورة.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.3.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'module-react-immediately-lesson-04-comparison',
      type: 'comparison',
      title: localized('Distinguer la liste explicite des sujets hors périmètre', 'Separate the explicit list from out-of-scope topics', 'فصل القائمة الصريحة عن المواضيع خارج النطاق'),
      items: [{
        id: 'm204-compare-prohibited-list',
        label: localized('Trois gestes proscrits (p. 13, §7.1)', 'Three prohibited actions (p. 13, §7.1)', 'الأفعال الثلاثة الممنوعة (ص 13، §7.1)'),
        body: localized(
          'Faire saigner la lésion · Sucer la lésion · Mettre un garrot en amont de la lésion.',
          'Make the wound bleed · Suck the lesion · Place a tourniquet above the lesion.',
          'جعل الجرح ينزف · مصّ موضع الإصابة · وضع عاصبة أعلى موضع الإصابة.',
        ),
      }, {
        id: 'm204-compare-blocked-scope',
        label: localized('Hors de cette leçon (revue en cours)', 'Outside this lesson (pending review)', 'خارج نطاق هذا الدرس (قيد المراجعة)'),
        body: localized(
          'Le choix d’un antiseptique précis, la durée d’un rinçage oculaire ou d’autres gestes non nommés restent en attente de validation clinique tunisienne.',
          'Specific antiseptic agents, mucosal rinse durations, and actions not named here remain pending Tunisian clinical validation.',
          'اختيار المطهر المحدد ومدة الغسل أو الأفعال غير المذكورة هنا تبقى قيد التحقق السريري التونسي.',
        ),
      }],
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'module-react-immediately-lesson-04-boundary',
      type: 'warning',
      body: localized(
        'Cette liste n’est pas un protocole complet de premiers secours. Elle ne permet pas de conclure sur des gestes non cités ni sur un antiseptique ou une durée ; ces éléments nécessitent une validation clinique distincte.',
        'This list is not a complete first-aid protocol. It establishes no conclusion about unlisted actions, antiseptic choice, or rinse duration, which require separate clinical validation.',
        'هذه القائمة ليست بروتوكول إسعافات كاملاً، ولا تسمح باستنتاجات حول أفعال غير مذكورة أو نوع المطهر أو المدة التي تتطلب مصادقة سريرية مستقلة.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'module-react-immediately-lesson-04-source',
      type: 'reference_card',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
      body: localized(
        'Guide National AES 2025, p. 13, §7.1, « Les gestes suivants sont à proscrire ». Les supports visuels d’illustration de premiers secours demeurent en revue clinique ; la vérification d’une source ne constitue pas une approbation clinique.',
        'National AES Guide 2025, p. 13, §7.1, “The following actions are to be avoided.” Complementary immediate-care visual illustrations remain under clinical review; source verification is not clinical approval.',
        'الدليل الوطني لحوادث التعرض للدم 2025، ص. 13، §7.1، «الأفعال التالية ينبغي تجنبها». تبقى الرسوم المرافقة للرعاية الفورية قيد المراجعة السريرية؛ ولا يعني التحقق من المصدر موافقة سريرية.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'module-react-immediately-lesson-04-summary',
      type: 'summary',
      title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
      body: localized(
        'Rejetez calmement les trois gestes explicitement proscrits par le Guide p. 13 §7.1 (faire saigner, sucer, poser un garrot en amont) sans improviser d’autres consignes cliniques non validées.',
        'Calmly reject the three actions explicitly prohibited in Guide p. 13 §7.1 (make bleed, suck, tourniquet above) without improvising unvalidated clinical rules.',
        'تجنّب بهدوء الأفعال الثلاثة الممنوعة صراحة في الدليل ص 13 §7.1 (جعل الجرح ينزف، المصّ، وضع عاصبة أعلى الإصابة) دون ارتجال إرشادات غير معتمدة.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }],
    activityIds: [
      'activity-prohibited-gestures',
      'activity-prohibited-gestures-scenario',
    ],
    learningSequence: [
      { type: 'section', id: 'module-react-immediately-lesson-04-curiosity' },
      { type: 'section', id: 'module-react-immediately-lesson-04-objective' },
      { type: 'section', id: 'module-react-immediately-lesson-04-explanation' },
      { type: 'section', id: 'module-react-immediately-lesson-04-comparison' },
      { type: 'activity', id: 'activity-prohibited-gestures' },
      { type: 'activity', id: 'activity-prohibited-gestures-scenario' },
      { type: 'section', id: 'module-react-immediately-lesson-04-boundary' },
      { type: 'section', id: 'module-react-immediately-lesson-04-source' },
      { type: 'section', id: 'module-react-immediately-lesson-04-summary' },
    ],
    glossaryTermIds: ['term-first-aid', 'term-percutaneous'],
    estimatedMinutes: 6,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    readinessCategory: 'category_b',
    review: {
      version: '1.3.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'lesson-aes-routes-categories',
    moduleId: 'module-understand-aes',
    title: localized(
      'Routes d’exposition et intégrité cutanée',
      'Exposure routes and skin integrity',
      'مسارات التعرض وسلامة الجلد',
    ),
    learningObjectives: [],
    objectiveIds: ['objective-aes-routes'],
    sections: [{
      id: 'lesson-aes-routes-curiosity',
      type: 'reflection_prompt',
      title: localized('Avant de commencer', 'Before you start', 'قبل أن تبدأ'),
      prompt: localized(
        'Beaucoup associent AES uniquement à une piqûre d’aiguille. Mais qu’en est-il d’une piqûre par aiguille de suture lors d’une fermeture de plaie, ou d’un contact sur une petite gerçure près de l’ongle dont on ignore si l’épiderme est ouvert ?',
        'Many nurses think AES means only a needlestick. What about a suture-needle puncture during wound closure, or blood touching a small cuticle crack whose skin integrity is uncertain?',
        'يربط كثيرون حادث التعرض للدم بوخز الإبرة فقط. لكن ما حكم وخز بإبرة خياطة أثناء إغلاق جرح، أو تلامس دم مع شق صغير قرب الظفر لا يُعرف هل اخترق البشرة؟',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.3.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-aes-routes-objective',
      type: 'learning_objective',
      objectiveId: 'objective-aes-routes',
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-aes-routes-visual',
      type: 'image',
      title: localized('Quatre portes d’entrée à distinguer', 'Four entry contexts to distinguish', 'أربعة مسارات وسياقات جلدية للتمييز'),
      assetReference: 'bundled://exposure-routes',
      altText: localized(
        'Schéma en quatre colonnes : 1. Effraction percutanée par piqûre ou coupure, 2. Projection sur muqueuse (œil, bouche, nez), 3. Contact sur peau lésée (plaie, eczéma, fissure), 4. Peau saine ou micro-lésion incertaine soumise à évaluation clinique.',
        'Four-column diagram: 1. Percutaneous puncture/cut breach, 2. Mucosal splash (eye, mouth, nose), 3. Damaged skin (wound, eczema, fissure), 4. Intact skin vs uncertain micro-lesion requiring clinical review.',
        'مخطط من أربعة أعمدة: 1. اختراق عبر الجلد (وخز أو جرح)، 2. رشاش على الغشاء المخاطي (العين/الفم/الأنف)، 3. جلد متضرر (جرح/إكزيما/شق)، 4. جلد سليم أو آفة دقيقة مشكوك فيها تخضع للتقييم السريري.',
      ),
      caption: localized(
        '1. Percutanée | 2. Muqueuse | 3. Peau lésée | 4. Peau saine / doute → avis clinique.',
        '1. Percutaneous | 2. Mucosal | 3. Damaged skin | 4. Intact skin / uncertainty → clinical review.',
        '1. عبر الجلد | 2. مخاطي | 3. جلد متضرر | 4. جلد سليم / شك ← رأي سريري.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-aes-routes-explanation',
      type: 'explanatory_text',
      title: localized('Quatre situations à distinguer', 'Four situations to distinguish', 'أربع حالات يجب تمييزها'),
      body: localized(
        'Le Guide national (pp. 6 et 13) distingue quatre situations selon la voie d’entrée et l’état cutané :\n• exposition percutanée (piqûre ou coupure) ;\n• exposition muqueuse (projection œil, bouche ou nez) ;\n• contact sur peau lésée (plaie, excoriation, eczéma, fissure) ;\n• contact sur peau apparemment saine.\n\nUne micro-lésion ou gerçure douteuse ne permet أبدًا de s’auto-rassurer sans examen médical.',
        'The national Guide (pp. 6 and 13) distinguishes four situations by entry route and skin status:\n• percutaneous breach (puncture or cut);\n• mucosal splash (eye, mouth, or nose);\n• contact on damaged skin (wound, abrasion, eczema, fissure);\n• contact on apparently intact skin.\n\nAn uncertain crack or micro-lesion must never be self-excluded without clinical assessment.',
        'يميز الدليل الوطني (ص 6 و13) بين أربع حالات وفق مسار الدخول وسلامة الجلد:\n• التعرض عبر الجلد (وخز أو جرح)؛\n• التعرض المخاطي (رشاش نحو العين أو الفم أو الأنف)؛\n• التلامس على جلد متضرر (جرح أو خدش أو إكزيما أو شق)؛\n• التلامس على جلد يبدو سليماً.\n\nولا يسمح أي شق أو آفة دقيقة مشكوك فيها بالاطمئنان الذاتي دون تقييم طبي.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
      },
    }, {
      id: 'lesson-aes-routes-comparison',
      type: 'comparison',
      items: [{
        id: 'route-percutaneous',
        label: localized('1. Percutanée', '1. Percutaneous', '1. عبر الجلد'),
        body: localized('Piqûre ou coupure avec un objet capable de traverser la barrière cutanée.', 'A puncture or cut with an object breaching the skin barrier.', 'وخز أو جرح بأداة تخترق الحاجز الجلدي.'),
      }, {
        id: 'route-mucosal',
        label: localized('2. Muqueuse', '2. Mucosal', '2. مخاطي'),
        body: localized('Projection directe vers l’œil, la bouche ou le nez, même sans effraction cutanée.', 'Direct splash to the eye, mouth, or nose, even without skin puncture.', 'رشاش مباشر نحو العين أو الفم أو الأنف حتى دون وخز جلدي.'),
      }, {
        id: 'route-damaged-skin',
        label: localized('3. Peau lésée', '3. Damaged skin', '3. جلد متضرر'),
        body: localized('Plaie, excoriation, eczéma ou fissure visible ou suspectée sur la zone atteinte.', 'A wound, excoriation, eczema, or visible or suspected fissure at the contact site.', 'جرح أو خدش أو إكزيما أو شق ظاهر أو مشتبه به في موضع التلامس.'),
      }, {
        id: 'route-intact-skin',
        label: localized('4. Peau saine (avec réserve)', '4. Intact skin (bounded)', '4. جلد سليم (بحدود)'),
        body: localized('Une barrière réellement intacte diffère d’une brèche, mais seule l’évaluation professionnelle tranche lorsqu’une micro-lésion reste douteuse.', 'A truly intact barrier differs from a breach, yet only professional assessment decides when a micro-lesion may exist.', 'يختلف الحاجز السليم حقاً عن الاختراق، غير أن التقييم المهني وحده يفصل عند احتمال وجود آفة دقيقة.'),
      }],
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-aes-routes-boundary',
      type: 'warning',
      body: localized(
        'Point en attente de validation clinique : la définition exacte des seuils entre peau saine, micro-lésion et peau lésée relève de la revue clinique tunisienne et ne doit أبدًا servir à s’auto-exclure d’une consultation.',
        'Pending clinical adjudication: exact thresholds separating intact skin, micro-lesions, and damaged skin await Tunisian clinical sign-off and must never be used to self-exclude from evaluation.',
        'مسألة قيد البت السريري: تحديد الفاصل الدقيق بين الجلد السليم والآفة الدقيقة والجلد المتضرر ينتظر المصادقة السريرية التونسية ولا يُستعمل أبداً لاستبعاد الاستشارة الطبية.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-aes-routes-source',
      type: 'reference_card',
      sourceReferenceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
      body: localized(
        'Guide National AES 2025, pp. 6 et 13 ; DSSB/PNLS ARV 2020/2022. Les seuils entre peau saine et peau lésée ainsi que la terminologie bilingue restent soumis à revue clinique et linguistique tunisienne avant publication.',
        'National AES Guide 2025, pp. 6 and 13; DSSB/PNLS ARV 2020/2022. Intact-vs-damaged skin boundaries and bilingual terminology await Tunisian clinical and linguistic review before publication.',
        'الدليل الوطني لحوادث التعرض للدم 2025، ص 6 و13؛ ودليل مضادات الفيروسات القهقرية 2020/2022. تظل حدود سلامة الجلد والمصطلحات قيد المراجعة السريرية واللغوية التونسية قبل النشر.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
      },
    }, {
      id: 'lesson-aes-routes-summary',
      type: 'summary',
      title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
      body: localized(
        'Distinguez percutanée, muqueuse, peau lésée et peau saine sans réduire l’AES aux seules aiguilles, et sollicitez un avis médical dès qu’une atteinte ou micro-lésion est incertaine.',
        'Distinguish percutaneous, mucosal, damaged skin, and intact skin without reducing AES to needles alone, and seek medical review whenever skin integrity is uncertain.',
        'ميّز بين المسار عبر الجلد والمخاطي والجلد المتضرر والسليم دون حصر الحادث في الإبر، واطلب التقييم الطبي عند أي شك في سلامة الجلد.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }],
    activityIds: [
      'activity-aes-routes',
      'activity-aes-routes-matching',
      'activity-aes-routes-scenario',
    ],
    learningSequence: [
      { type: 'section', id: 'lesson-aes-routes-curiosity' },
      { type: 'section', id: 'lesson-aes-routes-objective' },
      { type: 'section', id: 'lesson-aes-routes-visual' },
      { type: 'section', id: 'lesson-aes-routes-explanation' },
      { type: 'section', id: 'lesson-aes-routes-comparison' },
      { type: 'section', id: 'lesson-aes-routes-boundary' },
      { type: 'activity', id: 'activity-aes-routes' },
      { type: 'activity', id: 'activity-aes-routes-matching' },
      { type: 'activity', id: 'activity-aes-routes-scenario' },
      { type: 'section', id: 'lesson-aes-routes-source' },
      { type: 'section', id: 'lesson-aes-routes-summary' },
    ],
    glossaryTermIds: ['term-percutaneous', 'term-mucocutaneous', 'term-aes'],
    estimatedMinutes: 6,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    readinessCategory: 'category_b',
    review: {
      version: '1.3.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    },
  }, {
    id: 'lesson-professional-consultation-boundary',
    moduleId: 'module-consult-promptly',
    title: localized(
      'Pourquoi consulter un professionnel après une AES',
      'Why seek professional consultation after a blood exposure',
      'لماذا يلزم طلب استشارة مهنية بعد التعرض للدم',
    ),
    learningObjectives: [],
    objectiveIds: ['objective-professional-consultation-boundary'],
    sections: [{
      id: 'lesson-professional-consultation-curiosity',
      type: 'reflection_prompt',
      title: localized('Avant de commencer', 'Before you start', 'قبل أن تبدأ'),
      prompt: localized(
        'Après avoir lavé une piqûre au doigt en garde du soir, un collègue suggère : « Tu as déjà noté l’heure, et tu peux regarder le dossier du patient au poste pour te rassurer et attendre demain. » Quelles deux confusions de rôles se cachent dans ce réflexe ?',
        'Right after washing a finger prick on evening shift, a colleague says: “You already wrote down the time—just check the patient’s chart at the desk to reassure yourself and wait until morning.” Which two role confusions hide inside that impulse?',
        'بعد غسل وخز بالإصبع في نوبة مسائية، يقول زميل: «لقد دوّنت التوقيت؛ يمكنك مطالعة ملف المريض بالمكتب للاطمئنان والانتظار إلى الغد.» ما الخلطان بين الأدوار في هذا التصرف؟',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-professional-consultation-objective',
      type: 'learning_objective',
      objectiveId: 'objective-professional-consultation-boundary',
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-professional-consultation-visual',
      type: 'image',
      title: localized('Préparer les 5 repères sans remplacer le médecin référent', 'Preparing 5 cues without replacing the referring physician', 'إعداد 5 معطيات دون الحلول محل الطبيب المرجعي'),
      assetReference: 'bundled://educational/m3-consultation-handover',
      altText: localized(
        'Schéma en deux blocs et une limite : à gauche les « 5 repères + 1 vérité » préparés factuellement par le soignant (heure, voie, fluide/objet, gestes initiaux, contexte personnel connu, et incertitudes) ; à droite les trois attributions du médecin référent (recueil autorisé source/victime, évaluation du risque, prescription du bilan et TPE si indiqué) ; en bas le bandeau pointillé excluant circuits locaux inventés, délais chiffrés en attente de validation et accès direct au dossier source.',
        'Two-stage diagram plus boundary bar: left card outlines “5 cues + 1 truth” prepared factually by the exposed nurse (time, route, fluid/device, first response done, personal context if known, plus explicit unknowns); right card shows the three referring-physician §7.3 roles (authorized source/victim collection, transmission-risk assessment, indicated initial labs/PEP prescription); bottom dashed strip bars invented local phone routes, unvalidated urgency cutoffs, and direct chart lookup.',
        'مخطط من كتلتين وحد فاصل: يعرض اليسار 5 معطيات واقعية مع ما هو مجهول يعدّها الممرض، ويعرض اليمين مهام الطبيب المرجعي الثلاث (§7.3: جمع المعطيات المخول، تقييم الخطر، ووصف الفحوصات والوقاية عند اللزوم)، ويحظر الشريط المتقطع الأسفل اختراع مسارات محلية أو مهل زمنية غير معتمدة أو الاطلاع الذاتي على ملف المصدر.',
      ),
      caption: localized(
        '5 repères + 1 vérité -> Évaluation médecin référent (§7.3) | Hors leçon : circuits locaux, délais chiffrés et dossier source.',
        '5 cues + 1 truth -> Referring physician (§7.3) | Out of scope: local routes, cutoffs, source charts.',
        '5 معطيات + المجهول ← تقييم الطبيب المرجعي (§7.3) | خارج الدرس: المسارات المحلية والمهل غير المعتمدة وملف المصدر.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-professional-consultation-explanation',
      type: 'explanatory_text',
      title: localized('Préparer les faits, confier la décision au médecin référent', 'Prepare factual cues, entrust clinical decisions to the referring physician', 'تهيئة الوقائع وإسناد القرار للطبيب المرجعي'),
      body: localized(
        'Selon le Guide national (p. 13, §§7.2–7.3), décrire clairement l’événement prépare la consultation. Cela ne remplace أبدًا l’examen médical.\n\nCôté soignant — « 5 repères + 1 vérité » :\n1. heure approximative ;\n2. voie (percutanée, muqueuse ou peau lésée) ;\n3. fluide ou matériel en cause ;\n4. gestes initiaux effectués ou non ;\n5. antécédents connus (dont VHB si connu), plus ce qui reste inconnu.\n\nCôté médecin référent (§7.3) :\n• recueil autorisé des données source/victime ;\n• évaluation du risque infectieux ;\n• prescription du bilan ou du TPE si indiqué.',
        'Under the national Guide (p. 13, §§7.2–7.3), accurate factual cues prepare the consultation. They never replace medical assessment.\n\nExposed nurse — “5 cues + 1 truth”:\n1. approximate time;\n2. route (percutaneous, mucosal, or damaged skin);\n3. fluid or device involved;\n4. initial washing or actions done or omitted;\n5. known personal context (e.g., HBV history if known), plus explicit unknowns.\n\nReferring physician (§7.3):\n• authorized source/victim data collection;\n• infection-risk assessment;\n• indicated baseline labs or PEP prescription.',
        'وفقاً للدليل الوطني (ص 13، §§7.2–7.3)، يهيّئ الوصف الدقيق للاستشارة، ولا يعوّض التقييم الطبي أبداً.\n\nدور الممرض — «5 معطيات + ما هو مجهول»:\n1. التوقيت التقريبي؛\n2. المسار (عبر الجلد أو مخاطي أو جلد متضرر)؛\n3. السائل أو الأداة؛\n4. التصرف الأولي المتخذ أو غير المتخذ؛\n5. المعطيات الشخصية المعروفة (مثل التلقيح إن عُرف)، مع بيان ما لم يُحدد.\n\nدور الطبيب المرجعي (§7.3):\n• جمع المعطيات بشكل مخوّل؛\n• تقييم خطر العدوى؛\n• وصف الفحوصات أو الوقاية بعد التعرض عند الاقتضاء.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.3.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-professional-consultation-example',
      type: 'comparison',
      title: localized('Distinguer trois rôles complémentaires', 'Separate three distinct responsibilities', 'التمييز بين ثلاثة أدوار متكاملة'),
      items: [{
        id: 'consultation-factual-input',
        label: localized('1. Préparation factuelle (« 5 repères + 1 vérité »)', '1. Nurse factual prep (“5 cues + 1 truth”)', '1. تحضير الممرض الواقعي'),
        body: localized(
          'Exposer l’heure approximative, la voie, le fluide/objet, les premiers gestes et les inconnues sans supposer le statut sérologique.',
          'Present approximate time, route, fluid/device, initial actions, and explicit unknowns without assuming serostatus.',
          'عرض التوقيت والمسار والسائل والتصرفات الأولية وما هو مجهول دون افتراض الحالة المصلية.',
        ),
      }, {
        id: 'consultation-clinical-assessment',
        label: localized('2. Évaluation médecin référent (§7.3)', '2. Referring physician role (§7.3)', '2. دور الطبيب المرجعي (§7.3)'),
        body: localized(
          'Recueil autorisé des données source/victime, évaluation du risque infectieux et prescription du bilan initial ou du TPE si indiqué.',
          'Authorized collection of source/victim data, infection-risk evaluation, and indicated baseline lab or PEP prescription.',
          'جمع مخوّل لمعطيات المصدر والمصاب وتقييم خطر العدوى ووصف الفحص الأولي والوقاية عند اللزوم.',
        ),
      }, {
        id: 'consultation-privacy-boundary',
        label: localized('3. Limite confidentialité & circuits (Art. 23)', '3. Confidentiality & local routes (Art. 23)', '3. السرية والمسار المحلي المعتمد'),
        body: localized(
          'Ne pas consulter soi-même le dossier du patient source ni substituer des démarches administratives au recours médical approuvé.',
          'Do not look up the source patient’s chart independently or replace approved urgent medical circuits with guesswork.',
          'عدم الاطلاع الذاتي على ملف المريض المصدر وعدم تعويض المسار الطبي المعتمد باجتهاد شخصي.',
        ),
      }],
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63'],
      },
    }, {
      id: 'lesson-professional-consultation-scope',
      type: 'warning',
      body: localized(
        'Ce contenu ne donne aucun numéro, service, délai chiffré universel ou méthode d’autodiagnostic. Les fenêtres exactes (urgence clinique vs déclaration administrative) et l’articulation officielle des rôles professionnels restent soumises aux procédures validées.',
        'This lesson gives no phone number, unit name, universal timing cutoff, or self-diagnosis rule. Exact timing thresholds (urgent clinical consultation vs administrative filing) and formal occupational-role terminology await approved clinical and bilingual validation.',
        'لا يقدّم هذا الدرس رقماً أو قسماً أو مهلة رقمية موحدة أو تشخيصاً ذاتياً؛ وتبقى المهل الدقيقة وتوزيع الأدوار المهنية خاضعة للبروتوكولات والمصادقة المعتمدة.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-professional-consultation-source',
      type: 'reference_card',
      sourceReferenceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022', 'source-tunisia-privacy-law-2004-63'],
      body: localized(
        'Guide National AES 2025, p. 13 §§7.2–7.3 ; DSSB/PNLS ARV 2020/2022 ; Loi organique n° 2004-63 Art. 23. Justifie le recours médical référent et la séparation des rôles sans définir de circuit local ni de délai chiffré.',
        'National AES Guide 2025, p. 13 §§7.2–7.3; DSSB/PNLS ARV 2020/2022; Organic Law 2004-63 Art. 23. Supports physician-led assessment and role boundaries without specifying local directories or fixed deadlines.',
        'الدليل الوطني لحوادث التعرض للدم 2025، ص 13 §§7.2–7.3؛ ودليل مضادات الفيروسات القهقرية؛ والقانون 2004-63 المادة 23. يدعم التقييم الطبي والفصل بين الأدوار دون تحديد مسار محلي أو مهلة رقمية.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022', 'source-tunisia-privacy-law-2004-63'],
      },
    }, {
      id: 'lesson-professional-consultation-summary',
      type: 'summary',
      title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
      body: localized(
        'Préparez « 5 repères + 1 vérité » pour accélérer l’anamnèse sans vous auto-évaluer ni consulter le dossier source ; confiez l’analyse du risque et les prescriptions au médecin référent selon le circuit approuvé.',
        'Prepare “5 cues + 1 truth” to inform care clearly without self-diagnosing or opening source records; leave transmission-risk evaluation and prescriptions to the referring physician via approved facility pathways.',
        'حضّر «5 معطيات + ما هو مجهول» لتسهيل الاستشارة دون تشخيص ذاتي أو فتح ملف المصدر، وأسند تقييم الخطر ووصف الفحوصات أو الوقاية للطبيب المرجعي عبر المسار المعتمد.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }],
    activityIds: [
      'activity-professional-consultation-boundary',
      'activity-m301-role-separation-matching',
      'activity-m301-consultation-prep-scenario',
    ],
    learningSequence: [
      { type: 'section', id: 'lesson-professional-consultation-curiosity' },
      { type: 'section', id: 'lesson-professional-consultation-objective' },
      { type: 'section', id: 'lesson-professional-consultation-visual' },
      { type: 'section', id: 'lesson-professional-consultation-explanation' },
      { type: 'section', id: 'lesson-professional-consultation-example' },
      { type: 'section', id: 'lesson-professional-consultation-scope' },
      { type: 'activity', id: 'activity-professional-consultation-boundary' },
      { type: 'activity', id: 'activity-m301-role-separation-matching' },
      { type: 'activity', id: 'activity-m301-consultation-prep-scenario' },
      { type: 'section', id: 'lesson-professional-consultation-source' },
      { type: 'section', id: 'lesson-professional-consultation-summary' },
    ],
    glossaryTermIds: ['term-consultation', 'term-source-patient', 'term-declaration'],
    estimatedMinutes: 7,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    readinessCategory: 'category_b',
    review: {
      version: '1.3.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022', 'source-tunisia-privacy-law-2004-63'],
    },
  }, {
    id: 'lesson-professional-follow-up-boundary',
    moduleId: 'module-understand-followup',
    title: localized(
      'Pourquoi le suivi relève du professionnel',
      'Why follow-up belongs to professional care',
      'لماذا تخضع المتابعة للرعاية المهنية',
    ),
    learningObjectives: [],
    objectiveIds: ['objective-professional-follow-up-boundary'],
    sections: [{
      id: 'lesson-professional-follow-up-curiosity',
      type: 'reflection_prompt',
      title: localized('Avant de commencer', 'Before you start', 'قبل أن تبدأ'),
      prompt: localized(
        'Deux semaines après une première consultation post-AES, une infirmière se sent parfaitement en forme, n’a aucun symptôme et trouve la charge du service trop lourde pour revenir au rendez-vous prévu. Pourquoi l’absence de symptôme ne signifie-t-elle أبدًا que le suivi est terminé ?',
        'Two weeks after an initial post-AES visit, a nurse feels completely well, has zero symptoms, and considers skipping the next follow-up because the unit is busy. Why does feeling fine never mean follow-up is finished?',
        'بعد أسبوعين من الاستشارة الأولى بعد حادث التعرض، تشعر ممرضة بأنها بخير تماماً ولا تشكو أي أعراض، فتفكر في تأجيل الموعد بسبب ضغط القسم. لماذا لا يعني غياب الأعراض أبداً انتهاء المتابعة؟',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-baraketi-2026'],
      },
    }, {
      id: 'lesson-professional-follow-up-objective',
      type: 'learning_objective',
      objectiveId: 'objective-professional-follow-up-boundary',
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-baraketi-2026'],
      },
    }, {
      id: 'lesson-professional-follow-up-visual',
      type: 'image',
      title: localized('Les cinq dimensions du suivi professionnel', 'Five coordinated follow-up dimensions', 'الأبعاد الخمسة المنسقة للمتابعة المهنية'),
      assetReference: 'bundled://educational/m4-followup-continuity',
      altText: localized(
        'Schéma en deux zones et une barrière : à gauche cinq dimensions coordonnées (suivi clinique, biologique, accompagnement thérapeutique, soutien psychologique et continuité du dossier) convergeant vers un plan réévalué par le professionnel habilité ; en bas un bandeau pointillé barre l’idée reçue « se sentir bien = suivi terminé ».',
        'Diagram with five follow-up blocks on the left (clinical review, lab follow-up, therapy tolerance, psychological support, and care continuity) converging toward an authorized clinician plan on the right, while a dashed bottom bar crosses out “feeling fine = follow-up complete.”',
        'مخطط من جزأين وحاجز تنبيه: يعرض اليسار خمسة أبعاد متكاملة للمتابعة تتجه نحو خطة تقييم يقودها المهني المخوّل، بينما يحظر الشريط المتقطع الأسفل فكرة «الشعور بالتحسن = انتهاء المتابعة».',
      ),
      caption: localized(
        '5 dimensions coordonnées -> Plan médical suivi (calendriers réservés) | ≠ « Aucun symptôme = fini ».',
        '5 coordinated dimensions -> Clinician-led follow-up (timetables pending review) | ≠ “No symptoms = done.”',
        '5 أبعاد منسقة ← خطة متابعة طبية (المواعيد قيد المراجعة) | ≠ «غياب الأعراض = انتهاء المتابعة».',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-baraketi-2026'],
      },
    }, {
      id: 'lesson-professional-follow-up-explanation',
      type: 'explanatory_text',
      title: localized('Continuer au-delà de la consultation initiale', 'Continuing beyond the first visit', 'الاستمرار بعد الاستشارة الأولى'),
      body: localized(
        'D’après le Guide national (p. 17 §7.4, p. 18 §7.5 et p. 19 §7.6), le suivi après une AES prolonge l’évaluation initiale. Son contenu dépend du niveau de risque et du statut de la source, et il est défini par le professionnel habilité — jamais par la personne exposée seule.\n\nLes cinq dimensions complémentaires du suivi (clinique, biologique, thérapeutique lorsque prescrit, soutien psychologique, continuité informationnelle et confidentialité) sont détaillées dans la leçon consacrée aux cinq dimensions du suivi « Que comprend le suivi médical ? ». Cette première leçon établit seulement que le suivi relève du professionnel, qu’il ne s’interrompt pas sur une impression subjective, et que l’adaptation individuelle traverse toutes les dimensions sans être une sixième dimension.\n\nDes données tunisiennes récentes montrent aussi que l’abandon survient fréquemment sans réévaluation (Baraketi et al., 2026, portée bibliographique).\n\nRepère clé : se sentir bien ne remplace أبدًا l’avis du professionnel autorisé.',
        'Under the national Guide (p. 17 §7.4, p. 18 §7.5, and p. 19 §7.6), post-AES follow-up continues initial assessment. Its content depends on exposure risk and source status, and is defined by the authorized professional — never by the exposed worker alone.\n\nThe five complementary follow-up dimensions (clinical, biological, therapeutic when prescribed, psychological support, informational continuity and confidentiality) are detailed in the lesson devoted to the five dimensions "What does medical follow-up include?". This first lesson establishes only that follow-up belongs to the professional, that it must not be interrupted on a subjective impression, and that individual adaptation runs across all five dimensions without being a sixth dimension.\n\nTunisian research also documents early discontinuation barriers (Baraketi et al., 2026, abstract scope only).\n\nKey cue: feeling well never replaces the authorized professional’s assessment.',
        'بحسب الدليل الوطني (ص 17 §7.4 وص 18 §7.5 وص 19 §7.6)، تواصل المتابعة التقييم الأولي. ويعتمد محتواها على مستوى الخطر وحالة المصدر، وتُحدّد من قبل المختص المخوّل — وليس الشخص المعرّض وحده.\n\nالأبعاد الخمسة المتكاملة للمتابعة (المتابعة السريرية، والمتابعة المخبرية، والمتابعة العلاجية عند وصف العلاج، والدعم النفسي، واستمرارية المعلومات والسرية) مفصّلة في الدرس المخصص للأبعاد الخمسة للمتابعة «ماذا تشمل المتابعة الطبية؟». وهذا الدرس الأول يؤكّد فقط أن المتابعة تختص بالمختص المهني، ولا تنقطع بناءً على انطباع ذاتي، وأن التكيّف الفردي يمتد عبر الأبعاد الخمسة دون أن يكون بعداً سادساً.\n\nوتبين معطيات بحثية تونسية تكرار الانقطاع المبكر عن المتابعة (Baraketi وآخرون، 2026، ضمن حدود الملخص الببليوغرافي فقط).\n\nمعيار أساسي: التحسن الذاتي لا يعوّض رأي المهني المخوّل أبداً.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.3.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-baraketi-2026', 'source-tunisia-privacy-law-2004-63'],
      },
    }, {
      id: 'lesson-professional-follow-up-example',
      type: 'comparison',
      title: localized('Repérer les responsabilités et éviter l’abandon', 'Distinguish roles and guard against early drop-off', 'تمييز المسؤوليات وتجنب الانقطاع المبكر'),
      items: [{
        id: 'follow-up-recorded-event',
        label: localized('1. Rôle d’observance & coordination', '1. Continuity & appointment role', '1. دور الالتزام والتنسيق'),
        body: localized(
          'Honorer les rendez-vous fixés et signaler toute contrainte ou effet indésirable à l’équipe référente.',
          'Keep scheduled check-ins and report logistical obstacles or tolerability concerns to the care team.',
          'الالتزام بالمواعيد المقررة وإبلاغ الفريق المرجعي بأي عائق أو عرض غير مرغوب.',
        ),
      }, {
        id: 'follow-up-clinician-plan',
        label: localized('2. Les 5 dimensions du plan médical', '2. Clinician-defined plan across 5 dimensions', '2. الأبعاد الخمسة بقيادة الطبيب'),
        body: localized(
          'Le clinicien ajuste les dimensions clinique, biologique, thérapeutique, psychologique et organisationnelle selon l’évolution.',
          'An authorized clinician tailors clinical, lab, therapy, psychological, and continuity steps as context evolves.',
          'يكيف الطبيب المختص الجوانب السريرية والمخبرية والعلاجية والنفسية والتنظيمية وفق تطور الحالة.',
        ),
      }, {
        id: 'follow-up-out-of-scope',
        label: localized('3. Calendriers hors périmètre', '3. Reserved lab timetables', '3. الجداول الزمنية المعلقة'),
        body: localized(
          'Cette leçon n’énonce ni dates chiffrées de sérologies, ni seuils d’anticorps, ni calendrier figé.',
          'This lesson teaches no fixed monthly/weekly lab timetable, antibody titer cutoff, or self-interpretation rule.',
          'لا يحدد الدرس مواعيد رقمية للفحوصات أو عتبات مخبرية أو تفسيراً ذاتياً.',
        ),
      }],
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-professional-follow-up-warning',
      type: 'warning',
      body: localized(
        'Points ouverts en revue : les calendriers précis de bilans sérologiques et de rappel VHB ainsi que l’identification bibliographique complète de l’étude Baraketi 2026 restent en attente de vérification clinique et documentaire ; aucune échéance chiffrée ni interprétation autonome n’est fournie.',
        'Pending clinical and editorial verification: exact serology schedules, HBV follow-up thresholds, and full bibliographic verification of Baraketi 2026 remain unadjudicated; no fixed lab timetable or self-interpretation is given here.',
        'نقاط قيد المراجعة: تبقى الجداول الدقيقة للفحوصات المصلية ومراقبة التلقيح والتحقق التوثيقي الكامل من مرجع Baraketi 2026 بانتظار البت السريري والتوثيقي؛ ولا يقدم هذا الدرس مواعيد رقمية أو تفسيراً ذاتياً.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-baraketi-2026'],
      },
    }, {
      id: 'lesson-professional-follow-up-source',
      type: 'reference_card',
      sourceReferenceIds: ['source-guide-national-aes-2025', 'source-baraketi-2026', 'source-tunisia-privacy-law-2004-63'],
      body: localized(
        'Guide National AES 2025, p. 17 §7.4, p. 18 §7.5 et p. 19 §7.6 ; Loi organique n° 2004-63 (art. 23, confidentialité des données uniquement) ; Baraketi et al. 2026 (portée bibliographique, vérification documentaire en cours). Appuie le sens du suivi professionnel sans fixer de calendrier universel.',
        'National AES Guide 2025, p. 17 §7.4, p. 18 §7.5, and p. 19 §7.6; Organic Law No. 2004-63 (Art. 23, data confidentiality only); Baraketi et al. 2026 (bibliographic scope, documentary verification pending). Supports the purpose of professional follow-up without setting a universal schedule.',
        'الدليل الوطني لحوادث التعرض للدم 2025، ص 17 §7.4 وص 18 §7.5 وص 19 §7.6؛ والقانون الأساسي عدد 63 لسنة 2004 (الفصل 23، سرية المعطيات فقط)؛ وBaraketi وآخرون 2026 (نطاق ببليوغرافي، والتحقق التوثيقي جارٍ). يدعم معنى المتابعة المهنية دون فرض جدول زمني موحد.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.3.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-baraketi-2026', 'source-tunisia-privacy-law-2004-63'],
      },
    }, {
      id: 'lesson-professional-follow-up-summary',
      type: 'summary',
      title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
      body: localized(
        'Le suivi post-AES coordonne cinq dimensions complémentaires et reste réévalué par le clinicien autorisé : se sentir bien sans symptôme ou manquer de temps ne clôture أبدًا un suivi médical.',
        'Post-AES follow-up coordinates five complementary dimensions led by authorized clinicians: feeling well with zero symptoms or busy shifts never replaces medical sign-off to close follow-up.',
        'تنسّق المتابعة بعد التعرض خمسة أبعاد متكاملة بقيادة الطبيب المخوّل؛ ولا يعني غياب الأعراض أو انشغال النوبة إنهاء المتابعة دون رأي طبي.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-baraketi-2026'],
      },
    }],
    activityIds: [
      'activity-professional-follow-up-boundary',
      'activity-m401-dimensions-matching',
      'activity-m401-followup-discontinuation-scenario',
    ],
    learningSequence: [
      { type: 'section', id: 'lesson-professional-follow-up-curiosity' },
      { type: 'section', id: 'lesson-professional-follow-up-objective' },
      { type: 'section', id: 'lesson-professional-follow-up-visual' },
      { type: 'section', id: 'lesson-professional-follow-up-explanation' },
      { type: 'section', id: 'lesson-professional-follow-up-example' },
      { type: 'section', id: 'lesson-professional-follow-up-warning' },
      { type: 'activity', id: 'activity-professional-follow-up-boundary' },
      { type: 'activity', id: 'activity-m401-dimensions-matching' },
      { type: 'activity', id: 'activity-m401-followup-discontinuation-scenario' },
      { type: 'section', id: 'lesson-professional-follow-up-source' },
      { type: 'section', id: 'lesson-professional-follow-up-summary' },
    ],
    glossaryTermIds: ['term-medical-follow-up', 'term-serology', 'term-source-patient'],
    estimatedMinutes: 7,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    readinessCategory: 'category_b',
    review: {
      version: '1.3.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-baraketi-2026', 'source-tunisia-privacy-law-2004-63'],
    },
  }, {
    id: 'module-understand-followup-lesson-02',
    moduleId: 'module-understand-followup',
    title: localized(
      'Que comprend le suivi médical ?',
      'What does medical follow-up include?',
      'ماذا تشمل المتابعة الطبية؟',
    ),
    learningObjectives: [],
    objectiveIds: ['objective-followup-five-dimensions'],
    sections: [{
      id: 'lesson-m402-curiosity',
      type: 'reflection_prompt',
      title: localized('Avant de commencer', 'Before you start', 'قبل أن تبدأ'),
      prompt: localized(
        'Deux infirmières subissent toutes deux une piqûre accidentelle au doigt au cours du même service. L’une a rendez-vous dans trois jours, l’autre n’a aucune convocation écrite et on lui a dit de « revenir si un problème apparaît ». Les deux situations méritent-elles le même suivi médical ?',
        'Two nurses both suffer an accidental finger prick during the same shift. One has an appointment in three days; the other has no written summons and was told to “come back if a problem appears.” Do both situations deserve the same medical follow-up?',
        'تعرضت ممرضتان لوخزة إصبع عرضية خلال نفس النوبة. لدى إحداهما موعد بعد ثلاثة أيام، بينما لا تملك الأخرى استدعاءً كتابيًا قيل لها: «عودي إذا ظهرت مشكلة». هل تستحق الحالتان نفس المتابعة الطبية؟',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m402-objective',
      type: 'learning_objective',
      objectiveId: 'objective-followup-five-dimensions',
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m402-retrieval',
      type: 'explanatory_text',
      title: localized('Ce que vous avez déjà repéré', 'What you already recognized', 'ما سبق أن تعرّفت إليه'),
      body: localized(
        'Dans la leçon précédente (M4-01), vous avez vu que le suivi post-AES relève du professionnel de santé et non d’une décision personnelle. Le suivi s’appuie sur cinq dimensions complémentaires qui se complètent sans être cinq étapes obligatoires pour chaque personne exposée.',
        'In the previous lesson (M4-01), you saw that post-AES follow-up belongs to the health professional, not to a personal decision. Follow-up rests on five complementary dimensions that complete each other without being five mandatory steps for every exposed person.',
        'في الدرس السابق (M4-01)، رأيت أن المتابعة بعد حادث التعرض للدم تختص بمختص الرعاية الصحية وليست قراراً شخصيًا. وتعتمد المتابعة على خمسة أبعاد متكاملة تكمل بعضها البعض دون أن تكون خمس خطوات إلزامية لكل شخص معرّض.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m402-visual',
      type: 'image',
      title: localized('Les cinq dimensions du suivi et leurs liens', 'Five follow-up dimensions and their links', 'الأبعاد الخمسة للمتابعة وروابطها'),
      assetReference: 'bundled://educational/m4-followup-dimensions',
      altText: localized(
        'Schéma de cinq blocs disposés en anneau et reliés par des flèches à double sens (suivi clinique, suivi biologique, suivi thérapeutique lorsque prescrit, soutien psychologique, continuité informationnelle et communicationnelle), avec une zone centrale représentant l’adaptation individuelle qui traverse les cinq dimensions.',
        'Diagram of five blocks arranged in a ring and connected by two-way arrows (clinical follow-up, biological follow-up, therapeutic follow-up when prescribed, psychological support, informational and communication continuity), with a central area representing individual adaptation across all five dimensions.',
        'مخطط لخمسة كتل مرتبة في حلقة ومتصلة بأسهم ذات اتجاهين (المتابعة السريرية، المتابعة المخبرية، المتابعة العلاجية إذا وصفت، الدعم النفسي، استمرارية المعلومات والاتصال)، مع منطقة مركزية تمثّل التكيّف الفردي الذي يشمل الأبعاد الخمسة.',
      ),
      caption: localized(
        'Cinq dimensions coordonnées, pas un calendrier fixe | Adaptation à chaque situation',
        'Five coordinated dimensions, not a fixed schedule | Adaptation to each situation',
        'أبعاد منسقة، وليست جدولاً ثابتًا | تكيّف حسب كل حالة',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m402-clinical',
      type: 'explanatory_text',
      title: localized('1. Suivi clinique', '1. Clinical follow-up', '1. المتابعة السريرية'),
      body: localized(
        'Le suivi clinique est l’évaluation et l’observation professionnelles de l’état de santé de la personne exposée après l’exposition. Le professionnel regarde la zone concernée, recueille les circonstances factuelles et décide avec vous de la suite sans que vous ayez à choisir vous-même les examens ou les traitements.',
        'Clinical follow-up is the professional assessment and observation of the exposed person’s health status after exposure. The professional examines the affected area, records the factual circumstances, and decides with you what comes next — without you having to choose tests or treatments yourself.',
        'المتابعة السريرية هي التقييم والملاحظة المهنيين لحالة صحة الشخص المعرّض بعد التعرض. ينظر المختص إلى المنطقة المعنية، يجمع الظروف الواقعية ويقرر معك الخطوات التالية دون أن تضطر لاختيار الفحوصات أو العلاجات بنفسك.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m402-biological',
      type: 'explanatory_text',
      title: localized('2. Suivi biologique', '2. Biological follow-up', '2. المتابعة المخبرية'),
      body: localized(
        'Le suivi biologique désigne les examens de laboratoire que le professionnel peut prescrire selon le type d’exposition et le statut de la source, quand il les juge indiqués. C’est une composante possible du suivi, أبدًا une obligation automatique pour tous. Les intervalles, seuils et calendriers d’analyses ne sont pas fixés dans cette leçon.',
        'Biological follow-up designates laboratory tests that the professional may prescribe depending on the exposure type and source status, when deemed indicated. It is one possible component of follow-up, never an automatic obligation for everyone. Analysis intervals, thresholds, and schedules are not set in this lesson.',
        'المتابعة المخبرية تعني فحوصات المختبر التي قد يصفها المختص حسب نوع التعرض وحالة المصدر، عندما يراها ضرورية. وهي مكون محتمل من المتابعة، وليست التزامًا تلقائيًا للجميع. والفواصل الزمنية والعتبات وجداول الفحوصات غير محددة في هذا الدرس.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m402-therapeutic',
      type: 'explanatory_text',
      title: localized('3. Suivi thérapeutique', '3. Therapeutic follow-up', '3. المتابعة العلاجية'),
      body: localized(
        'Le suivi thérapeutique concerne la tolérance et l’observance d’un traitement préventif ou curatif quand il a été prescrit par le professionnel. Il s’agit de vérifier que le traitement est bien supporté et pris conformément aux indications, sans expliquer ici le contenu des régimes ou leurs durées.',
        'Therapeutic follow-up concerns tolerance and adherence to a preventive or curative treatment when prescribed by the professional. It means checking that the treatment is well tolerated and taken as indicated, without explaining regimen contents or durations here.',
        'المتابعة العلاجية تتعلق بتحمل العلاج والالتزام به عندما يصفه المختص كعلاج وقائي أو شفائي. وهي تعني التحقق من تحمل العلاج وتناوله وفقًا للإرشادات، دون شرح محتوى الأنظمة العلاجية أو مددها هنا.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m402-psychological',
      type: 'explanatory_text',
      title: localized('4. Soutien psychologique', '4. Psychological support', '4. الدعم النفسي'),
      body: localized(
        'Le soutien psychologique reconnaît et prend en charge les conséquences psychologiques de l’exposition : anxiété, peur, culpabilité ou difficulté à reprendre le travail. Il est proposé par le professionnel ou l’équipe référente quand le besoin apparaît, sans que l’infirmière doive évaluer elle-même son état psychologique.',
        'Psychological support recognises and addresses the psychological consequences of exposure: anxiety, fear, guilt, or difficulty returning to work. It is offered by the professional or care team when the need arises, without the nurse having to assess her own psychological state.',
        'الدعم النفسي يعترف بنتائج التعرض النفسية ويهتم بها: القلق، الخوف، الشعور بالذنب أو صعوبة العودة إلى العمل. ويقترحه المختص أو فريق الرعاية عند ظهور الحاجة، دون أن تضطر الممرضة لتقييم حالتها النفسية بنفسها.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-baraketi-2026'],
      },
    }, {
      id: 'lesson-m402-informational',
      type: 'explanatory_text',
      title: localized('5. Continuité informationnelle et communicationnelle', '5. Informational and communication continuity', '5. استمرارية المعلومات والاتصال'),
      body: localized(
        'La continuité informationnelle et communicationnelle signifie que les informations circulent clairement entre vous, le professionnel référent et l’équipe de soins, que la confidentialité est respectée (données personnelles protégées, article 23 de la loi n° 2004-63), et que vous savez à qui vous adresser et quand. Elle évite la rupture de suivi et protège votre vie privée.',
        'Informational and communication continuity means information flows clearly between you, the referring professional, and the care team; confidentiality is respected (personal data protected, Article 23 of Law No. 2004-63); and you know who to contact and when. It prevents follow-up disruption and protects your privacy.',
        'استمرارية المعلومات والاتصال تعني تدفق المعلومات بوضوح بينك وبين المختص المرجعي وفريق الرعاية، واحترام السرية (حماية البيانات الشخصية، المادة 23 من القانون رقم 2004-63)، ومعرفتك بمن تخاطب ومتى. وتمنع انقطاع المتابعة وتحمي خصوصيتك.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63'],
      },
    }, {
      id: 'lesson-m402-comparison',
      type: 'comparison',
      title: localized('Deux parcours différents, un même principe', 'Two different pathways, same principle', 'مساران مختلفان، مبدأ واحد'),
      items: [{
        id: 'm402-compare-schedule',
        label: localized('Parcours avec rendez-vous prévu', 'Pathway with scheduled appointment', 'مسار بموعد مقرر'),
        body: localized(
        'Infirmière A : piqûre au doigt, consultation immédiate, rendez-vous de suivi fixé dans trois jours. Son suivi inclut l’observation clinique, un examen biologique si indiqué, et un rappel de rendez-vous par l’équipe.',
        'Nurse A: finger prick, immediate consultation, follow-up appointment scheduled in three days. Her follow-up includes clinical observation, a biological test if indicated, and an appointment reminder from the team.',
        'الممرضة أ: وخزة إصبع، استشارة فورية، موعد متابعة بعد ثلاثة أيام. تتضمن متابعتها الملاحظة السريرية، وفحصًا مخبريًا إذا لزم، وتذكيرًا بالموعد من الفريق.',
      ),
      }, {
        id: 'm402-compare-no-schedule',
        label: localized('Parcours sans convocation écrite', 'Pathway without written summons', 'مسار دون استدعاء كتابي'),
        body: localized(
        'Infirmière B : même exposition, mais aucun rendez-vous n’a été fixé. Elle doit garder le contact avec l’équipe référente et signaler tout symptôme ou difficulté. La responsabilité de relancer le suivi revient au professionnel, pas à elle seule.',
        'Nurse B: same exposure, but no appointment was scheduled. She must stay in contact with the care team and report any symptom or difficulty. Responsibility for following up lies with the professional, not with her alone.',
        'الممرضة ب: نفس التعرض، ولكن لم يحدد أي موعد. عليها البقاء على اتصال بفريق الرعاية والإبلاغ عن أي أعراض أو صعوبات. ومسؤولية المتابعة تقع على المختص، وليس عليها وحدها.',
      ),
      }],
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m402-adaptation',
      type: 'explanatory_text',
      title: localized('Adaptation à chaque situation', 'Adaptation to each situation', 'التكيّف حسب كل حالة'),
      body: localized(
        'Chaque suivi est adapté à la situation de la personne exposée : type d’exposition, statut de la source, contexte professionnel et besoins personnels. L’adaptation individuelle est un principe transverse qui traverse les cinq dimensions, pas une sixième dimension. Deux infirmières peuvent donc avoir des parcours de suivi différents tout en restant dans le même cadre professionnel.',
        'Each follow-up is adapted to the exposed person’s situation: exposure type, source status, work context, and personal needs. Individual adaptation is a cross-cutting principle across the five dimensions, not a sixth dimension. Two nurses can therefore have different follow-up pathways while remaining within the same professional framework.',
        'كل متابعة تُكيّف حسب حالة الشخص المعرّض: نوع التعرض وحالة المصدر وسياق العمل والاحتياجات الشخصية. والتكيّف الفردي مبدأ عرضي يتجاوز الأبعاد الخمسة، وليس بعدًا سادسًا. ولذلك قد تكون للممرضتين مسارات متابعة مختلفة ضمن نفس الإطار المهني.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m402-confidentiality',
      type: 'key_concept',
      title: localized('Confidentialité et limites de communication', 'Confidentiality and communication boundaries', 'السرية وحدود الاتصال'),
      body: localized(
        'Les informations sur votre exposition et votre suivi sont confidentielles. Elles ne sont partagées qu’avec les professionnels directement concernés, dans le respect de l’article 23 de la loi n° 2004-63 sur la protection des données à caractère personnel. Vous n’avez pas à divulguer votre situation à vos collègues, et l’équipe de soins ne communique pas vos détails médicaux sans cadre autorisé.',
        'Information about your exposure and follow-up is confidential. It is shared only with professionals directly involved, in compliance with Article 23 of Law No. 2004-63 on personal data protection. You do not have to disclose your situation to colleagues, and the care team does not communicate your medical details without an authorized framework.',
        'المعلومات حول تعرضك ومتابعتك سرية. ولا تُشارك إلا مع المختصين المعنيين مباشرة، ضمن احترام المادة 23 من القانون رقم 2004-63 المتعلقة بحماية البيانات الشخصية. وليس عليك الإفصاح عن وضعك لزملائك، ولا ينقل فريق الرعاية تفاصيل طبية عنك دون إطار مرخص.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-tunisia-privacy-law-2004-63'],
      },
    }, {
      id: 'lesson-m402-misconception',
      type: 'warning',
      body: localized(
        'Idée reçue à corriger : « Se sentir bien signifie que le suivi est terminé. » Faux. L’absence de symptôme ne clôture أبدًا le suivi médical ; seule l’évaluation du professionnel habilité peut décider de sa suite ou de sa fin. Le suivi biologique n’est pas non plus un test automatique pour tous les cas.',
        'Misconception to correct: “Feeling well means follow-up is over.” False. The absence of symptoms never closes medical follow-up; only the authorized professional’s evaluation can decide on its continuation or closure. Biological follow-up is not an automatic test for every case either.',
        'تصور خاطئ يجب تصحيحه: « الشعور بالتحسن يعني انتهاء المتابعة. » خطأ. عدم وجود أعراض لا ينهي المتابعة الطبية أبدًا؛ وفقط تقييم المختص المخول يقرر استمرارها أو إغلاقها. والمتابعة المخبرية ليست اختبارًا تلقائيًا لكل الحالات.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m402-reflection',
      type: 'reflection_prompt',
      title: localized('Prenez un temps de réflexion', 'Take a moment to reflect', 'خُذ لحظة تأمل'),
      prompt: localized(
        'Pensez à une situation où vous auriez besoin de suivre un examen ou un rendez-vous médical. Quelles informations voudriez-vous conserver pour vous-même, et à qui vous adresseriez-vous en priorité si vous aviez un doute ou une difficulté ? Ne notez rien ici ; gardez votre réponse en tête.',
        'Think of a situation where you would need to follow up on a medical test or appointment. What information would you want to keep for yourself, and who would you contact first if you had a doubt or difficulty? Do not write anything here; keep your answer in mind.',
        'فكر في حالة تحتاج فيها إلى متابعة فحص طبي أو موعد. ما المعلومات التي تريد الاحتفاظ بها لنفسك، ومن ستتصل به أولاً إذا كان لديك شك أو صعوبة؟ لا تكتب شيئًا هنا؛ احتفظ بإجابتك في ذهنك.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63'],
      },
    }, {
      id: 'lesson-m402-summary',
      type: 'summary',
      title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
      body: localized(
        'Le suivi médical après une AES coordonne cinq dimensions complémentaires — clinique, biologique, thérapeutique (si prescrit), psychologique et continuité informationnelle — sans calendrier fixe ni test automatique pour tous. Chaque situation est adaptée par le professionnel, et la confidentialité protège vos informations tout au long du parcours.',
        'Medical follow-up after an AES coordinates five complementary dimensions — clinical, biological, therapeutic (if prescribed), psychological, and informational continuity — without a fixed schedule or automatic test for everyone. Each situation is adapted by the professional, and confidentiality protects your information throughout the pathway.',
        'تنسق المتابعة الطبية بعد حادث التعرض للدم خمسة أبعاد متكاملة — سريرية، مخبرية، علاجية (إذا وصفت)، نفسية، واستمرارية معلوماتية — دون جدول ثابت أو اختبار تلقائي للجميع. وتُكيّف كل حالة بواسطة المختص، وتحمي السرية معلوماتك طوال المسار.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63', 'source-baraketi-2026'],
      },
    }],
    activityIds: [
      'activity-m402-dimensions-matching',
      'activity-m402-two-pathways-scenario',
      'activity-m402-constructed-recall',
    ],
    learningSequence: [
      { type: 'section', id: 'lesson-m402-curiosity' },
      { type: 'section', id: 'lesson-m402-objective' },
      { type: 'section', id: 'lesson-m402-retrieval' },
      { type: 'section', id: 'lesson-m402-visual' },
      { type: 'section', id: 'lesson-m402-clinical' },
      { type: 'section', id: 'lesson-m402-biological' },
      { type: 'section', id: 'lesson-m402-therapeutic' },
      { type: 'section', id: 'lesson-m402-psychological' },
      { type: 'section', id: 'lesson-m402-informational' },
      { type: 'section', id: 'lesson-m402-comparison' },
      { type: 'section', id: 'lesson-m402-adaptation' },
      { type: 'section', id: 'lesson-m402-confidentiality' },
      { type: 'section', id: 'lesson-m402-misconception' },
      { type: 'activity', id: 'activity-m402-dimensions-matching' },
      { type: 'activity', id: 'activity-m402-two-pathways-scenario' },
      { type: 'activity', id: 'activity-m402-constructed-recall' },
      { type: 'section', id: 'lesson-m402-reflection' },
      { type: 'section', id: 'lesson-m402-summary' },
    ],
    glossaryTermIds: ['term-medical-follow-up', 'term-serology', 'term-source-patient'],
    estimatedMinutes: 8,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    readinessCategory: 'category_b',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63', 'source-baraketi-2026'],
    },
  }, {
    id: 'module-understand-followup-lesson-03',
    moduleId: 'module-understand-followup',
    title: localized(
      'Comprendre les résultats au fil du suivi',
      'Understanding results throughout follow-up',
      'فهم النتائج على امتداد المتابعة',
    ),
    learningObjectives: [
      localized(
        'Un résultat est une information à un moment donné ; son interprétation dépend du contexte d’exposition et du jugement professionnel.',
        'A result is information at one point in time; its interpretation depends on the exposure context and professional judgment.',
        'النتيجة هي معلومة في لحظة معينة؛ ويعتمد تفسيرها على سياق التعرض وعلى التقدير المهني.',
      ),
      localized(
        'Les différents examens apportent des informations différentes ; le professionnel détermine leur pertinence.',
        'Different examinations provide different kinds of information; the professional determines their relevance.',
        'تقدم الفحوصات المختلفة أنواعًا مختلفة من المعلومات؛ ويحدد المختص مدى صلتها.',
      ),
      localized(
        'Un professionnel peut croiser plusieurs informations ; un examen supplémentaire n’établit pas à lui seul un diagnostic.',
        'A professional may consider several pieces of information together; an additional examination does not by itself establish a diagnosis.',
        'يمكن للمختص النظر في معلومات متعددة معًا؛ ولا يُعِد الفحص الإضافي بمفرده تشخيصًا.',
      ),
      localized(
        'L’interprétation appartient à un professionnel dûment autorisé ; un résultat rassurant ne suffit pas à arrêter soi-même le suivi.',
        'Interpretation belongs to an appropriately authorized professional; a reassuring result alone does not authorize stopping follow-up independently.',
        'يُعد التفسير من اختصاص مختص مخول ؛ ولا تخول النتيجة المطمئنة بمفردها التوقف المستقل عن المتابعة.',
      ),
      localized(
        'L’apprenant formule des questions claires et sans blame pour son clinicien plutôt que d’interpréter lui-même les résultats ou de modifier le suivi.',
        'Learners formulate clear, non-blaming questions for their clinician rather than independently interpreting results or modifying follow-up.',
        'يصوغ المتعلم أسئلة واضحة وغير لومانية لطبيبه المعالج بدلاً من تفسير النتائج ذاتيًا أو تعديل المتابعة.',
      ),
    ],
    objectiveIds: ['objective-followup-results-interpretation'],
    sections: [{
      id: 'lesson-m403-opening',
      type: 'reflection_prompt',
      title: localized('Un résultat entre vos mains', 'A result in your hands', 'نتيجة بين يديك'),
      prompt: localized(
        'Vous recevez un résultat d’examen dans le cadre de votre suivi post-AES. Il vous paraît rassurant. Que faites-vous de cette information ? Prenez un temps de réflexion ; rien n’est enregistré ici.',
        'You receive a test result in the context of your post-AES follow-up. It seems reassuring. What do you do with this information? Take a moment to reflect; nothing is recorded here.',
        'تتلقى نتيجة فحص في إطار متابعتك بعد حادث التعرض للدم. تبدو النتيجة مطمئنة. ماذا تفعل بهذه المعلومات؟ خذ لحظة تأمل؛ لا يُسجل شيء هنا.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m403-objective',
      type: 'learning_objective',
      objectiveId: 'objective-followup-results-interpretation',
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m403-result-moment',
      type: 'explanatory_text',
      title: localized('Un instant, pas une vérité définitive', 'One moment, not a final truth', 'لحظة واحدة، وليست حقيقة نهائية'),
      body: localized(
        'Un résultat d’examen est une information capturée à un instant précis. Il éclaire la situation à ce moment-là ; il ne dit pas tout de l’état de santé global ni de l’avenir. Interpréter un résultat suppose toujours de le resituer dans le contexte de l’exposition (type d’exposition, moment, circonstances factuelles) et de s’en remettre au jugement d’un professionnel habilité.',
        'A test result is information captured at a precise moment. It sheds light on the situation at that time; it does not say everything about overall health status or the future. Interpreting a result always requires resituating it within the exposure context (type of exposure, timing, factual circumstances) and relying on the judgment of an appropriately authorized professional.',
        'نتيجة الفحص هي معلومة ملتقطة في لحظة محددة. تُلقي الضوء على الوضع في ذلك الوقت؛ ولا تقول كل شيء عن الحالة الصحية العامة أو المستقبل. يقتضي تفسير نتيجة ما إعادة situatingها في سياق التعرض (نوع التعرض، التوقيت، الظروف الواقعية) والاعتماد على حكم مختص مخول.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m403-context',
      type: 'explanatory_text',
      title: localized('Pourquoi le contexte est décisif', 'Why context is decisive', 'لماذا السياق حاسم'),
      body: localized(
        'Le même résultat peut conduire à des suites très différentes selon le contexte : une piqûre percutanée, une projection oculaire ou un contact sur peau lésée n’ont pas la même portée. Seule l’évaluation professionnelle permet de décider si un examen complémentaire est indiqué, et lequel. Le résultat lui-même ne prescrit rien.',
        'The same result can lead to very different follow-up depending on context: a percutaneous prick, an ocular splash, or contact on damaged skin do not have the same significance. Only professional evaluation can decide whether an additional test is indicated, and which one. The result itself prescribes nothing.',
        'قد تؤدي النتيجة ذاتها إلى متابعات مختلفة جدًا حسب السياق: الوخز عبر الجلد، ورشاش العين، والتلامس مع جلد متضرر لا تحمل نفس الدلالة. ولا يقرر إلا التقييم المهني ما إذا كان فحص تكميلي ضروريًا، وأي فحص. ولا تُحيل النتيجة نفسها إلى أي إجراء.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m403-different-exams',
      type: 'comparison',
      title: localized('Des examens, des informations différentes', 'Different examinations, different information', 'فحوصات مختلفة، معلومات مختلفة'),
      items: [{
        id: 'm403-compare-worker',
        label: localized('Ce que vous pouvez observer ou rapporter', 'What you can observe or report', 'ما يمكنك ملاحظته أو الإبلاغ عنه'),
        body: localized(
          'Les circonstances factuelles de l’exposition (quel geste, quel matériel, quelle zone corporelle, quel moment), ce que vous ressentez, et le fait de signaler l’événement à l’équipe de soins relèvent de votre observation et de votre déclaration.',
          'The factual circumstances of the exposure (what action, what equipment, which body area, what time), what you feel, and reporting the event to the care team fall under your observation and reporting.',
          'الظروف الواقعية للتعرض (أي إجراء، أي معدات، أي منطقة من الجسم، أي توقيت)، وما تشعر به، والإبلاغ عن الحدث لفريق الرعاية تدخل ضمن ملاحظتك وإبلاغك.',
        ),
      }, {
        id: 'm403-compare-professional',
        label: localized('Ce qui relève de l’interprétation professionnelle', 'What requires professional interpretation', 'ما يدخل في نطاق التفسير المهني'),
        body: localized(
          'Le sens clinique du résultat, la nécessité d’un examen supplémentaire, le diagnostic éventuel et la décision de poursuivre, d’adapter ou d’arrêter le suivi appartiennent exclusivement au professionnel dûment autorisé.',
          'The clinical meaning of the result, the need for an additional examination, any diagnosis, and the decision to continue, adapt or stop follow-up belong exclusively to the appropriately authorized professional.',
          'الدلالة السريرية للنتيجة، وحاجة إلى فحص تكميلي، والتشخيص المحتمل، وقرار الاستمرار في المتابعة أو تكييفها أو وقفها تُعد من اختصاص المختص المخول حصرًا.',
        ),
      }],
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m403-together',
      type: 'explanatory_text',
      title: localized('Croiser les informations', 'Considering information together', 'النظر في المعلومات معًا'),
      body: localized(
        'Un professionnel peut croiser plusieurs éléments : le résultat d’un examen, les circonstances de l’exposition, le statut vaccinal, les antécédents et les examens antérieurs. Aucun élément pris isolément ne suffit à poser un diagnostic. L’examen complémentaire s’inscrit dans cette lecture globale et ne la remplace pas.',
        'A professional may cross-reference several elements: a test result, the circumstances of exposure, vaccination status, history, and prior examinations. No element taken in isolation is sufficient to establish a diagnosis. The additional examination is part of this overall reading and does not replace it.',
        'يمكن للمختص النظر في عدة عناصر معًا: نتيجة الفحص، وظروف التعرض، وحالة التطعيم، والتاريخ المرضي، والفحوصات السابقة. ولا يكفي أي عنصر منفرد لوحده لتشخيص. ويدخل الفحص التكميلي ضمن هذه القراءة الكلية ولا يحل محلها.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m403-additional-exam',
      type: 'explanatory_text',
      title: localized('Un examen supplémentaire ne signifie pas un diagnostic', 'An additional examination does not mean a diagnosis', 'فحص إضافي لا يعني تشخيصًا'),
      body: localized(
        'Qu’un professionnel prescrive un examen complémentaire ne signifie pas qu’une infection est confirmée ou exclue. Cela signifie seulement qu’il souhaite affiner sa lecture de la situation. Le résultat de cet examen sera à son tour interprété par le professionnel, dans le contexte, sans que vous ayez à en tirer vous-même une conclusion.',
        'That a professional prescribes an additional examination does not mean infection is confirmed or excluded. It only means they wish to refine their reading of the situation. The result of that examination will in turn be interpreted by the professional, in context, without you having to draw a conclusion yourself.',
        'أن يصف المختص فحصًا تكميليًا لا يعني تأكيد العدوى أو نفيها. بل يعني فقط رغبته في تحسين قراءته للوضع. وسيُفسر نتيجة هذا الفحص بدوره من قبل المختص، في سياقها، دون أن تضطر أنت إلى استنتاجها بنفسك.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m403-observe-vs-interpret',
      type: 'image',
      title: localized('Observer et interpréter : deux rôles distincts', 'Observing and interpreting: two distinct roles', 'الملاحظة والتفسير: دوران متميزان'),
      assetReference: 'bundled://educational/m4-03-result-interpretation',
      altText: localized(
        'Cinq blocs coordonnés à gauche (suivi clinique, biologique, thérapeutique, psychologique, continuité) convergent vers un plan conduit par le professionnel à droite. Une barre pointillée en bas interdit le raccourci « je me sens bien, donc le suivi est terminé ».',
        'Five coordinated blocks on the left (clinical, biological, therapeutic, psychological, continuity) converge toward a professional-led plan on the right. A dashed bar at the bottom blocks the shortcut “I feel fine, so follow-up is over.”',
        'خمسة كتل منسقة من اليسار (المتابعة السريرية، والمخبرية، والعلاجية، والنفسية، والاستمرارية) تتقارب نحو خطة يقودها المختص من اليمين. وشريط متقطع في الأسفل يمنع الاختصار «أشعر بالتحسن، لذا انتهت المتابعة».',
      ),
      caption: localized(
        'Information observée (côté personne exposée) vs interprétation professionnelle (côté plan de suivi). Aucun chiffre, aucune courbe, aucune trajectoire diagnostique simulée.',
        'Observed information (exposed person side) vs professional interpretation (follow-up plan side). No figures, no curves, no simulated diagnostic trajectory.',
        'المعلومة الملحوظة (جانب الشخص المعرّض) مقابل التفسير المهني (جانب خطة المتابعة). دون أرقام، ولا منحنيات، ولا مسار تشخيصي محاكى.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m403-reassuring',
      type: 'warning',
      body: localized(
        'Un résultat rassurant ne signifie pas que le suivi est terminé. Se sentir bien, ne présenter aucun symptôme ou obtenir un résultat rassurant ne clôture أبدًا le suivi de sa propre initiative. Seul le professionnel habilité peut décider d’adapter ou de mettre fin au suivi, après évaluation.',
        'A reassuring result does not mean follow-up is over. Feeling well, having no symptoms, or receiving a reassuring result never closes follow-up on your own initiative. Only the appropriately authorized professional can decide to adapt or end follow-up, after evaluation.',
        'لا تعني النتيجة المطمئنة انتهاء المتابعة. ولا يُغلق الشعور بالتحسن أو عدم وجود أعراض أو تلقي نتيجة مطمئنة المتابعة ذاتيًا. ولا يقرر تكييف المتابعة أو إنهاؤها إلا المختص المخول بعد التقييم.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m403-professional-role',
      type: 'explanatory_text',
      title: localized('Le rôle du professionnel dans l’adaptation du suivi', "The professional's role in adapting follow-up", 'دور المختص في تكييف المتابعة'),
      body: localized(
        'Le suivi est adapté à chaque situation par le professionnel : type d’exposition, statut de la source, contexte professionnel et besoins personnels. Le plan de suivi est réévalué par la personne autorisée, أبدًا par vous-même. Vous restez acteur de votre suivi en signalant toute difficulté, en gardant le contact avec l’équipe et en préparant vos questions pour la prochaine consultation.',
        'Follow-up is adapted to each situation by the professional: exposure type, source status, work context, and personal needs. The follow-up plan is re-evaluated by the authorized person, never by yourself. You remain an actor in your follow-up by reporting any difficulty, staying in contact with the care team, and preparing your questions for the next consultation.',
        'تُكيّف المتابعة لكل حالة بواسطة المختص: نوع التعرض وحالة المصدر وسياق العمل والاحتياجات الشخصية. وتُعاد تقييم خطة المتابعة بواسطة الشخص المخول، أبدًا بواسطة نفسك. وتبقى ممثلًا في متابعتك من خلال الإبلاغ عن أي صعوبة، والبقاء على اتصال بفريق الرعاية، وصياغة أسئلتك للاستشارة القادمة.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m403-questions',
      type: 'reflection_prompt',
      title: localized('Préparer vos questions pour la consultation', 'Prepare your questions for the consultation', 'إعداد أسئلتك للاستشارة'),
      prompt: localized(
        'Avant votre prochaine consultation, formulez une ou deux questions claires et sans blame à adresser à votre clinicien. Par exemple : « Que signifie ce résultat dans mon cas ? », « Pourquoi un nouvel examen est-il proposé ? », « Quand dois-je revenir ? ». Ne notez rien ici ; gardez vos questions en tête pour les poser lors du rendez-vous.',
        'Before your next consultation, formulate one or two clear, non-blaming questions to address to your clinician. For example: “What does this result mean in my case?”, “Why is a new examination proposed?”, “When should I come back?”. Do not write anything here; keep your questions in mind to ask at the appointment.',
        'قبل استشارتك القادمة، صغ سؤالًا واحدًا أو سؤالين واضحين وغير لومانيين لتوجيههما إلى طبيبك المعالج. على سبيل المثال: « ماذا تعني هذه النتيجة في حالتي؟ »، « لماذا يُقترح فحص جديد؟ »، « متى أعود؟ ». لا تكتب شيئًا هنا؛ احتفظ بأسئلتك في ذهنك لطرحها أثناء الموعد.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m403-scenario-title',
      type: 'explanatory_text',
      title: localized('Mise en situation : un suivi à ne pas interrompre', 'Situation: follow-up not to be interrupted', 'موقف: متابعة لا يجب مقاطعتها'),
      body: localized(
        'Une infirmière reçoit un résultat intermédiaire rassurant après une exposition percutanée. Elle est tentée de sauter son prochain rendez-vous de suivi. Ce scénario illustre pourquoi le suivi se poursuit quelle que soit l’apparence rassurante du résultat, et pourquoi la décision revient au professionnel.',
        'A nurse receives a reassuring intermediate result after a percutaneous exposure. She is tempted to skip her next follow-up appointment. This scenario illustrates why follow-up continues regardless of how reassuring the result appears, and why the decision belongs to the professional.',
        'تتلقى ممرضة نتيجة وسطية مطمئنة بعد تعرض عبر الجلد. وترغب في تفويت موعد متابعتها القادم. ويُظهر هذا السيناريو لماذا تستمر المتابعة بغض النظر عن مدى طمأنة النتيجة، ولماذا يعود قرار الاستمرار إلى المختص.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-m403-summary',
      type: 'summary',
      title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
      body: localized(
        'Un résultat est une information à un instant donné ; son interprétation dépend du contexte et du jugement professionnel. Différents examens apportent des informations différentes. Un examen complémentaire ne établit pas seul un diagnostic. Un résultat rassurant n’autorise pas d’arrêter le suivi seul. Préparez des questions claires pour votre clinicien plutôt que d’interpréter vous-même.',
        'A result is information at one point in time; its interpretation depends on context and professional judgment. Different examinations provide different information. An additional examination does not by itself establish a diagnosis. A reassuring result does not authorize stopping follow-up alone. Prepare clear questions for your clinician rather than interpreting results yourself.',
        'النتيجة هي معلومة في لحظة معينة؛ ويعتمد تفسيرها على السياق وعلى التقدير المهني. وتقدم الفحوصات المختلفة معلومات مختلفة. ولا يُثبت الفحص التكميلي بمفرده تشخيصًا. ولا تخول النتيجة المطمئنة التوقف عن المتابعة وحدك. وصغ أسئلة واضحة لطبيبك المعالج بدلاً من تفسير النتائج بنفسك.',
      ),
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }],
    activityIds: [
      'activity-m403-results-comparison',
      'activity-m403-questions-constructed-recall',
      'activity-m403-scenario-branch',
    ],
    learningSequence: [
      { type: 'section', id: 'lesson-m403-opening' },
      { type: 'section', id: 'lesson-m403-objective' },
      { type: 'section', id: 'lesson-m403-result-moment' },
      { type: 'section', id: 'lesson-m403-context' },
      { type: 'section', id: 'lesson-m403-different-exams' },
      { type: 'section', id: 'lesson-m403-together' },
      { type: 'section', id: 'lesson-m403-additional-exam' },
      { type: 'section', id: 'lesson-m403-observe-vs-interpret' },
      { type: 'section', id: 'lesson-m403-reassuring' },
      { type: 'section', id: 'lesson-m403-professional-role' },
      { type: 'section', id: 'lesson-m403-questions' },
      { type: 'section', id: 'lesson-m403-scenario-title' },
      { type: 'activity', id: 'activity-m403-results-comparison' },
      { type: 'activity', id: 'activity-m403-questions-constructed-recall' },
      { type: 'activity', id: 'activity-m403-scenario-branch' },
      { type: 'section', id: 'lesson-m403-summary' },
    ],
    glossaryTermIds: ['term-medical-follow-up', 'term-serology'],
    estimatedMinutes: 7,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    readinessCategory: 'category_b',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-baraketi-2026'],
    },
  }, {
      id: 'module-understand-followup-lesson-04',
      moduleId: 'module-understand-followup',
      title: localized(
        'Participer au suivi : dialogue, difficultés et continuité',
        'Participating in follow-up: dialogue, difficulties and continuity',
        'المشاركة في المتابعة: الحوار، والصعوبات، والاستمرارية',
      ),
      learningObjectives: [
        localized(
          'Identifier les informations et difficultés à communiquer au professionnel durant le suivi.',
          'Identify the information and difficulties to communicate to the professional during follow-up.',
          'تحديد المعلومات والصعوبات التي يجب إبلاغ المختص بها خلال المتابعة.',
        ),
        localized(
          'Préparer des questions claires et sans blame à poser au clinicien lors de la consultation.',
          'Prepare clear, non-blaming questions to ask the clinician during the consultation.',
          'إعداد أسئلة واضحة وغير لومانية لطرحها على الطبيب المعالج خلال الاستشارة.',
        ),
        localized(
          'Reconnaître les obstacles à la continuité du suivi et savoir comment les communiquer au professionnel.',
          'Recognize barriers to follow-up continuity and know how to communicate them to the professional.',
          'التعرف على العقبات التي تحول دون استمرارية المتابعة ومعرفة كيفية إبلاغ المختص بها.',
        ),
        localized(
          'Expliquer comment demander des précisions quand les consignes du professionnel ne sont pas claires.',
          'Explain how to ask for clarification when the professional’s instructions are unclear.',
          'شرح كيفية طلب توضيح عندما لا تكون تعليمات المختص واضحة.',
        ),
        localized(
          'Comprendre comment garder le contact avec le professionnel approprié et demander un réexamen en cas de difficulté.',
          'Understand how to stay in contact with the appropriate professional and request reassessment if a difficulty arises.',
          'فهم كيفية البقاء على اتصال بالمختص المناسب وطلب إعادة تقييم عند حدوث صعوبة.',
        ),
      ],
      objectiveIds: [
        'objective-followup-communicate-information',
        'objective-followup-prepare-questions',
        'objective-followup-recognize-barriers',
        'objective-followup-request-clarification',
        'objective-followup-maintain-contact',
      ],
      sections: [
        {
          id: 'lesson-m404-opening',
          type: 'reflection_prompt',
          title: localized('Avant de commencer', 'Before you start', 'قبل أن تبدأ'),
          prompt: localized(
            'Pensez à un suivi médical ou professionnel que vous avez déjà vécu. Qu’avez-vous communiqué au professionnel ? Qu’est-ce que vous auriez aimé lui dire sans oser le faire ? Réfléchissez un instant ; rien n’est enregistré ici.',
            'Think about a medical or professional follow-up you have already experienced. What did you communicate to the professional? What would you have liked to tell them without daring to? Take a moment to reflect; nothing is recorded here.',
            'فكر في متابعة طبية أو مهنية مررت بها بالفعل. ماذا أبلغت المختص؟ وما الذي كنت ترغب في إخباره به دون أن تجرأ؟ خذ لحظة تأمل؛ لا يُسجل شيء هنا.',
          ),
          status: 'draft',
          contentCategory: 'clinical',
          review: {
            version: '0.1.0',
            sourceReferences: ['source-guide-national-aes-2025'],
          },
        }, {
          id: 'lesson-m404-objective',
          type: 'learning_objective',
          objectiveId: 'objective-followup-communicate-information',
          status: 'draft',
          contentCategory: 'clinical',
          review: {
            version: '0.1.0',
            sourceReferences: ['source-guide-national-aes-2025'],
          },
        }, {
          id: 'lesson-m404-why-participate',
          type: 'explanatory_text',
          title: localized('Pourquoi participer à votre suivi', 'Why participate in your follow-up', 'لماذا تشارك في متابعتك'),
          body: localized(
            'Le suivi post-AES est conduit par un professionnel dûment autorisé : il décide des examens, du calendrier et des adaptations. Votre rôle n’est pas de décider à sa place, mais de rester acteur de votre suivi en communiquant ce que vous observez, ce que vous ressentez et les difficultés que vous rencontrez. Une information claire et sans blame aide le professionnel à adapter le suivi à votre situation réelle.',
            'Post-AES follow-up is led by an appropriately authorized professional: they decide on examinations, scheduling, and adaptations. Your role is not to decide in their place, but to remain an actor in your follow-up by communicating what you observe, what you feel, and the difficulties you encounter. Clear, non-blaming information helps the professional adapt follow-up to your real situation.',
            'تجري المتابعة بعد حادث التعرض للدم تحت إشراف مختص مخول: هو يقرر الفحوصات والجدول الزمني والتكييفات. دورك ليس أن تقرر نيابة عنه، بل أن تظل ممثلاً في متابعتك من خلال إبلاغ ما تلاحظه، وما تشعر به، والصعوبات التي تواجهها. والمعلومة الواضحة وغير اللومانية تساعد المختص على تكييف المتابعة حسب وضعك الفعلي.',
          ),
          status: 'draft',
          contentCategory: 'clinical',
          review: {
            version: '0.1.0',
            sourceReferences: ['source-guide-national-aes-2025'],
          },
        }, {
          id: 'lesson-m404-prepare-questions',
          type: 'explanatory_text',
          title: localized('Préparer vos questions avant la consultation', 'Preparing your questions before the consultation', 'إعداد أسئلتك قبل الاستشارة'),
          body: localized(
            'Avant chaque consultation, notez une ou deux questions claires, précises et sans blame. Par exemple : “Que signifie ce résultat dans mon cas ?”, “Pourquoi cet examen est-il proposé ?”, “Quand dois-je revenir ?”. Écrivez-les pour vous-même ; elles ne sont pas consignées dans ce module. L’objectif est d’obtenir l’interprétation du professionnel, pas d’interpréter vous-même.',
            'Before each consultation, write down one or two clear, precise, non-blaming questions. For example: “What does this result mean in my case?”, “Why is this examination proposed?”, “When should I come back?”. Write them for yourself; they are not recorded in this module. The goal is to obtain the professional’s interpretation, not to interpret yourself.',
            'قبل كل استشارة، دوّن سؤالًا واحدًا أو سؤالين واضحين ودقيقين وغير لومانيين. على سبيل المثال: « ماذا تعني هذه النتيجة في حالتي؟ »، « لماذا يُقترح هذا الفحص؟ »، « متى أعود؟ ». اكتبها لنفسك؛ وهي غير مثبتة في هذه الوحدة. والهدف هو الحصول على تفسير المختص، لا أن تفسر بنفسك.',
          ),
          status: 'draft',
          contentCategory: 'clinical',
          review: {
            version: '0.1.0',
            sourceReferences: ['source-guide-national-aes-2025'],
          },
        }, {
          id: 'lesson-m404-communication-boundary',
          type: 'comparison',
          title: localized('Ce que vous communiquez vs ce que décide le professionnel', 'What you communicate vs what the professional decides', 'ما تواصله مقابل ما يقرره المختص'),
          items: [{
            id: 'm404-compare-worker',
            label: localized('Ce que vous pouvez observer et rapporter', 'What you can observe and report', 'ما يمكنك ملاحظته والإبلاغ عنه'),
            body: localized(
              'Les circonstances factuelles de l’exposition, ce que vous ressentez, tout effet indésirable (par exemple nausées sous traitement préventif), et le fait de garder le contact avec l’équipe de soins.',
              'The factual circumstances of the exposure, what you feel, any adverse effect (for example nausea under preventive treatment), and staying in contact with the care team.',
              'الظروف الواقعية للتعرض، وما تشعر به، وأي تأثير جانبي (مثل الغثيان تحت العلاج الوقائي)، والبقاء على اتصال بفريق الرعاية.',
            ),
          }, {
            id: 'm404-compare-professional',
            label: localized('Ce qui relève exclusivement du professionnel', 'What belongs exclusively to the professional', 'ما يعود حصراً للمختص'),
            body: localized(
              'L’interprétation des résultats, le diagnostic, la décision de continuer, d’adapter ou d’arrêter le suivi, et le calendrier des examens.',
              'Interpretation of results, diagnosis, the decision to continue, adapt or stop follow-up, and the schedule of examinations.',
              'تفسير النتائج، والتشخيص، وقرار الاستمرار في المتابعة أو تكييفها أو وقفها، وجدول الفحوصات.',
            ),
          }],
          status: 'draft',
          contentCategory: 'clinical',
          review: {
            version: '0.1.0',
            sourceReferences: ['source-guide-national-aes-2025'],
          },
        }, {
          id: 'lesson-m404-barriers',
          type: 'explanatory_text',
          title: localized('Les obstacles à la continuité du suivi', 'Barriers to follow-up continuity', 'العقبات التي تحول دون استمرارية المتابعة'),
          body: localized(
            'Plusieurs obstacles peuvent interrompre le suivi : la peur ou l’anxiété après l’exposition, la crainte du jugement ou de la stigmatisation, les contraintes professionnelles et les horaires de travail, les difficultés de transport ou d’accès, et le manque de clarté des consignes professionnelles. Ces obstacles sont réels et légitimes. L’important est de les identifier et de les communiquer au professionnel, sans chercher à les résoudre seul ni à modifier le suivi de votre propre initiative.',
            'Several barriers can interrupt follow-up: fear or anxiety after exposure, fear of judgment or stigma, work constraints and schedules, transport or access difficulties, and unclear professional instructions. These barriers are real and legitimate. What matters is identifying them and communicating them to the professional, without trying to resolve them alone or modifying follow-up on your own initiative.',
            'قد تعوق عدة عقبات استمرارية المتابعة: الخوف أو القلق بعد التعرض، والخوف من الحكم أو الوصمة، والقيود المهنية وساعات العمل، وصعوبات النقل أو الوصول، وعدم وضوح تعليمات المختص. هذه العقبات حقيقية وشرعية. والأهم هو تحديدها وإبلاغ المختص بها، دون محاولة حلها بمفردك أو تعديل المتابعة من تلقاء نفسك.',
          ),
          status: 'draft',
          contentCategory: 'clinical',
          review: {
            version: '0.1.0',
            sourceReferences: ['source-guide-national-aes-2025'],
          },
        }, {
          id: 'lesson-m404-professional-dialogue',
          type: 'image',
          title: localized('Le dialogue professionnel : ce que vous rapportez, ce que le professionnel décide', 'Professional dialogue: what you report, what the professional decides', 'الحوار المهني: ما تبلغ به، وما يقرره المختص'),
          assetReference: 'bundled://educational/m4-04-professional-dialogue',
          altText: localized(
            'Deux cartes coordonnées : à gauche les informations rapportées par la personne exposée (circonstances, sensation, signalement), reliées par une flèche à l’évaluation du professionnel à droite (interprétation, décision, calendrier). En bas, une barre bloquée rappelle qu’un résultat rassurant ne signifie pas la fin du suivi.',
            'Two coordinated cards: on the left, information reported by the exposed person (circumstances, sensation, reporting), connected by an arrow to the professional’s assessment on the right (interpretation, decision, schedule). At the bottom, a barred reminder that a reassuring result does not mean follow-up is over.',
            'بطاقتان منسقتان: من اليسار المعلومات المبلغ عنها من الشخص المعرّض (الظروف، والإحساس، والإبلاغ)، متصلة بسهم بتقييم المختص من اليمين (التفسير، والقرار، والجدول). في الأسفل، تذكير محظور بأن النتيجة المطمئنة لا تعني انتهاء المتابعة.',
          ),
          caption: localized(
            'Ce que la personne exposée rapporte (côté gauche) contre ce que le professionnel évalue et décide (côté droit). Aucun chiffre, aucune courbe, aucun calendrier clinique simulé.',
            'What the exposed person reports (left side) versus what the professional assesses and decides (right side). No figures, no curves, no simulated clinical schedule.',
            'ما يبلغ به الشخص المعرّض (الجانب الأيسر) مقابل ما يقيّمه ويقرره المختص (الجانب الأيمن). دون أرقام، ولا منحنيات، ولا جدول سريري محاكى.',
          ),
          status: 'draft',
          contentCategory: 'clinical',
          review: {
            version: '0.1.0',
            sourceReferences: ['source-guide-national-aes-2025'],
          },
        }, {
          id: 'lesson-m404-summary',
          type: 'summary',
          title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
          body: localized(
            'Le suivi reste sous la responsabilité du professionnel habilité. Vous y participez en communiquant vos observations, vos difficultés et vos questions, sans décider vous-même des examens ni du traitement. Préparez des questions claires et sans blame, signalez tout obstacle à la continuité, et gardez le contact avec le professionnel approprié.',
            'Follow-up remains the responsibility of the appropriately authorized professional. You participate by communicating your observations, difficulties, and questions, without deciding on examinations or treatment yourself. Prepare clear, non-blaming questions, report any barrier to continuity, and stay in contact with the appropriate professional.',
            'تظل المتابعة تحت مسؤولية المختص المخول. تشارك فيها بإبلاغ ملاحظاتك وصعوباتك وأسئلتك، دون أن تقرر بنفسك الفحوصات أو العلاج. وصغ أسئلة واضحة وغير لومانية، وأبلغ عن أي عقبة تحول دون الاستمرارية، وابقَ على اتصال بالمختص المناسب.',
          ),
          status: 'draft',
          contentCategory: 'clinical',
          review: {
            version: '0.1.0',
            sourceReferences: ['source-guide-national-aes-2025'],
          },
        }],
      activityIds: [
        'activity-m404-barriers-matching',
        'activity-m404-scenario-clarification',
        'activity-m404-questions-constructed-recall',
      ],
      learningSequence: [
        { type: 'section', id: 'lesson-m404-opening' },
        { type: 'section', id: 'lesson-m404-objective' },
        { type: 'section', id: 'lesson-m404-why-participate' },
        { type: 'section', id: 'lesson-m404-prepare-questions' },
        { type: 'section', id: 'lesson-m404-communication-boundary' },
        { type: 'section', id: 'lesson-m404-barriers' },
        { type: 'section', id: 'lesson-m404-professional-dialogue' },
        { type: 'activity', id: 'activity-m404-barriers-matching' },
        { type: 'activity', id: 'activity-m404-scenario-clarification' },
        { type: 'activity', id: 'activity-m404-questions-constructed-recall' },
        { type: 'section', id: 'lesson-m404-summary' },
      ],
      glossaryTermIds: ['term-medical-follow-up'],
      estimatedMinutes: 7,
      status: 'draft',
      contentCategory: 'clinical',
      curriculumScope: 'core',
      readinessCategory: 'category_b',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025', 'source-baraketi-2026', 'source-decret-2000-1985'],
      },
    }, {
    id: 'lesson-prevention-system-safety',
    moduleId: 'module-prevent-aes',
    title: localized(
      'Prévenir grâce à l’organisation du travail',
      'Prevent through work organization',
      'الوقاية من خلال تنظيم العمل',
    ),
    learningObjectives: [],
    objectiveIds: ['objective-system-level-prevention'],
    sections: [{
      id: 'lesson-prevention-system-safety-curiosity',
      type: 'reflection_prompt',
      title: localized('Avant de commencer', 'Before you start', 'قبل أن تبدأ'),
      prompt: localized(
        'Imaginez deux équipes successives confrontées au même chariot saturé pendant les prélèvements du matin. Dire simplement « faites plus attention » suffit-il à expliquer ce que recommande le Guide national aux pages 21–22 ?',
        'Picture two consecutive shifts facing the same overcrowded cart during morning draws. Is simply saying “be more careful” enough to reflect what the National Guide stresses on pages 21–22?',
        'تخيل نوبتين متتاليتين تواجهان العربة المزدحمة نفسها أثناء سحب العينات الصباحي. هل يكفي قول «كونوا أكثر انتباهاً» ليعكس ما يؤكده الدليل الوطني في الصفحتين 21 و22؟',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.1',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-prevention-system-safety-objective',
      type: 'learning_objective',
      objectiveId: 'objective-system-level-prevention',
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.1',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-prevention-system-safety-visual',
      type: 'image',
      title: localized('Couches et acteurs de la prévention (Guide pp. 21–22)', 'Layers and actors in prevention (Guide pp. 21–22)', 'مستويات الوقاية والأطراف المعنية (الدليل ص 21–22)'),
      assetReference: 'bundled://educational/prevention-system-layers',
      altText: localized(
        'Schéma en cercles concentriques : au centre l’acte de soin, puis l’aménagement du poste, l’analyse des circonstances (§8.4) et, à l’extérieur, la collaboration entre administrateurs, surveillants, médecins, infirmiers et ouvriers de nettoyage (p. 21).',
        'Concentric-layer diagram: care act at the center, workspace setup next, circumstance analysis (§8.4), and outer cross-role collaboration across administrators, supervisors, physicians, nurses, and cleaning staff (p. 21).',
        'مخطط طبقات متحدة المركز: فعل الرعاية في المركز، يليه تجهيز مكان العمل، ثم تحليل الظروف (§8.4)، وفي الإطار الخارجي التعاون بين الإداريين والمشرفين والأطباء والممرضين وأعوان التنظيف (ص 21).',
      ),
      caption: localized(
        'Acte -> Poste de travail -> Circonstances (§8.4) -> Collaboration pluriprofessionnelle (p. 21).',
        'Care act -> Workspace -> Circumstances (§8.4) -> Cross-role collaboration (p. 21).',
        'فعل الرعاية ← مكان العمل ← الظروف (§8.4) ← التعاون بين المهن (ص 21).',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.1',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-prevention-system-safety-explanation',
      type: 'explanatory_text',
      title: localized('Deux repères de prévention', 'Two prevention points', 'نقطتان للوقاية'),
      body: localized(
        'Le Guide national indique que la prévention nécessite la collaboration entre différents corps de métiers (administrateurs, surveillants, médecins, infirmiers et ouvriers de nettoyage) ainsi que la formation continue (p. 21).\n\nIl précise aussi que la connaissance des circonstances d’une AES et de l’acte survenu (soin ou traitement du matériel) est essentielle pour prévenir une récidive (p. 22, §8.4).\n\nCes repères ne désignent ni une cause dans un cas précis ni une procédure locale.',
        'The national Guide states that prevention requires collaboration across occupational groups (administrators, supervisors, physicians, nurses, and cleaning staff) together with continuing training (p. 21).\n\nIt adds that knowing AES circumstances and the stage involved (care act or equipment handling) is essential for preventing recurrence (p. 22, §8.4).\n\nThese points establish neither a specific cause nor a local procedure.',
        'يذكر الدليل الوطني أن الوقاية تتطلب التعاون بين مختلف المهن في المؤسسة الصحية (الإداريين والمشرفين والأطباء والممرضين وأعوان التنظيف) مع التكوين المستمر (ص 21).\n\nكما يبيّن أن معرفة ظروف حادثة التعرض للدم والفعل الذي وقعت أثناءه (فعل تمريضي أو معالجة المعدات) أساسية لمنع التكرار (ص 22، §8.4).\n\nولا تثبت هذه المبادئ سبباً لحالة بعينها أو إجراءً محلياً.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.1',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-prevention-system-safety-example',
      type: 'comparison',
      items: [{
        id: 'prevention-individual-vigilance',
        label: localized('Lecture individuelle seule', 'Individual-only reading', 'تفسير فردي فقط'),
        body: localized(
          'Attribuer l’événement au comportement d’une personne sans examiner les circonstances ni la coordination.',
          'Attribute the event to one person’s behaviour without examining circumstances or team coordination.',
          'نسبة الحدث إلى سلوك شخص واحد دون فحص الظروف أو التنسيق الجماعي.',
        ),
      }, {
        id: 'prevention-unilateral-rule',
        label: localized('Règle improvisée isolée', 'Unilateral improvised mandate', 'قاعدة مرتجلة منفردة'),
        body: localized(
          'Décréter seul une procédure locale non validée sans concertation avec les métiers concernés.',
          'Impose a unilateral local SOP without multi-role review or institutional mandate.',
          'فرض إجراء محلي بشكل منفرد دون تشاور مع المهن والأطر المعنية.',
        ),
      }, {
        id: 'prevention-system-learning',
        label: localized('Approche étayée par le Guide', 'Guide-supported approach', 'قراءة يسندها الدليل'),
        body: localized(
          'Examiner les circonstances et l’étape (soin ou matériel) avec les métiers concernés, sans déduire une cause que le récit n’établit pas.',
          'Examine described circumstances and act stage (care or equipment handling) across roles, without inferring unproven causes.',
          'فحص الظروف ومرحلة الفعل بمشاركة المهن المعنية دون استنتاج سبب لا يثبته السجل.',
        ),
      }],
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.1',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-prevention-system-safety-huddle',
      type: 'fictional_scenario',
      title: localized('Briefing fictif d’équipe', 'Fictional ward huddle', 'لقاء فريق افتراضي'),
      body: localized(
        'Dans une unité fictive, des incidents lors du débarrassage surviennent en fin de tournée. En relisant les circonstances sans accuser un collègue, l’infirmier, le surveillant et les agents d’hygiène préparent la coordination avec la logistique et l’affichage de rappels (Guide pp. 21–22), sans dicter de règle locale unique.',
        'In a fictional unit, clearing-stage incidents occur at the end of rounds. Reviewing circumstances without blaming a colleague, the nurse, supervisor, and cleaning staff prepare cross-role coordination and visual reminders (Guide pp. 21–22), without prescribing a single facility rule.',
        'في وحدة افتراضية تقع حوادث أثناء إزالة المعدات في نهاية الجولة. وعند مراجعة الظروف دون إلقاء اللوم على زميل، يهيئ الممرض والمشرف وأعوان النظافة التنسيق مع التنظيم والملصقات التوعوية (الدليل ص 21–22) دون فرض قاعدة محلية موحدة.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.1',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-prevention-system-safety-warning',
      type: 'warning',
      body: localized(
        'Cette leçon ne définit aucun canal de déclaration, aucune responsabilité institutionnelle locale ni aucun délai.',
        'This lesson defines no reporting channel, local institutional responsibility or deadline.',
        'لا يحدد هذا الدرس قناة للإبلاغ ولا مسؤولية مؤسسية محلية ولا مهلة.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.1',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-prevention-system-safety-source',
      type: 'reference_card',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
      body: localized(
        'Guide National AES 2025, pp. 21–22, §§8 et 8.4 : collaboration entre métiers et connaissance des circonstances. Le texte de la source est en français ; cette leçon n’en déduit aucune procédure locale ni efficacité mesurée.',
        'National AES Guide 2025, pp. 21–22, §§8 and 8.4: collaboration across roles and knowledge of circumstances. The source text is in French; this lesson infers no local procedure or measured effectiveness.',
        'الدليل الوطني لحوادث التعرض للدم 2025، الصفحتان 21 و22، §8 و§8.4: التعاون بين المهن ومعرفة الظروف. نص المصدر بالفرنسية؛ ولا يستنتج هذا الدرس إجراءً محلياً أو فعالية مقاسة.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.1',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-prevention-system-safety-summary',
      type: 'summary',
      title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
      body: localized(
        'Prévenir une récidive ne se réduit pas à blâmer un individu : cela conjugue collaboration pluriprofessionnelle (p. 21), connaissance des circonstances (§8.4) et formation continue, dans le respect des cadres locaux approuvés.',
        'Preventing recurrence goes beyond individual blame: it combines cross-role collaboration (p. 21), understanding circumstances (§8.4), and continuing training within approved institutional frameworks.',
        'لا تقتصر الوقاية من التكرار على لوم الفرد؛ بل تجمع بين التعاون بين المهن (ص 21)، ومعرفة الظروف (§8.4)، والتكوين المستمر ضمن الأطر المؤسسية المعتمدة.',
      ),
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.1',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }],
    activityIds: [
      'activity-prevention-system-safety',
      'activity-prevention-role-collaboration-matching',
      'activity-prevention-system-safety-application',
      'activity-prevention-system-safety-scenario',
    ],
    learningSequence: [
      { type: 'section', id: 'lesson-prevention-system-safety-curiosity' },
      { type: 'section', id: 'lesson-prevention-system-safety-objective' },
      { type: 'section', id: 'lesson-prevention-system-safety-visual' },
      { type: 'section', id: 'lesson-prevention-system-safety-explanation' },
      { type: 'section', id: 'lesson-prevention-system-safety-example' },
      { type: 'section', id: 'lesson-prevention-system-safety-huddle' },
      { type: 'activity', id: 'activity-prevention-system-safety' },
      { type: 'activity', id: 'activity-prevention-role-collaboration-matching' },
      { type: 'section', id: 'lesson-prevention-system-safety-warning' },
      { type: 'activity', id: 'activity-prevention-system-safety-application' },
      { type: 'activity', id: 'activity-prevention-system-safety-scenario' },
      { type: 'section', id: 'lesson-prevention-system-safety-source' },
      { type: 'section', id: 'lesson-prevention-system-safety-summary' },
    ],
    glossaryTermIds: ['term-prevention', 'term-reporting', 'term-housekeeping'],
    estimatedMinutes: 7,
    status: 'draft',
    contentCategory: 'educational',
    curriculumScope: 'core',
    readinessCategory: 'category_a',
    review: {
      version: '1.2.1',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'lesson-prevention-standard-precautions',
      moduleId: 'module-prevent-aes',
      title: localized(
        'Repérer les précautions standard',
        'Recognize standard precautions',
        'التعرّف على الاحتياطات القياسية',
      ),
      learningObjectives: [],
      objectiveIds: ['objective-standard-precautions'],
      sections: [{
        id: 'lesson-prevention-standard-precautions-curiosity',
        type: 'reflection_prompt',
        title: localized('Avant de commencer', 'Before you start', 'قبل أن تبدأ'),
        prompt: localized(
          'Entre un soin sec sur peau saine, une aspiration bronchique exposant aux projections et un prélèvement sanguin, faut-il porter exactement les mêmes équipements à chaque geste pour respecter les précautions standard ?',
          'Between dry care on intact skin, tracheal suctioning with splash risk, and venipuncture, do standard precautions mean wearing an identical PPE kit for every task?',
          'بين رعاية جافة على جلد سليم، وشفط تنفسي معرض للرذاذ، وسحب عينة دم، هل تعني الاحتياطات القياسية ارتداء المجموعة نفسها تماماً من المعدات في كل إجراء؟',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-prevention-standard-precautions-objective',
        type: 'learning_objective',
        objectiveId: 'objective-standard-precautions',
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-prevention-standard-precautions-visual',
        type: 'image',
        title: localized('Socle commun et barrières modulaires (Guide §8.3)', 'Shared baseline and modular barriers (Guide §8.3)', 'الأساس المشترك والحواجز المتكيفة (الدليل §8.3)'),
        assetReference: 'bundled://ppe-components',
        altText: localized(
          'Schéma à socle et modules : hygiène des mains comme base systématique, puis gants, protection faciale/oculaire ou tablier/surblouse modulés selon le risque d’exposition et de projection de l’activité.',
          'Modular diagram showing hand hygiene as the consistent base alongside gloves, facial/eye shield, and gown/apron matched to each activity’s exposure or splash risk.',
          'مخطط تدرّجي يبين نظافة اليدين كأساس مستمر مع القفازات وواقي الوجه/العين والمئزر تبعاً لخطر التعرض أو التناثر في كل نشاط.',
        ),
        caption: localized(
          'Hygiène des mains (socle) + protections modulaires ajustées à l’activité et au risque de projection.',
          'Hand hygiene (base) + barrier modules matched to task and splash risk.',
          'نظافة اليدين (الأساس) + وسائل حماية تُكيَّف بحسب النشاط وخطر التناثر.',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-prevention-standard-precautions-explanation',
        type: 'explanatory_text',
        title: localized(
          'Des mesures générales, adaptées à l’activité',
          'General measures, matched to the activity',
          'تدابير عامة تُكيّف بحسب النشاط',
        ),
        body: localized(
          'En lien avec l’organisation du service vue précédemment, la disponibilité des fournitures permet d’appliquer concrètement les précautions standard (Guide p. 22, §8.3).\n\nTrois éléments forment le socle :\n• hygiène des mains systématique ;\n• barrières adaptées au risque de contact ou de projection (gants, protection oculaire/faciale, tenue de protection le cas échéant) ;\n• gestes sûrs pour les soins et le matériel.\n\nLe principe reste universel, sans dépendre d’un diagnostic connu. Le niveau de protection s’ajuste au geste et aux procédures approuvées de l’établissement.',
          'Connecting directly to the unit work-organization principles above, reliable supply setup lets clinicians apply standard precautions consistently (Guide p. 22, §8.3).\n\nThree elements form the baseline:\n• consistent hand hygiene;\n• protective barriers matched to contact or splash risk (gloves, eye/face protection, protective clothing when indicated);\n• safe handling of care equipment.\n\nThe baseline stays universal regardless of known patient serostatus. Protection scales with the task and approved facility protocols.',
          'بالارتباط المباشر مع تنظيم العمل في الدرس السابق، يتيح توفر المستلزمات تطبيق الاحتياطات القياسية عملياً (الدليل ص 22، §8.3).\n\nتشكّل ثلاثة عناصر الأساس:\n• نظافة اليدين بصورة دائمة؛\n• حواجز حماية متناسبة مع خطر التلامس أو التناثر (القفازات، حماية العينين/الوجه، المئزر عند اللزوم)؛\n• ممارسات آمنة للعناية والمعدات.\n\nيبقى المبدأ شاملاً دون اشتراط معرفة تشخيص مسبق. وتتكيّف وسائل الحماية بحسب النشاط والبروتوكولات المعتمدة.',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.3.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-prevention-standard-precautions-comparison',
        type: 'comparison',
        title: localized('Principe constant vs adaptation au risque du geste', 'Constant baseline vs task-matched protection', 'مبدأ ثابت مقابل تكيّف مع خطر النشاط'),
        items: [{
          id: 'std-precautions-rigid-myth',
          label: localized('Idée reçue : kit figé', 'Misconception: fixed identical kit', 'تصور خاطئ: مجموعة ثابتة'),
          body: localized(
            'Porter la même combinaison pour tout acte sans distinguer le risque de contact sanguin ou de projection.',
            'Wearing the exact same gear for every task regardless of blood or splash exposure.',
            'ارتداء المعدات نفسها لكل فعل دون النظر في احتمال الدم أو التناثر.',
          ),
        }, {
          id: 'std-precautions-proportional',
          label: localized('Guide §8.3 : barrières adaptées', 'Guide §8.3: matched barriers', 'الدليل §8.3: حماية متناسبة'),
          body: localized(
            'Associer systématiquement l’hygiène des mains à une protection proportionnée au risque de contact ou de projection.',
            'Consistently combine hand hygiene with barrier protection matched to blood-contact or splash risk.',
            'الجمع الدائم بين نظافة اليدين ووسائل الحماية الملائمة لخطر التلامس أو التناثر.',
          ),
        }, {
          id: 'std-precautions-post-aes-distinction',
          label: localized('Hors périmètre : suivi post-AES', 'Distinct domain: post-AES follow-up', 'مجال منفصل: متابعة ما بعد التعرض'),
          body: localized(
            'Les précautions standard préviennent l’exposition en amont ; la vaccination VHB et le suivi post-exposition relèvent d’un autre volet.',
            'Standard precautions act before exposure occurs; HBV vaccination and post-exposure follow-up belong elsewhere.',
            'تهدف الاحتياطات القياسية إلى منع التعرض مسبقاً؛ أما التطعيم أو المتابعة بعد التعرض فمجال آخر.',
          ),
        }],
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-prevention-standard-precautions-summary',
        type: 'summary',
        title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
        body: localized(
          'Les précautions standard forment un socle universel (hygiène des mains + gestes sûrs) associé à des barrières modulées selon l’activité, le risque de projection et les procédures approuvées.',
          'Standard precautions unite a universal baseline (hand hygiene and safe handling) with barriers matched to task risk, splash potential, and approved facility procedures.',
          'تجمع الاحتياطات القياسية بين أساس شامل (نظافة اليدين والممارسات الآمنة) وحواجز متكيفة مع طبيعة النشاط وخطر التناثر والإجراءات المعتمدة.',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-prevention-standard-precautions-boundary',
        type: 'warning',
        body: localized(
          'Cette leçon ne prescrit pas un équipement pour chaque geste et ne définit pas de procédure locale. Les choix concrets et la terminologie officielle arabe en cours de revue relèvent des professionnels et des protocoles approuvés.',
          'This lesson does not prescribe equipment for every task or define a local procedure. Specific choices and formal Arabic terminology pending review belong to professionals and approved protocols.',
          'لا يصف هذا الدرس معدات لكل إجراء ولا يحدد إجراءً محلياً. وتعود الخيارات المحددة والمصطلحات الرسمية قيد المراجعة للمهنيين والبروتوكولات المعتمدة.',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-prevention-standard-precautions-source',
        type: 'reference_card',
        sourceReferenceIds: ['source-guide-national-aes-2025'],
        body: localized(
          'Guide National AES 2025, p. 22, section 8.3. La source donne des exemples de précautions standard; elle ne valide pas leur mise en œuvre locale ni une consigne universelle indépendante du contexte.',
          'National AES Guide 2025, p. 22, section 8.3. The source gives examples of standard precautions; it does not validate local implementation or a context-independent universal instruction.',
          'دليل AES الوطني 2025، ص. 22، القسم 8.3. يورد المصدر أمثلة على الاحتياطات القياسية؛ ولا يصادق على تطبيق محلي أو تعليمات موحّدة مستقلة عن السياق.',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }],
      activityIds: [
        'activity-prevention-standard-precautions',
        'activity-prevention-standard-precautions-matching',
        'activity-prevention-standard-precautions-scenario',
      ],
      learningSequence: [
        { type: 'section', id: 'lesson-prevention-standard-precautions-curiosity' },
        { type: 'section', id: 'lesson-prevention-standard-precautions-objective' },
        { type: 'section', id: 'lesson-prevention-standard-precautions-visual' },
        { type: 'section', id: 'lesson-prevention-standard-precautions-explanation' },
        { type: 'section', id: 'lesson-prevention-standard-precautions-comparison' },
        { type: 'activity', id: 'activity-prevention-standard-precautions' },
        { type: 'activity', id: 'activity-prevention-standard-precautions-matching' },
        { type: 'activity', id: 'activity-prevention-standard-precautions-scenario' },
        { type: 'section', id: 'lesson-prevention-standard-precautions-boundary' },
        { type: 'section', id: 'lesson-prevention-standard-precautions-source' },
        { type: 'section', id: 'lesson-prevention-standard-precautions-summary' },
      ],
      glossaryTermIds: [
        'term-standard-precautions',
        'term-hand-hygiene',
        'term-ppe',
        'term-prevention',
      ],
      estimatedMinutes: 7,
      status: 'draft',
      contentCategory: 'clinical',
      curriculumScope: 'core',
      readinessCategory: 'category_b',
      review: {
        version: '1.3.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'lesson-prevention-sharps-workspace',
      moduleId: 'module-prevent-aes',
      title: localized(
        'Réduire les risques liés aux objets piquants et tranchants',
        'Reduce sharps-related risks',
        'الحد من مخاطر الأدوات الحادة والوخزية',
      ),
      learningObjectives: [],
      objectiveIds: ['objective-sharps-workspace'],
      sections: [{
        id: 'lesson-prevention-sharps-workspace-curiosity',
        type: 'reflection_prompt',
        title: localized('Avant de commencer', 'Before you start', 'قبل أن تبدأ'),
        prompt: localized(
          'Après un prélèvement en chambre, le collecteur à aiguilles est resté loin dans la salle de soins et semble déjà plein. Quelles mauvaises habitudes risquent alors de s’installer, et quels principes du Guide (p. 22) protègent le soignant ?',
          'Right after bedside venipuncture, the sharps container is far down the corridor and already near its limit. Which risky habits tend to happen next, and what principles on Guide p. 22 prevent them?',
          'بعد سحب دم بالغرفة، تُركت حاوية الأدوات الحادة بعيداً في قاعة الرعاية وبدت ممتلئة. ما السلوكيات المحفوفة بالخطر التي قد تقع عندئذ، وما مبادئ الدليل (ص 22) للوقاية منها؟',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-prevention-sharps-workspace-objective',
        type: 'learning_objective',
        objectiveId: 'objective-sharps-workspace',
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-prevention-sharps-workspace-visual',
        type: 'image',
        title: localized('Principes de sécurité au poste de travail (Guide §8.3)', 'Workspace sharps-safety principles (Guide §8.3)', 'مبادئ السلامة مع الأدوات الحادة (الدليل §8.3)'),
        assetReference: 'bundled://sharps-container',
        altText: localized(
          'Schéma à deux repères : à gauche le refus du recapuchonnage et du désassemblage manuel, à droite un collecteur adapté à proximité avec repère de remplissage à ne pas dépasser.',
          'Two-part diagram: left indicates avoiding recapping and manual disconnection; right illustrates a nearby sharps container with a fill threshold not to exceed.',
          'مخطط من جزأين: اليسار يرمز لتجنب إعادة التغطية والفصل اليدوي، واليمين يعرض حاوية أدوات حادة قريبة ذات خط حد امتلاء لا يُتجاوز.',
        ),
        caption: localized(
          'Pas de recapuchonnage/désassemblage manuel + collecteur adéquat à portée de main, sans surcharge.',
          'No recapping or manual disconnection + suitable container within reach, never overfilled.',
          'دون إعادة تغطية أو فصل يدوي + حاوية مناسبة قريبة دون ملء مفرط.',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-prevention-sharps-workspace-explanation',
        type: 'explanatory_text',
        title: localized(
          'Penser à la sécurité du poste de travail',
          'Think about workspace safety',
          'التفكير في سلامة مكان العمل',
        ),
        body: localized(
          'À la page 22 (§8.3), le Guide national identifie trois principes de prévention des blessures par objets piquants ou tranchants :\n• éviter le recapuchonnage et le désassemblage manuel ;\n• privilégier les techniques sans contact ;\n• prévoir un collecteur adapté à proximité, sans le surcharger.\n\nPourquoi les relier ? Disposer le collecteur avant l’acte rend inutiles le transport à nu et les gestes à risque.\n\nLimite : cette leçon aide à reconnaître ces principes. Elle ne statue ni sur d’éventuelles exceptions locales encadrées ni sur un circuit de déchets.',
          'On page 22 (§8.3), the national Guide identifies three sharps-injury prevention principles:\n• avoid recapping and manual disconnection;\n• favor no-touch techniques;\n• keep an appropriate sharps container within reach without overfilling it.\n\nWhy connect them? Preparing the container before care eliminates risky carry and recapping pressure.\n\nLimit: this lesson builds principle recognition. It neither adjudicates possible policy exceptions nor defines waste disposal routes.',
          'في الصفحة 22 (§8.3)، يحدّد الدليل الوطني ثلاثة مبادئ للوقاية من إصابات الأدوات الحادة:\n• تجنب إعادة تغطية الإبر وفصلها يدوياً؛\n• تفضيل تقنيات عدم اللمس؛\n• توفير حاوية مناسبة بالقرب دون ملئها أكثر من اللازم.\n\nلماذا نربطها؟ تجهيز الحاوية قبل الإجراء يمنع التنقل بأداة مكشوفة أو محاولة إعادة التغطية.\n\nحدّ: يركز الدرس على استيعاب هذه المبادئ، ولا يبت في الاستثناءات المحتملة أو مسارات النفايات.',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.3.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-prevention-sharps-workspace-comparison',
        type: 'comparison',
        title: localized('Organisation sûre vs gestes et conditions à risque', 'Safe setup vs high-risk handling habits', 'التنظيم الآمن مقابل الممارسات الخطرة'),
        items: [{
          id: 'sharps-compare-safe-setup',
          label: localized('Poste anticipé (§8.3)', 'Prepared workspace (§8.3)', 'تجهيز مسبق (§8.3)'),
          body: localized(
            'Collecteur adéquat à portée de main non surchargé + techniques sans contact.',
            'Suitable sharps collector within arm’s reach and not overfilled + no-touch workflow.',
            'حاوية مناسبة في متناول اليد غير ممتلئة بإفراط + تقنيات دون لمس.',
          ),
        }, {
          id: 'sharps-compare-avoid-gestures',
          label: localized('Gestes à éviter (§8.3)', 'Actions to avoid (§8.3)', 'أفعال ينبغي تجنبها (§8.3)'),
          body: localized(
            'Ne pas recapuchonner les aiguilles, ne pas désassembler manuellement et ne pas laisser déborder le collecteur.',
            'Do not recap needles, do not manually disconnect sharps, and never overfill containers.',
            'عدم إعادة تغطية الإبر، وعدم فصلها يدوياً، وعدم ترك الحاوية تفيض.',
          ),
        }, {
          id: 'sharps-compare-policy-boundary',
          label: localized('Exceptions sous arbitrage officiel', 'Exceptions pending clinical policy review', 'استثناءات قيد التحكيم السريري'),
          body: localized(
            'Toute éventuelle exception locale encadrée relève exclusivement des protocoles cliniques officiellement validés.',
            'Any theoretical exceptional local policy remains pending Tunisian clinical and infection-control adjudication.',
            'أي استثناء محلي محتمل يبقى رهين البت الرسمي ضمن البروتوكولات السريرية المعتمدة.',
          ),
        }],
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-prevention-sharps-workspace-summary',
        type: 'summary',
        title: localized('À retenir', 'Key takeaways', 'الخلاصة'),
        body: localized(
          'La prévention des objets piquants et tranchants associe l’organisation préalable du poste (collecteur adéquat proche et non surchargé) aux pratiques sans contact ni recapuchonnage.',
          'Sharps prevention pairs advance workspace readiness (suitable, un-overfilled collector within arm’s reach) with no-touch handling and no recapping.',
          'تجمع الوقاية من الأدوات الحادة بين التجهيز المسبق لمكان العمل (حاوية مناسبة قريبة وغير مملوءة بإفراط) وتجنب اللمس وإعادة التغطية.',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-prevention-sharps-workspace-boundary',
        type: 'warning',
        body: localized(
          'Les choix de matériel, éventuelles exceptions encadrées et circuits de déchets dépendent des procédures locales approuvées. Cette leçon ne traite pas de vaccination contre le VHB ni de conduite post-exposition.',
          'Equipment choices, possible exceptional policies, and waste routes remain pending clinical validation and depend on approved local procedures. This lesson covers neither HBV vaccination nor post-exposure management.',
          'تعتمد خيارات المعدات والاستثناءات المحتملة ومسارات النفايات على الإجراءات المعتمدة وتبقى رهن التحقق السريري. ولا يتناول الدرس التطعيم أو تدبير ما بعد التعرض.',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }, {
        id: 'lesson-prevention-sharps-workspace-source',
        type: 'reference_card',
        sourceReferenceIds: ['source-guide-national-aes-2025'],
        body: localized(
          'Guide National AES 2025, p. 22, section 8.3. Le guide soutient ces principes généraux, mais ne valide pas le choix d’un équipement spécifique ni une procédure institutionnelle actuelle.',
          'National AES Guide 2025, p. 22, section 8.3. The guide supports these general principles, but does not validate a specific equipment choice or a current institutional procedure.',
          'يدعم دليل AES الوطني 2025، ص. 22، القسم 8.3، هذه المبادئ العامة، لكنه لا يصادق على اختيار معدات محددة أو إجراء مؤسسي حالي.',
        ),
        status: 'draft',
        contentCategory: 'clinical',
        review: {
          version: '1.2.0',
          sourceReferences: ['source-guide-national-aes-2025'],
        },
      }],
      activityIds: [
        'activity-prevention-sharps-workspace',
        'activity-prevention-sharps-classification',
        'activity-prevention-sharps-workspace-scenario',
      ],
      learningSequence: [
        { type: 'section', id: 'lesson-prevention-sharps-workspace-curiosity' },
        { type: 'section', id: 'lesson-prevention-sharps-workspace-objective' },
        { type: 'section', id: 'lesson-prevention-sharps-workspace-visual' },
        { type: 'section', id: 'lesson-prevention-sharps-workspace-explanation' },
        { type: 'section', id: 'lesson-prevention-sharps-workspace-comparison' },
        { type: 'activity', id: 'activity-prevention-sharps-workspace' },
        { type: 'activity', id: 'activity-prevention-sharps-classification' },
        { type: 'activity', id: 'activity-prevention-sharps-workspace-scenario' },
        { type: 'section', id: 'lesson-prevention-sharps-workspace-boundary' },
        { type: 'section', id: 'lesson-prevention-sharps-workspace-source' },
        { type: 'section', id: 'lesson-prevention-sharps-workspace-summary' },
      ],
      glossaryTermIds: [
        'term-sharps-container',
        'term-recap',
        'term-housekeeping',
        'term-prevention',
      ],
      estimatedMinutes: 7,
      status: 'draft',
      contentCategory: 'clinical',
      curriculumScope: 'core',
      readinessCategory: 'category_b',
      review: {
        version: '1.3.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, p14BranchingScenarioLesson, immediateExposureResponseLesson, handHygieneLesson, ppeDonningDoffingLesson],
  activities: [{
    id: 'activity-p14-workplace-exposure-scenario',
    type: 'scenario_branch',
    prompt: localized(
      'Une situation fictive commence près d’un sac de déchets à risque : après une piqûre cutanée imprévue, choisissez la réaction professionnelle responsable.',
      'A fictional situation begins near a waste bag: after an unexpected finger prick, choose the responsible professional response.',
      'تبدأ حالة افتراضية قرب كيس نفايات: بعد وخز جلدي غير مقصود، اختر التصرف المهني المسؤول.',
    ),
    instructions: localized(
      'Choisissez une option, lisez le retour, puis suivez la conséquence de votre choix.',
      'Choose an option, read the feedback, then follow the consequence of your choice.',
      'اختر خياراً واقرأ الملاحظات ثم اتبع نتيجة اختيارك.',
    ),
    hint: localized(
      'Pensez en trois temps sûrs : interrompre le geste, signaler rapidement au professionnel compétent et attendre son avis sans s’auto-prescrire.',
      'Follow three safe boundaries: stop the task, report promptly to the designated clinician, and await professional advice without self-prescribing.',
      'التزم بثلاث خطوات آمنة: توقف عن النشاط، أبلغ المختص بسرعة، وانتظر التقييم المهني دون وصف ذاتي.',
    ),
    feedback: localized(
      'Ce scénario enseigne la reconnaissance, le signalement et la recherche d’une évaluation professionnelle.',
      'This scenario teaches recognition, reporting and seeking professional evaluation.',
      'يعلم هذا السيناريو التعرّف والإبلاغ وطلب التقييم المهني.',
    ),
    scenarioLabel: localized(
      'Cas fictif de lieu de soin',
      'Fictional care-setting case',
      'حالة افتراضية في مكان رعاية',
    ),
    branches: [{
      id: 'p14-route-workplace',
      label: localized('Parcours professionnel', 'Professional care pathway', 'مسار رعاية مهني'),
      outcomeText: localized('Les décisions montrent les conséquences éducatives du signalement et de l’attente de guidance.', 'The decisions show educational consequences of reporting and awaiting professional guidance.', 'تظهر القرارات النتائج التعليمية للإبلاغ وانتظار الإرشاد المهني.'),
    }],
    initialBranchId: 'p14-route-workplace',
    terminalBranchIds: ['p14-route-workplace'],
    fictionalCase: true,
    initialNodeId: 'p14-node-start',
    nodes: [{
      id: 'p14-node-start',
      text: localized(
        'Dans un service fictif, une aiguille est manipulée près d’un sac poubelle. Après l’échange de matériel, vous constatez une piqûre cutanée récente. Que faites-vous immédiatement après avoir reconnu la situation?',
        'In a fictional care setting, a needle is being handled near a waste bag. After a change of equipment, you notice a recent puncture wound. What do you do after recognizing the situation?',
        'في مكان رعاية افتراضي، يتم التعامل مع إبرة قرب كيس نفايات. وبعد تبديل الأداة، تلاحظ وخزاً جلدياً حديثاً. ماذا تفعل فور التعرف على الحالة؟',
      ),
      choices: [{
        id: 'p14-choice-report-and-stop',
        text: localized(
          'Cesser l’activité, retirer tout besoin immédiat non sécurisé, puis signaler rapidement au médecin du travail ou au médecin référent.',
          'Stop the activity, remove any immediate unsafe exposure behavior, and report promptly to the occupational-health or referring physician.',
          'توقف عن النشاط وتجنب أي تصرف غير آمن فوراً ثم أبلغ الطبيب المهني أو الطبيب المرجع بسرعة.',
        ),
        feedback: {
          rationale: localized(
            'Le signalement rapide permet une évaluation professionnelle sans prétendre déterminer elle-même la conduite clinique.',
            'Prompt reporting enables professional evaluation without claiming to determine clinical action yourself.',
            'يتيح الإبلاغ السريع التقييم المهني دون الادعاء بتحديد الإجراء السريري بنفسك.',
          ),
          correctiveTakeaway: localized(
            'Reconnaître, arrêter l’activité et demander une évaluation professionnelle.',
            'Recognize, stop the activity and seek professional evaluation.',
            'تعرف وتوقف واطلب تقييماً مهنياً.',
          ),
          clinicalBoundary: localized(
            'Ce choix reste éducatif et ne remplace pas une évaluation professionnelle.',
            'This choice remains educational and does not replace professional evaluation.',
            'هذا الخيار تعليمي ولا يحل محل التقييم المهني.',
          ),
        },
        nextNodeId: 'p14-node-professional-guidance',
      }, {
        id: 'p14-choice-hide-incident',
        text: localized(
          'Continuer les soins puis décider plus tard si la situation doit être mentionnée.',
          'Continue care and decide later whether to mention the situation.',
          'تابع الرعاية ثم قرر لاحقاً هل تذكر الحالة.',
        ),
        feedback: {
          rationale: localized(
            'Retarder le signalement peut retarder l’évaluation professionnelle. Dans cette situation, la réponse responsable est d’arrêter puis de demander une guidance.',
            'Delaying reporting may delay professional evaluation. In this situation, the responsible response is to stop and seek guidance.',
            'قد يؤخر تأخير الإبلاغ التقييم المهني. في هذه الحالة، الاستجابة المسؤولة هي التوقف وطلب الإرشاد.',
          ),
          correctiveTakeaway: localized(
            'Ne poursuivez pas comme si rien ne s’était passé : signalez l’événement rapidement.',
            'Do not continue as if nothing happened: report the event promptly.',
            'لا تواصل وكأن شيئاً لم يحدث؛ بل بلغ عن الحدث بسرعة.',
          ),
          clinicalBoundary: localized(
            'Le scénario ne choisit aucun traitement, PEP ou délai clinique.',
            'The scenario chooses no treatment, PEP or clinical interval.',
            'لا يختار السيناريو علاجاً أو وقاية بعد التعرض أو مدة سريرية.',
          ),
        },
        nextNodeId: 'p14-node-corrective-reporting',
      }],
    }, {
      id: 'p14-node-professional-guidance',
      text: localized(
        'Vous avez signalé la situation. Lors du prochain choix, que faut-il privilégier?',
        'You have reported the situation. For the next choice, what should you prioritize?',
        'لقد أبلغت عن الحالة. في الاختيار التالي، ماذا ينبغي أن تعطيه الأولوية؟',
      ),
      choices: [{
        id: 'p14-choice-follow-authorized-process',
        text: localized(
          'Suivre le processus approuvé du service et les instructions du professionnel désigné.',
          'Follow the approved facility process and instructions from the designated professional.',
          'اتبع عملية المؤسسة المعتمدة والتعليمات الصادرة عن المختص المعني.',
        ),
        feedback: {
          rationale: localized(
            'Le scénario ne définit pas un protocole local. L’évaluation professionnelle décide des étapes autorisées.',
            'The scenario does not define a local protocol. Professional evaluation decides authorized next steps.',
            'لا يحدد السيناريو بروتوكولاً محلياً. يقرر التقييم المهني الخطوات المصرح بها.',
          ),
          clinicalBoundary: localized(
            'Suivre le professionnel désigné ne constitue pas une décision automatique du scénario.',
            'Following the designated professional is not an automatic decision by the scenario.',
            'اتباع المختص المعني ليس قراراً آلياً من السيناريو.',
          ),
        },
        nextNodeId: 'p14-terminal-responsible',
      }, {
        id: 'p14-choice-self-prescribe',
        text: localized(
          'Choisir soi-même un traitement ou un calendrier de suivi.',
          'Choose treatment or a follow-up schedule independently.',
          'اختر العلاج أو جدول المتابعة بنفسك.',
        ),
        feedback: {
          rationale: localized(
            'Cette option dépasse le rôle pédagogique du scénario et ne remplace pas l’évaluation professionnelle.',
            'This option exceeds the educational role of the scenario and does not replace professional evaluation.',
            'يتجاوز هذا الخيار الدور التعليمي للسيناريو ولا يحل محل التقييم المهني.',
          ),
          clinicalBoundary: localized(
            'Le scénario ne choisit ni médicament, ni test, ni PEP, ni calendrier.',
            'The scenario chooses no medication, test, PEP or schedule.',
            'لا يختار السيناريو دواءً أو فحصاً أو وقاية بعد التعرض أو جدولاً.',
          ),
        },
        nextNodeId: 'p14-terminal-corrective-guidance',
      }],
    }, {
      id: 'p14-node-corrective-reporting',
      text: localized(
        'Après avoir retardé le signalement, vous pouvez encore corriger le chemin. Que choisissez-vous maintenant?',
        'After delaying the report, you can still correct course. What do you choose now?',
        'بعد تأخير الإبلاغ، ما زال بإمكانك تصحيح المسار. ماذا تختار الآن؟',
      ),
      choices: [{
        id: 'p14-choice-corrective-report',
        text: localized(
          'Arrêter l’activité et signaler immédiatement à l’autorité appropriée.',
          'Stop the activity and report immediately to the appropriate authority.',
          'توقف عن النشاط وأبلغ فوراً للجهة المناسبة.',
        ),
        feedback: {
          rationale: localized(
            'Corriger rapidement peut permettre une évaluation rapide; cela ne garantit pas une issue clinique.',
            'Correcting promptly may allow rapid evaluation; it does not guarantee a clinical outcome.',
            'قد يسمح التصحيح السريع بتقييم سريع؛ لكنه لا يضمن نتيجة سريرية.',
          ),
          clinicalBoundary: localized(
            'Cette correction reste éducative et ne constitue pas une prescription.',
            'This correction remains educational and is not a prescription.',
            'هذا التصحيح تعليمي ولا يشكل وصفة.',
          ),
        },
        nextNodeId: 'p14-terminal-corrected',
      }, {
        id: 'p14-choice-ignore-guidance',
        text: localized(
          'Ignorer l’événement et poursuivre sans assistance.',
          'Ignore the event and continue without guidance.',
          'تجاهل الحدث وتابع دون إرشاد.',
        ),
        feedback: {
          rationale: localized(
            'Cette option évite l’évaluation professionnelle et ne constitue pas une conduite responsable.',
            'This option avoids professional evaluation and is not a responsible course.',
            'يتجنب هذا الخيار التقييم المهني ولا يمثل مساراً مسؤولاً.',
          ),
          clinicalBoundary: localized(
            'L’inaction ne crée aucune conduite clinique approuvée dans ce scénario.',
            'Inaction creates no approved clinical course in this scenario.',
            'لا يخلق عدم التصرف مساراً سريرياً معتمداً في هذا السيناريو.',
          ),
        },
        nextNodeId: 'p14-terminal-missed-guidance',
      }],
    }, {
      id: 'p14-terminal-responsible',
      text: localized('Chemin responsable', 'Responsible pathway', 'مسار مسؤول'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Vous avez reconnu la situation, signalé rapidement et laissé l’évaluation professionnelle guider la suite. Cela ne certifie aucune compétence clinique.',
          'You recognized the situation, reported promptly and allowed professional evaluation to guide the next steps. This does not certify clinical competence.',
          'تعرفت إلى الحالة وأبلغت سريعاً وترك التقييم المهني يوجه الخطوات التالية. وهذا لا يثبت كفاءة سريرية.',
        ),
      },
    }, {
      id: 'p14-terminal-corrected',
      text: localized('Signalement corrigé', 'Corrected reporting', 'إبلاغ مصحح'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'La correction est un apprentissage utile : arrêter, signaler et demander une évaluation professionnelle.',
          'The correction is useful learning: stop, report and seek professional evaluation.',
          'التصحيح تعلّم مفيد: توقف وأبلغ واطلب تقييماً مهنياً.',
        ),
      },
    }, {
      id: 'p14-terminal-corrective-guidance',
      text: localized('Limite clinique', 'Clinical boundary', 'حد سريري'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Le bon chemin est de demander une évaluation professionnelle; aucune décision de traitement ou PEP n’est prise dans ce scénario.',
          'The right path is to seek professional evaluation; no treatment or PEP decision is made in this scenario.',
          'المسار الصحيح هو طلب تقييم مهني؛ ولا يتخذ السيناريو قرار علاج أو وقاية بعد التعرض.',
        ),
      },
    }, {
      id: 'p14-terminal-missed-guidance',
      text: localized('Sans évaluation professionnelle', 'Without professional evaluation', 'دون تقييم مهني'),
      choices: [],
      terminal: {
        state: 'not_completed',
        debrief: localized(
          'Ignorer une exposition empêche une évaluation professionnelle. Le chemin responsable reste : arrêter et signaler.',
          'Ignoring an exposure prevents professional evaluation. The responsible path remains: stop and report.',
          'تجاهل التعرض يمنع التقييم المهني. المسار المسؤول هو التوقف والإبلاغ.',
        ),
      },
    }],
    retryPolicy: { allowRetry: true },
    feedbackSpec: {
      outcome: localized(
        'Orientation vers l’arrêt du geste, le signalement rapide et le relais médical validé.',
        'Guides toward pausing work, prompt notification, and validated medical follow-up.',
        'توجيه نحو إيقاف النشاط والتبليغ السريع والمتابعة الطبية المعتمدة.',
      ),
      rationale: localized(
        'Arrêter l’activité et solliciter l’évaluation du médecin du travail ou du médecin référent préserve le circuit professionnel sans substituer d’auto-prescription.',
        'Pausing work and alerting occupational-health or referring physicians preserves the proper care pathway without self-prescribing PEP or timing.',
        'إيقاف النشاط وإبلاغ طبيب الشغل أو الطبيب المرجعي يحفظ المسار المهني دون ارتجال علاج أو توقيت ذاتي.',
      ),
      correctiveTakeaway: localized(
        'À retenir : arrêter + signaler sans retard ≠ décider soi-même d’un traitement ou du calendrier.',
        'Takeaway: stop + notify promptly ≠ self-selecting medication or follow-up dates.',
        'الخلاصة: التوقف والتبليغ السريع ≠ اختيار دواء أو مواعيد متابعة ذاتياً.',
      ),
      clinicalBoundary: localized(
        'Ce scénario est fictif et ne constitue ni un diagnostic, ni un choix de traitement ou de TPE, ni un protocole local.',
        'This scenario is fictional and sets no diagnosis, treatment or PEP decision, or facility protocol.',
        'هذا السيناريو افتراضي ولا يشكل تشخيصاً أو قرار علاج أو وقاية بعد التعرض أو بروتوكولاً محلياً.',
      ),
      retryGuidance: localized(
        'Explorez la différence entre signalement immédiat, correction après retard et inaction.',
        'Explore how immediate reporting, late correction, and silence diverge clinically.',
        'قارن بين التبليغ الفوري وتصحيح التأخير وتجاهل الحادث.',
      ),
      sourceReferenceIds: ['source-guide-national-aes-2025'],
    },
    objectiveIds: ['objective-p14-branching-exposure-response'],
    status: 'under_clinical_review',
    contentCategory: 'clinical',
    review: {
      version: '0.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-p25-hand-rub-palm',
    type: 'image_hotspot',
    prompt: localized(
      'Identifiez la zone de la friction paume contre paume.',
      'Identify the palm-to-palm rubbing area.',
      'حدّد منطقة فرك راحة اليد مقابل راحة اليد.',
    ),
    instructions: localized(
      'Touchez la zone sur l’image ou choisissez la cible dans la liste accessible.',
      'Touch the area on the image or choose the target from the accessible list.',
      'المس المنطقة على الصورة أو اختر الهدف من القائمة سهلة الاستخدام.',
    ),
    feedback: localized(
      'Le repère visuel porte sur les paumes l’une contre l’autre.',
      'The visual target shows one palm rubbing against the other.',
      'يشير الهدف البصري إلى راحة اليد مقابل راحة اليد الأخرى.',
    ),
    assetReference: 'bundled://academy/education/activities/image-hotspot/hand-rub-palm@v1',
    altText: localized(
      'Deux représentations de mains face à face avec une zone centrale de paume contre paume.',
      'Two facing hand illustrations with a central palm-to-palm rubbing area.',
      'تمثيلان ليدين متقابلتين ومنطقة وسطية لفرك راحة مقابل راحة.',
    ),
    sceneDescription: localized(
      'Cette illustration reste un repère visuel sous revue; elle ne définit pas une durée ou un produit.',
      'This illustration remains a visual reference under review; it defines no duration or product.',
      'هذا الرسم مرجع بصري قيد المراجعة ولا يحدد مدة أو منتجاً.',
    ),
    correctTargetIds: ['target-palms'],
    targets: [{
      id: 'target-palms',
      label: localized('Paume contre paume', 'Palm to palm', 'راحة مقابل راحة'),
      geometry: { type: 'circle', cx: 0.5, cy: 0.5, radius: 0.19 },
      correct: true,
      correctFeedback: localized(
        'C’est la zone centrale où les paumes se font face.',
        'This is the central area where the palms face each other.',
        'هذه هي المنطقة الوسطى التي تتقابل فيها راحتا اليدين.',
      ),
    }, {
      id: 'target-left-hand',
      label: localized('Main gauche', 'Left hand', 'اليد اليسرى'),
      geometry: { type: 'circle', cx: 0.28, cy: 0.5, radius: 0.16 },
      correct: false,
      incorrectFeedback: localized(
        'Une seule main n’identifie pas la friction paume contre paume.',
        'A single hand does not identify the palm-to-palm movement.',
        'اليد الواحدة وحدها لا تمثل فرك راحة مقابل راحة.',
      ),
    }, {
      id: 'target-right-hand',
      label: localized('Main droite', 'Right hand', 'اليد اليمنى'),
      geometry: { type: 'circle', cx: 0.72, cy: 0.5, radius: 0.16 },
      correct: false,
      incorrectFeedback: localized(
        'Choisissez la zone centrale où les deux paumes sont en relation.',
        'Choose the central area where both palms meet.',
        'اختر المنطقة الوسطى التي تتلامس فيها راحتا اليدين.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    feedbackSpec: {
      clinicalBoundary: localized(
        'Cette activité est éducative et ne certifie pas une compétence pratique.',
        'This activity is educational and does not certify practical competence.',
        'هذا النشاط تعليمي ولا يثبت كفاءة عملية.',
      ),
    },
    status: 'under_clinical_review',
    contentCategory: 'clinical',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-who-handrub-poster-2009'],
    },
  }, {
    id: 'activity-p25-ppe-cuff',
    type: 'image_hotspot',
    prompt: localized(
      'Identifiez la relation entre le poignet du gant et la manche de la blouse.',
      'Identify the relationship between the glove cuff and gown sleeve.',
      'حدّد العلاقة بين طرف القفاز وكُمّ الرداء.',
    ),
    instructions: localized(
      'Touchez le bord du gant passant sur la manche ou utilisez la liste.',
      'Touch the glove cuff over the sleeve or use the accessible list.',
      'المس طرف القفاز فوق الكُم أو استخدم القائمة.',
    ),
    feedback: localized(
      'Le repère attendu est le bord du gant recouvrant la manche.',
      'The visual target is the glove cuff covering the sleeve.',
      'الهدف البصري هو طرف القفاز الذي يغطي الكُم.',
    ),
    assetReference: 'bundled://academy/education/activities/image-hotspot/ppe-cuff@v1',
    altText: localized(
      'Une blouse avec une manche claire et un gant dont le bord recouvre le poignet.',
      'A gown with a light sleeve and a glove cuff covering the wrist.',
      'رداء بكُم فاتح وقفاز طرفه يغطي المعصم.',
    ),
    correctTargetIds: ['target-cuff'],
    targets: [{
      id: 'target-cuff',
      label: localized('Bord du gant sur la manche', 'Glove cuff over sleeve', 'طرف القفاز فوق الكُم'),
      geometry: { type: 'polygon', points: [{ x: 0.28, y: 0.34 }, { x: 0.72, y: 0.34 }, { x: 0.72, y: 0.56 }, { x: 0.28, y: 0.56 }] },
      correct: true,
      correctFeedback: localized(
        'Ce bord représente le gant recouvrant la manche.',
        'This edge represents the glove covering the sleeve.',
        'يمثل هذا الطرف القفاز الذي يغطي الكُم.',
      ),
    }, {
      id: 'target-gown',
      label: localized('Corps de la blouse', 'Gown body', 'جسم الرداء'),
      geometry: { type: 'polygon', points: [{ x: 0.15, y: 0.62 }, { x: 0.85, y: 0.62 }, { x: 0.85, y: 0.88 }, { x: 0.15, y: 0.88 }] },
      correct: false,
      incorrectFeedback: localized(
        'Le corps de la blouse n’est pas la relation gant-manche recherchée.',
        'The gown body is not the glove-to-sleeve relationship requested.',
        'جسم الرداء ليس العلاقة المطلوبة بين القفاز والكُم.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    feedbackSpec: {
      clinicalBoundary: localized(
        'Ce repère reste une illustration sous revue.',
        'This visual reference remains under review.',
        'هذا المرجع البصري ما زال قيد المراجعة.',
      ),
    },
    status: 'under_clinical_review',
    contentCategory: 'clinical',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-cdc-ppe-sequence'],
    },
  }, {
    id: 'activity-p25-exposure-wash',
    type: 'image_hotspot',
    prompt: localized(
      'Identifiez la zone de nettoyage à l’eau courante et au savon.',
      'Identify the running-water-and-soap cleaning area.',
      'حدّد منطقة التنظيف بالماء الجاري والصابون.',
    ),
    instructions: localized(
      'Touchez la zone concernée ou choisissez une cible accessible.',
      'Touch the relevant area or choose an accessible target.',
      'المس المنطقة ذات الصلة أو اختر هدفاً متاحاً.',
    ),
    feedback: localized(
      'Le repère attendu est la zone sous l’eau avec du savon.',
      'The expected target is the area under running water with soap.',
      'الهدف المتوقع هو المنطقة تحت الماء الجاري والصابون.',
    ),
    assetReference: 'bundled://academy/education/activities/image-hotspot/exposure-wash@v1',
    altText: localized(
      'Une zone cutanée exposée, un robinet d’eau courante et une zone de savon.',
      'An exposed skin area, running water and a soap area.',
      'منطقة جلدية متعرضة وصنبور ماء ومنطقة صابون.',
    ),
    correctTargetIds: ['target-wash'],
    targets: [{
      id: 'target-wash',
      label: localized('Eau courante et savon', 'Running water and soap', 'الماء الجاري والصابون'),
      geometry: { type: 'polygon', points: [{ x: 0.55, y: 0.25 }, { x: 0.78, y: 0.25 }, { x: 0.78, y: 0.68 }, { x: 0.55, y: 0.68 }] },
      correct: true,
      correctFeedback: localized(
        'Cette zone illustre le nettoyage soutenu par l’eau courante et le savon.',
        'This area illustrates cleaning with running water and soap.',
        'توضح هذه المنطقة التنظيف بالماء الجاري والصابون.',
      ),
    }, {
      id: 'target-wound',
      label: localized('Blessure', 'Injury', 'الجرح'),
      geometry: { type: 'circle', cx: 0.26, cy: 0.48, radius: 0.16 },
      correct: false,
      incorrectFeedback: localized(
        'La blessure est la situation initiale; choisissez la zone de nettoyage.',
        'The injury is the initial situation; choose the cleaning area.',
        'الجرح هو الوضع الأولي؛ اختر منطقة التنظيف.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    feedbackSpec: {
      clinicalBoundary: localized(
        'Cette activité ne définit ni antiseptique ni durée.',
        'This activity defines no antiseptic or duration.',
        'لا يحدد هذا النشاط مطهراً ولا مدة.',
      ),
    },
    status: 'under_clinical_review',
    contentCategory: 'clinical',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-active-retrieval',
    type: 'mcq',
    prompt: localized(
      'Quelle pratique représente le mieux la récupération active?',
      'Which practice best represents active retrieval?',
      'أي ممارسة تمثل الاستدعاء النشط على نحو أفضل؟',
    ),
    instructions: localized(
      'Choisissez une seule réponse.',
      'Choose one answer.',
      'اختر إجابة واحدة.',
    ),
    feedback: localized(
      'La récupération active demande de rappeler l’idée avant de consulter la réponse.',
      'Active retrieval asks you to recall the idea before checking the answer.',
      'يتطلب الاستدعاء النشط تذكر الفكرة قبل مراجعة الإجابة.',
    ),
    options: [
      {
        id: 'retrieval-passive',
        text: localized(
          'Relire le texte sans se tester',
          'Reread the text without self-testing',
          'إعادة قراءة النص دون اختبار الذات',
        ),
      },
      {
        id: 'retrieval-active',
        text: localized(
          'Formuler l’idée de mémoire puis vérifier',
          'State the idea from memory, then verify',
          'صياغة الفكرة من الذاكرة ثم التحقق',
        ),
      },
    ],
    correctOptionId: 'retrieval-active',
    optionFeedback: [
      {
        optionId: 'retrieval-passive',
        explanation: localized(
          'Une relecture sans rappel n’oblige pas à retrouver activement l’information.',
          'Rereading without recall does not require active retrieval.',
          'لا تتطلب إعادة القراءة دون استدعاء استدعاء المعلومة بصورة نشطة.',
        ),
      },
      {
        optionId: 'retrieval-active',
        explanation: localized(
          'La formulation de mémoire puis la vérification rendent l’apprentissage plus observable.',
          'Stating the idea from memory and then checking makes learning more observable.',
          'صياغة الفكرة من الذاكرة ثم التحقق تجعل التعلم أكثر قابلية للملاحظة.',
        ),
      },
    ],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-active-retrieval'],
    status: 'under_clinical_review',
    contentCategory: 'educational',
    review: {
      version: '1.0.0',
      sourceReferences: ['source-roediger-butler-2011'],
      publicationEvidence: educationalEvidence(),
    },
  }, {
    id: 'activity-active-retrieval-application-v1-1',
    type: 'mcq',
    prompt: localized(
      'Dans l’exemple de l’horaire fictif, quelle description distingue le mieux les deux façons de réviser ?',
      'In the fictional schedule example, which description best distinguishes the two study approaches?',
      'في مثال الجدول الافتراضي، أي وصف يميز بصورة أفضل بين طريقتي المراجعة؟',
    ),
    instructions: localized(
      'Choisissez la description qui correspond à une tentative de rappel avant vérification.',
      'Choose the description that includes trying to recall before checking.',
      'اختر الوصف الذي يتضمن محاولة التذكر قبل التحقق.',
    ),
    feedback: localized(
      'La distinction porte sur l’ordre : tenter de rappeler d’abord, puis consulter la source pour vérifier.',
      'The distinction is the order: try to recall first, then consult the source to check.',
      'يتمثل الفرق في الترتيب: حاول التذكر أولاً، ثم ارجع إلى المصدر للتحقق.',
    ),
    feedbackSpec: {
      rationale: localized(
        'La récupération est tentée lorsque la source est fermée ; la relecture ou la copie avec le texte visible ne demandent pas ce rappel préalable.',
        'Retrieval is attempted while the source is closed; rereading or copying with the text visible does not require that prior recall.',
        'تُجرّب عملية الاستدعاء عندما يكون المصدر مغلقاً؛ أما إعادة القراءة أو النسخ والنص ظاهر فلا يتطلبان هذا التذكر المسبق.',
      ),
      correctiveTakeaway: localized(
        'Rappelez une idée avant de rouvrir la source, puis vérifiez et corrigez les écarts.',
        'Recall an idea before reopening the source, then check and correct gaps.',
        'تذكر فكرة قبل إعادة فتح المصدر، ثم تحقق وصحح الفجوات.',
      ),
      retryGuidance: localized(
        'Relisez l’explication et l’exemple guidé, puis essayez à nouveau si vous le souhaitez.',
        'Review the explanation and worked example, then try again if you wish.',
        'راجع الشرح والمثال التوضيحي، ثم أعد المحاولة إن رغبت.',
      ),
    },
    options: [
      {
        id: 'retrieval-application-reread',
        text: localized(
          'Relire la ligne plusieurs fois en la gardant visible.',
          'Reread the line several times while keeping it visible.',
          'إعادة قراءة السطر عدة مرات مع إبقائه ظاهراً.',
        ),
      },
      {
        id: 'retrieval-application-recall',
        text: localized(
          'Fermer la page, rappeler les heures, puis rouvrir pour vérifier.',
          'Close the page, recall the times, then reopen it to check.',
          'إغلاق الصفحة وتذكر الوقتين ثم إعادة فتحها للتحقق.',
        ),
      },
      {
        id: 'retrieval-application-copy',
        text: localized(
          'Copier les heures pendant que la ligne reste affichée.',
          'Copy the times while the line remains visible.',
          'نسخ الوقتين بينما يظل السطر ظاهراً.',
        ),
      },
    ],
    correctOptionId: 'retrieval-application-recall',
    optionFeedback: [
      {
        optionId: 'retrieval-application-reread',
        explanation: localized(
          'La source reste visible et aucune tentative de rappel avant vérification n’est décrite.',
          'The source stays visible, and no recall attempt before checking is described.',
          'يبقى المصدر ظاهراً ولا توجد محاولة تذكر قبل التحقق.',
        ),
      },
      {
        optionId: 'retrieval-application-recall',
        explanation: localized(
          'Cette description place l’essai de rappel avant la vérification de la source.',
          'This description places the retrieval attempt before checking the source.',
          'يضع هذا الوصف محاولة الاستدعاء قبل التحقق من المصدر.',
        ),
      },
      {
        optionId: 'retrieval-application-copy',
        explanation: localized(
          'La copie reproduit une information visible sans demander de la retrouver d’abord de mémoire.',
          'Copying reproduces visible information without first requiring recall from memory.',
          'ينقل النسخ معلومات ظاهرة دون أن يتطلب استدعاءها من الذاكرة أولاً.',
        ),
      },
    ],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-active-retrieval-v1-1'],
    status: 'draft',
    contentCategory: 'educational',
    review: {
      version: '1.1.0',
      sourceReferences: ['source-roediger-butler-2011'],
    },
  }, {
    id: 'activity-active-retrieval-final-v1-1',
    type: 'mcq',
    prompt: localized(
      'Pour une autre courte révision, quelle séquence applique cette idée sans promettre un résultat ?',
      'For another short review, which sequence applies the idea without promising an outcome?',
      'في مراجعة قصيرة أخرى، أي تسلسل يطبق الفكرة دون ضمان نتيجة؟',
    ),
    instructions: localized(
      'Choisissez une séquence qui comprend un rappel avant la vérification.',
      'Choose a sequence that includes recall before checking.',
      'اختر تسلسلاً يتضمن التذكر قبل التحقق.',
    ),
    feedback: localized(
      'La pratique illustrée est de tenter le rappel, puis de vérifier la source.',
      'The illustrated practice is to try to recall, then check the source.',
      'الممارسة الموضحة هي محاولة التذكر ثم التحقق من المصدر.',
    ),
    feedbackSpec: {
      rationale: localized(
        'La tentative de rappeler précède la consultation ; la vérification sert à repérer et corriger un écart, pas à déduire une compétence.',
        'The retrieval attempt comes before consulting the source; checking helps identify and correct a gap, not infer competence.',
        'تسبق محاولة التذكر الرجوع إلى المصدر؛ ويساعد التحقق على تحديد فجوة وتصحيحها، لا على استنتاج الكفاءة.',
      ),
      correctiveTakeaway: localized(
        'Essayez de formuler l’idée de mémoire, vérifiez-la dans la ressource et corrigez ce qui manque.',
        'Try to state the idea from memory, check it against the source, and correct what is missing.',
        'حاول صياغة الفكرة من الذاكرة، وتحقق منها في المصدر، وصحح ما ينقص.',
      ),
      retryGuidance: localized(
        'Vous pouvez réexaminer l’explication et l’exemple avant de refaire cette vérification.',
        'You can revisit the explanation and example before trying this check again.',
        'يمكنك مراجعة الشرح والمثال قبل إعادة هذا الاختبار.',
      ),
    },
    options: [
      {
        id: 'retrieval-final-recall',
        text: localized(
          'Fermer la ressource, rappeler l’idée, puis la rouvrir pour vérifier et corriger.',
          'Close the source, recall the idea, then reopen it to check and correct.',
          'إغلاق المصدر وتذكر الفكرة ثم إعادة فتحه للتحقق والتصحيح.',
        ),
      },
      {
        id: 'retrieval-final-reread',
        text: localized(
          'Garder la ressource ouverte et la relire jusqu’à ce que le texte semble familier.',
          'Keep the source open and reread it until the text feels familiar.',
          'إبقاء المصدر مفتوحاً وإعادة قراءته حتى يبدو النص مألوفاً.',
        ),
      },
      {
        id: 'retrieval-final-copy',
        text: localized(
          'Recopier le texte visible sans essayer de rappeler l’idée avant.',
          'Copy the visible text without first trying to recall the idea.',
          'نسخ النص الظاهر دون محاولة تذكر الفكرة أولاً.',
        ),
      },
    ],
    correctOptionId: 'retrieval-final-recall',
    optionFeedback: [
      {
        optionId: 'retrieval-final-recall',
        explanation: localized(
          'Cette séquence inclut le rappel avant la vérification, puis la correction à partir de la ressource.',
          'This sequence includes recall before checking, followed by correction using the source.',
          'يتضمن هذا التسلسل التذكر قبل التحقق، ثم التصحيح بالاستناد إلى المصدر.',
        ),
      },
      {
        optionId: 'retrieval-final-reread',
        explanation: localized(
          'La familiarité pendant la relecture ne décrit pas une tentative préalable de rappel.',
          'Familiarity during rereading does not describe a prior retrieval attempt.',
          'لا تصف الألفة أثناء إعادة القراءة محاولة استدعاء مسبقة.',
        ),
      },
      {
        optionId: 'retrieval-final-copy',
        explanation: localized(
          'La copie du texte visible ne commence pas par un essai de rappel depuis la mémoire.',
          'Copying visible text does not begin with an attempt to recall from memory.',
          'لا يبدأ نسخ النص الظاهر بمحاولة استدعائه من الذاكرة.',
        ),
      },
    ],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-active-retrieval-v1-1'],
    status: 'draft',
    contentCategory: 'educational',
    review: {
      version: '1.1.0',
      sourceReferences: ['source-roediger-butler-2011'],
    },
  }, {
      id: 'activity-active-retrieval-discrimination-v1-2',
      type: 'mcq',
      prompt: localized(
        'Une personne veut pouvoir résumer une courte fiche demain. Quelle option comprend une tentative de récupération suivie d’une vérification utile ?',
        'Someone wants to summarize a short note tomorrow. Which option includes a retrieval attempt followed by a useful check?',
        'يريد شخص تلخيص بطاقة قصيرة غداً. أي خيار يتضمن محاولة استدعاء يتبعها تحقق مفيد؟',
      ),
      instructions: localized(
        'Choisissez la séquence complète, pas seulement une activité qui semble familière.',
        'Choose the complete sequence, not merely an activity that feels familiar.',
        'اختر التسلسل الكامل، وليس مجرد نشاط يبدو مألوفاً.',
      ),
      feedback: localized(
        'Comparez si la source est masquée pendant la tentative et si elle est ensuite utilisée pour vérifier et corriger.',
        'Check whether the source is hidden during the attempt and then used to verify and correct.',
        'تحقق مما إذا كان المصدر مخفياً أثناء المحاولة ثم يُستخدم للتحقق والتصحيح.',
      ),
      feedbackSpec: {
        rationale: localized(
          'La distinction ne dépend pas du nombre de relectures ni du sentiment de familiarité. La séquence complète demande un rappel avant la consultation, puis une comparaison avec la source.',
          'The distinction is not the number of rereads or a feeling of familiarity. The complete sequence attempts recall before consulting, then compares with the source.',
          'لا يعتمد الفرق على عدد مرات إعادة القراءة أو الشعور بالألفة. يتطلب التسلسل الكامل محاولة التذكر قبل الرجوع إلى المصدر، ثم المقارنة به.',
        ),
        correctiveTakeaway: localized(
          'Masquer la source, rappeler, puis vérifier et corriger.',
          'Hide the source, retrieve, then check and correct.',
          'أخفِ المصدر، وتذكّر، ثم تحقّق وصحّح.',
        ),
        retryGuidance: localized(
          'Réexaminez la différence entre consulter un texte visible et tenter un rappel avant de le consulter.',
          'Review the difference between consulting visible text and attempting recall before consulting it.',
          'راجع الفرق بين مطالعة نص ظاهر ومحاولة تذكره قبل الرجوع إليه.',
        ),
      },
      options: [{
        id: 'retrieval-discrimination-visible',
        text: localized(
          'Garder la fiche ouverte, la relire jusqu’à ce qu’elle semble familière, puis la recopier.',
          'Keep the note open, reread until it feels familiar, then copy it.',
          'أبقِ البطاقة مفتوحة، وأعد قراءتها حتى تبدو مألوفة، ثم انسخها.',
        ),
      }, {
        id: 'retrieval-discrimination-complete',
        text: localized(
          'Fermer la fiche, essayer de résumer de mémoire, puis la rouvrir pour comparer et corriger.',
          'Close the note, try to summarize from memory, then reopen it to compare and correct.',
          'أغلق البطاقة، وحاول تلخيصها من الذاكرة، ثم أعد فتحها للمقارنة والتصحيح.',
        ),
      }, {
        id: 'retrieval-discrimination-recall-only',
        text: localized(
          'Fermer la fiche, donner une réponse de mémoire, puis s’arrêter sans vérifier.',
          'Close the note, give a response from memory, then stop without checking.',
          'أغلق البطاقة، وقدّم إجابة من الذاكرة، ثم توقف دون التحقق.',
        ),
      }, {
        id: 'retrieval-discrimination-copy-first',
        text: localized(
          'Copier la fiche pendant qu’elle est visible, puis la relire une fois.',
          'Copy the note while it is visible, then reread it once.',
          'انسخ البطاقة وهي ظاهرة، ثم أعد قراءتها مرة واحدة.',
        ),
      }],
      correctOptionId: 'retrieval-discrimination-complete',
      optionFeedback: [{
        optionId: 'retrieval-discrimination-visible',
        explanation: localized(
          'La source reste visible pendant la relecture et la copie ; la familiarité ne décrit pas une tentative préalable de rappel.',
          'The source stays visible during rereading and copying; familiarity does not describe a prior retrieval attempt.',
          'يبقى المصدر ظاهراً أثناء القراءة والنسخ؛ ولا تصف الألفة محاولة استدعاء مسبقة.',
        ),
      }, {
        optionId: 'retrieval-discrimination-complete',
        explanation: localized(
          'La fiche est fermée pendant l’essai de rappel, puis rouverte pour comparer la réponse et corriger les écarts.',
          'The note is closed during the retrieval attempt, then reopened to compare the response and correct gaps.',
          'تُغلق البطاقة أثناء محاولة التذكر، ثم تُفتح للمقارنة وتصحيح الفجوات.',
        ),
      }, {
        optionId: 'retrieval-discrimination-recall-only',
        explanation: localized(
          'Cette option contient un essai de rappel, mais sans vérification il n’y a pas d’étape pour comparer et corriger la réponse.',
          'This option includes a retrieval attempt, but without checking there is no step to compare and correct the response.',
          'يتضمن هذا الخيار محاولة تذكر، لكن دون تحقق لا توجد خطوة لمقارنة الإجابة وتصحيحها.',
        ),
      }, {
        optionId: 'retrieval-discrimination-copy-first',
        explanation: localized(
          'La copie et la relecture ont lieu avec la source accessible ; elles ne commencent pas par un essai de rappel sans la consulter.',
          'Copying and rereading happen with the source available; they do not begin with an attempt to recall without consulting it.',
          'يحدث النسخ وإعادة القراءة مع إتاحة المصدر؛ ولا تبدآن بمحاولة التذكر دون الرجوع إليه.',
        ),
      }],
      retryPolicy: { allowRetry: true },
      objectiveIds: ['objective-active-retrieval-v1-2'],
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
  }, {
      id: 'activity-active-retrieval-application-v1-2',
      type: 'scenario_branch',
      prompt: localized(
        'Noor doit raconter à une amie deux détails d’un programme fictif de foire de quartier le lendemain. Quel choix d’étude pourrait-elle essayer ?',
        'Noor wants to tell a friend two details from a fictional neighborhood fair program tomorrow. Which study choice could she try?',
        'تريد نور إخبار صديقة بتفصيلين من برنامج افتراضي لمعرض الحي غداً. أي طريقة دراسة يمكنها تجربتها؟',
      ),
      instructions: localized(
        'Choisissez une option, puis lisez son retour avant de poursuivre.',
        'Choose an option, then read its feedback before continuing.',
        'اختر خياراً ثم اقرأ ملاحظاته قبل المتابعة.',
      ),
      feedback: localized(
        'Le scénario illustre une stratégie d’étude possible ; il ne mesure ni mémoire durable ni compétence.',
        'The scenario illustrates one possible study strategy; it measures neither lasting memory nor competence.',
        'يوضح السيناريو استراتيجية دراسة ممكنة؛ ولا يقيس ذاكرة دائمة ولا كفاءة.',
      ),
      feedbackSpec: {
        rationale: localized(
          'Dans ce nouvel exemple, l’application consiste à tenter de rappeler les détails sans regarder le programme, puis à le consulter pour vérifier et corriger.',
          'In this new example, application means trying to recall the details without looking at the program, then consulting it to verify and correct.',
          'في هذا المثال الجديد، يعني التطبيق محاولة تذكر التفاصيل دون النظر إلى البرنامج، ثم الرجوع إليه للتحقق والتصحيح.',
        ),
        correctiveTakeaway: localized(
          'Le contexte change, mais l’ordre reste : masquer la source, rappeler, vérifier et corriger.',
          'The context changes, but the order remains: hide the source, retrieve, check and correct.',
          'يتغير السياق لكن الترتيب يبقى: أخفِ المصدر، وتذكّر، وتحقق، وصحح.',
        ),
        retryGuidance: localized(
          'Vous pouvez recommencer le scénario pour examiner un autre choix.',
          'You can restart the scenario to consider another choice.',
          'يمكنك إعادة السيناريو للنظر في خيار آخر.',
        ),
      },
      scenarioLabel: localized('Mise en pratique fictive et non clinique', 'Fictional, non-clinical application', 'تطبيق افتراضي وغير سريري'),
      branches: [{
        id: 'retrieval-application-path',
        label: localized('Réponse', 'Response', 'استجابة'),
        outcomeText: localized('Lire le retour correspondant au choix.', 'Read feedback for the selected choice.', 'اقرأ الملاحظات الخاصة بالخيار المحدد.'),
      }],
      initialBranchId: 'retrieval-application-path',
      terminalBranchIds: ['retrieval-application-path'],
      fictionalCase: true,
      initialNodeId: 'retrieval-application-start',
      nodes: [{
        id: 'retrieval-application-start',
        text: localized(
          'Le programme fictif indique que l’atelier de dessin commence à 10 h et que le point de rencontre est près de la fontaine. Noor veut pouvoir rappeler ces deux détails demain.',
          'The fictional program says the drawing workshop starts at 10 and the meeting point is by the fountain. Noor wants to recall these two details tomorrow.',
          'يذكر البرنامج الافتراضي أن ورشة الرسم تبدأ الساعة 10 وأن مكان اللقاء قرب النافورة. تريد نور تذكر هاتين المعلومتين غداً.',
        ),
        choices: [{
          id: 'retrieval-application-source-visible',
          text: localized(
            'Elle garde le programme ouvert, relit les détails et les copie.',
            'She keeps the program open, rereads the details, and copies them.',
            'تبقي البرنامج مفتوحاً، وتعيد قراءة التفاصيل ونسخها.',
          ),
          feedback: {
            rationale: localized(
              'Le contenu reste consultable pendant la lecture et la copie ; cette option ne demande pas de retrouver les détails avant de les revoir.',
              'The content remains available during reading and copying; this choice does not require recalling the details before seeing them again.',
              'يبقى المحتوى متاحاً أثناء القراءة والنسخ؛ ولا يتطلب هذا الخيار تذكر التفاصيل قبل رؤيتها مجدداً.',
            ),
            correctiveTakeaway: localized(
              'Pour essayer le rappel, masquer d’abord le programme, puis vérifier après la tentative.',
              'To try retrieval, hide the program first, then check after the attempt.',
              'لتجربة التذكر، أخفِ البرنامج أولاً ثم تحقق بعد المحاولة.',
            ),
          },
          nextNodeId: 'retrieval-application-visible-end',
        }, {
          id: 'retrieval-application-recall-check',
          text: localized(
            'Elle ferme le programme, essaie de rappeler l’heure et le lieu, puis le rouvre pour comparer et corriger.',
            'She closes the program, tries to recall the time and place, then reopens it to compare and correct.',
            'تغلق البرنامج وتحاول تذكر الوقت والمكان، ثم تعيد فتحه للمقارنة والتصحيح.',
          ),
          feedback: {
            rationale: localized(
              'Le programme est masqué pendant le rappel, puis consulté pour vérifier les deux détails et corriger tout écart.',
              'The program is hidden during retrieval, then consulted to check both details and correct any gap.',
              'يكون البرنامج مخفياً أثناء التذكر، ثم يُراجع للتحقق من التفصيلين وتصحيح أي فجوة.',
            ),
            correctiveTakeaway: localized(
              'C’est la séquence rappel puis vérification, appliquée à un nouveau contexte fictif.',
              'This is the recall-then-check sequence applied to a new fictional context.',
              'هذا تسلسل التذكر ثم التحقق مطبق على سياق افتراضي جديد.',
            ),
          },
          nextNodeId: 'retrieval-application-recall-end',
        }, {
          id: 'retrieval-application-no-check',
          text: localized(
            'Elle ferme le programme, devine les détails, puis s’arrête sans rouvrir la source.',
            'She closes the program, guesses the details, then stops without reopening the source.',
            'تغلق البرنامج وتخمن التفاصيل ثم تتوقف دون إعادة فتح المصدر.',
          ),
          feedback: {
            rationale: localized(
              'Masquer la source permet un essai de rappel, mais sans la rouvrir Noor ne peut pas comparer sa réponse aux détails du programme dans cette séquence.',
              'Hiding the source allows a retrieval attempt, but without reopening it Noor cannot compare her response with the program details in this sequence.',
              'يتيح إخفاء المصدر محاولة تذكر، لكن دون إعادة فتحه لا تستطيع نور مقارنة إجابتها بتفاصيل البرنامج في هذا التسلسل.',
            ),
            correctiveTakeaway: localized(
              'Ajoutez une vérification après l’essai pour repérer et corriger les écarts.',
              'Add a check after the attempt to identify and correct gaps.',
              'أضف تحققاً بعد المحاولة لتحديد الفجوات وتصحيحها.',
            ),
          },
          nextNodeId: 'retrieval-application-no-check-end',
        }],
      }, {
        id: 'retrieval-application-visible-end',
        text: localized('Le programme a été consulté tout au long de la révision.', 'The program remained available throughout the review.', 'ظل البرنامج متاحاً طوال المراجعة.'),
        choices: [],
        terminal: {
          state: 'completed',
          debrief: localized(
            'Cette option repose sur une source visible. Comparez-la à l’essai de rappel sans source suivi d’une vérification.',
            'This choice relies on a visible source. Compare it with an attempt to recall without the source followed by a check.',
            'يعتمد هذا الخيار على مصدر ظاهر. قارنه بمحاولة التذكر دون المصدر ثم التحقق.',
          ),
        },
      }, {
        id: 'retrieval-application-recall-end',
        text: localized('Les deux détails ont été rappelés avant la vérification.', 'Both details were recalled before checking.', 'تم تذكر التفصيلين قبل التحقق.'),
        choices: [],
        terminal: {
          state: 'completed',
          debrief: localized(
            'Le contexte est nouveau, mais l’ordre demeure : masquer la source, rappeler, puis comparer et corriger.',
            'The context is new, but the order remains: hide the source, retrieve, then compare and correct.',
            'السياق جديد لكن الترتيب يبقى: أخفِ المصدر، وتذكّر، ثم قارن وصحح.',
          ),
        },
      }, {
        id: 'retrieval-application-no-check-end',
        text: localized('La réponse n’a pas été comparée au programme.', 'The response was not compared with the program.', 'لم تُقارن الإجابة بالبرنامج.'),
        choices: [],
        terminal: {
          state: 'completed',
          debrief: localized(
            'L’essai de rappel est présent ; la consultation finale de la source permettrait de comparer et corriger.',
            'A retrieval attempt is present; a final source check would allow comparison and correction.',
            'توجد محاولة تذكر؛ ويمكن للتحقق النهائي من المصدر إتاحة المقارنة والتصحيح.',
          ),
        },
      }],
      retryPolicy: { allowRetry: true },
      objectiveIds: ['objective-active-retrieval-v1-2'],
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
  }, {
      id: 'activity-active-retrieval-final-order-v1-2',
      type: 'ordering',
      prompt: localized(
        'Sans revenir à l’explication, remettez les trois étapes de la séquence dans l’ordre.',
        'Without returning to the explanation, put the three steps of the sequence in order.',
        'دون الرجوع إلى الشرح، رتّب خطوات التسلسل الثلاث بالترتيب.',
      ),
      instructions: localized(
        'Déplacez les étapes pour montrer ce qui se passe avant et après l’essai de rappel.',
        'Move the steps to show what happens before and after the retrieval attempt.',
        'حرّك الخطوات لتوضيح ما يحدث قبل محاولة التذكر وبعدها.',
      ),
      feedback: localized(
        'L’essai de rappel se fait avant de rouvrir la ressource pour comparer et corriger.',
        'The retrieval attempt comes before reopening the source to compare and correct.',
        'تأتي محاولة التذكر قبل إعادة فتح المصدر للمقارنة والتصحيح.',
      ),
      feedbackSpec: {
        rationale: localized(
          'Masquer la ressource évite de consulter directement le texte pendant l’essai ; la vérification ultérieure sert à confronter et corriger la formulation.',
          'Hiding the source avoids consulting the text directly during the attempt; the later check compares and corrects the explanation.',
          'يمنع إخفاء المصدر مطالعة النص مباشرة أثناء المحاولة؛ ويتيح التحقق اللاحق مقارنة الصياغة وتصحيحها.',
        ),
        correctiveTakeaway: localized(
          'Masquer → rappeler → vérifier et corriger.',
          'Hide → retrieve → check and correct.',
          'أخفِ ← تذكّر ← تحقّق وصحّح.',
        ),
        retryGuidance: localized(
          'Réessayez après avoir rappelé la différence entre l’essai sans source et la vérification avec la source.',
          'Try again after recalling the difference between attempting without the source and checking with it.',
          'أعد المحاولة بعد تذكر الفرق بين المحاولة دون المصدر والتحقق باستخدامه.',
        ),
      },
      retryPolicy: { allowRetry: true },
      items: [{
        id: 'retrieval-order-check',
        text: localized('Rouvrir la ressource, comparer et corriger.', 'Reopen the source, compare and correct.', 'أعد فتح المصدر وقارن وصحح.'),
      }, {
        id: 'retrieval-order-recall',
        text: localized('Essayer de rappeler ou d’expliquer sans regarder.', 'Try to recall or explain without looking.', 'حاول التذكر أو الشرح دون النظر.'),
      }, {
        id: 'retrieval-order-hide',
        text: localized('Fermer ou masquer la ressource.', 'Close or cover the source.', 'أغلق المصدر أو غطّه.'),
      }],
      correctOrder: [
        'retrieval-order-hide',
        'retrieval-order-recall',
        'retrieval-order-check',
      ],
      objectiveIds: ['objective-active-retrieval-v1-2'],
      status: 'draft',
      contentCategory: 'educational',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
  }, {
    id: 'activity-active-retrieval-discrimination-v1-3',
    type: 'mcq',
    prompt: localized(
      'Entre deux gardes, quelle séquence distingue véritablement une récupération active d’une simple relecture ?',
      'Between shifts, which sequence genuinely distinguishes active retrieval from simple rereading?',
      'بين نوبتين، أي تسلسل يميّز حقاً الاستدعاء النشط عن مجرد إعادة القراءة؟',
    ),
    instructions: localized('Choisissez une réponse.', 'Choose one answer.', 'اختر إجابة واحدة.'),
    hint: localized(
      'Cherchez la séquence où l’effort de mémoire se fait d’abord support caché, suivi d’une vérification immédiate.',
      'Look for the sequence where recall comes first with the sheet hidden, followed immediately by checking.',
      'ابحث عن التسلسل الذي يبدأ بالاستدعاء دون رؤية الورقة، يليه التحقق مباشرة.',
    ),
    feedback: localized(
      'Le rappel actif comporte deux temps indissociables : essayer sans support, puis vérifier pour corriger.',
      'Active retrieval pairs two steps: trying without the source, then checking to correct gaps.',
      'يجمع الاستدعاء النشط خطوتين متكاملتين: المحاولة دون مرجع، ثم التحقق لتصحيح الفجوات.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Identification de la boucle complète : masquer, rappeler, puis vérifier.',
        'Identifies the complete loop: hide, recall, then check.',
        'تحديد الحلقة الكاملة: إخفاء، استدعاء، ثم تحقق.',
      ),
      rationale: localized(
        'Tester sa mémoire avant de rouvrir la note révèle ce qui manque ; relire support ouvert entretient seulement la familiarité.',
        'Testing memory before reopening the note reveals gaps; reading with it open only reinforces familiarity.',
        'يكشف اختبار الذاكرة قبل إعادة فتح الورقة ما ينقص، بينما تزيد القراءة المفتوحة من الإلمام الظاهري فقط.',
      ),
      distractorExplanation: localized(
        'Sans masquage initial ou sans vérification finale, la boucle reste soit passive soit aveugle aux erreurs.',
        'Without hiding the note first or checking afterward, the loop remains either passive or unchecked.',
        'من دون إخفاء الورقة أولاً أو التحقق أخيراً، تبقى المحاولة سلبية أو بلا تصحيح.',
      ),
      correctiveTakeaway: localized(
        'À retenir : cacher -> formuler -> vérifier -> ajuster.',
        'Takeaway: hide -> state -> verify -> refine.',
        'الخلاصة: أخفِ ← استدعِ ← تحقّق ← صحّح.',
      ),
      retryGuidance: localized(
        'Relisez chaque option en vérifiant si l’essai de rappel précède l’ouverture de la fiche.',
        'Check each choice to see whether the unaided recall attempt comes before opening the sheet.',
        'راجع كل خيار وتحقق مما إذا كانت محاولة التذكر تسبق فتح الورقة.',
      ),
    },
    options: [{
      id: 'retrieval-v1-3-reread-copy',
      text: localized(
        'Laisser la fiche visible, surligner et recopier les repères.',
        'Keep the note visible, highlight, and copy key points.',
        'أبقِ الورقة ظاهرة، وظلل النقاط ثم انسخها.',
      ),
    }, {
      id: 'retrieval-v1-3-recall-check',
      text: localized(
        'Masquer la fiche, formuler l’idée de mémoire, puis la rouvrir pour comparer et corriger.',
        'Hide the note, state the idea from memory, then reopen it to compare and correct.',
        'أخفِ الورقة، وصغ الفكرة من الذاكرة، ثم أعد فتحها للمقارنة والتصحيح.',
      ),
    }, {
      id: 'retrieval-v1-3-recall-stop',
      text: localized(
        'Masquer la fiche, tenter un rappel, puis s’arrêter sans vérifier la source.',
        'Hide the note, attempt recall, then stop without checking the source.',
        'أخفِ الورقة، وحاول التذكر، ثم توقف دون التحقق من المصدر.',
      ),
    }, {
      id: 'retrieval-v1-3-peek-midway',
      text: localized(
        'Garder un œil sur la fiche dès le premier doute avant d’avoir essayé de formuler.',
        'Glance at the note at the first hesitation before trying to state what you know.',
        'الاختلاس بالنظر إلى الورقة عند أول تردد قبل إتمام محاولة الصياغة.',
      ),
    }],
    correctOptionId: 'retrieval-v1-3-recall-check',
    optionFeedback: [{
      optionId: 'retrieval-v1-3-reread-copy',
      explanation: localized(
        'La ressource reste visible : le surlignage et la copie produisent surtout une illusion de maîtrise.',
        'The source stays open: highlighting and copying mostly create an illusion of fluency.',
        'يبقى المصدر مفتوحاً: التظليل والنسخ يعطيان غالباً انطباعاً مضللاً بالإتقان.',
      ),
    }, {
      optionId: 'retrieval-v1-3-recall-check',
      explanation: localized(
        'Exact. La tentative de mémoire se fait sans aide, puis la source confirme ou corrige l’écart.',
        'Correct. The memory attempt occurs unaided, then the source confirms or corrects gaps.',
        'صحيح. تجري محاولة التذكر دون مساعدة، ثم يؤكد المصدر الصواب أو يصحح الفجوة.',
      ),
    }, {
      optionId: 'retrieval-v1-3-recall-stop',
      explanation: localized(
        'L’effort initial est présent, mais sans vérification vous pouvez retenir une erreur.',
        'The initial attempt is there, yet without checking you risk keeping an inaccuracy.',
        'المحاولة الأولى موجودة، لكن دون التحقق قد يترسخ خطأ غير مصحح.',
      ),
    }, {
      optionId: 'retrieval-v1-3-peek-midway',
      explanation: localized(
        'Regarder trop tôt coupe l’effort de récupération et empêche de repérer ce qui manquait.',
        'Checking too early cuts off retrieval effort before you see what was missing.',
        'النظر المبكر يقطع جهد الاستدعاء قبل أن تكتشف ما كان غائباً.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-active-retrieval-v1-3'],
    status: 'draft',
    contentCategory: 'educational',
    review: {
      version: '1.3.3',
      sourceReferences: ['source-roediger-butler-2011'],
    },
  }, {
    id: 'activity-active-retrieval-application-v1-3',
    type: 'scenario_branch',
    prompt: localized(
      'Transfert en situation nouvelle : Amine découvre une nouvelle note logistique sur l’inventaire des dotations. Comment applique-t-il le cycle complet jusqu’au lendemain ?',
      'New-context transfer: Amine receives an unfamiliar logistics note on ward supply scheduling. How does he apply the full study loop into the next shift?',
      'تطبيق في سياق جديد: يطّلع أمين على مذكرة لوجستية جديدة حول جرد التجهيزات. كيف يطبق الحلقة الكاملة حتى النوبة التالية؟',
    ),
    instructions: localized(
      'Avancez étape par étape et comparez l’effet sur la rétention réelle.',
      'Step through each choice and inspect its effect on genuine recall.',
      'تقدّم خطوة بخطوة وقارن الأثر على الاستدعاء الفعلي.',
    ),
    hint: localized(
      'Cherchez la routine qui combine masquage, vérification immédiate, puis reprise différée plus tard.',
      'Look for the routine combining hidden recall, immediate verification, and a later spaced revisit.',
      'ابحث عن الأسلوب الذي يجمع الإخفاء ثم التحقق الفوري ثم المراجعة بعد فاصل زمني.',
    ),
    feedback: localized(
      'Cette exploration non notée vérifie le transfert de la méthode hors de l’exemple de relève, sans mesurer de compétence.',
      'This ungraded scenario checks transfer beyond the earlier handover example without measuring competence.',
      'يختبر هذا السيناريو غير المقيّم نقل الطريقة إلى موقف جديد دون قياس الكفاءة.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Application en deux temps : boucle rappel-vérification puis reprise différée.',
        'Two-step application: recall-then-check loop followed by spaced revisit.',
        'تطبيق من مرحلتين: دورة التذكر والتحقق ثم المراجعة المتباعدة.',
      ),
      rationale: localized(
        'Changer de contexte (inventaire du mardi à 14 h 30, réserve C) vérifie que l’apprenant applique la méthode sans copier l’exemple précédent.',
        'Shifting context (Tuesday 14:30 inventory, Supply Room C) ensures transfer beyond repeating the worked example.',
        'نقل السياق إلى جرد الثلاثاء الساعة 14:30 في المخزن ج يتحقق من تطبيق المنهجية لا مجرد حفظ المثال السابق.',
      ),
      correctiveTakeaway: localized(
        'Masquer -> rappeler -> vérifier -> reprendre à distance ancre le rappel mieux que des relectures groupées.',
        'Hide -> recall -> verify -> revisit later builds steadier recall than crammed rereading.',
        'أخفِ ← استدعِ ← تحقّق ← أعد الاختبار لاحقاً أفضل من القراءة المتكررة دفعة واحدة.',
      ),
      retryGuidance: localized(
        'Explorez chaque option pour voir ce qui manque entre l’essai initial et la reprise après intervalle.',
        'Explore each choice to inspect what is missing between initial try and delayed follow-up.',
        'جرّب كل مسار لترى ما ينقص بين المحاولة الأولى والمراجعة المتباعدة.',
      ),
    },
    scenarioLabel: localized('Transfert logistique fictif (non clinique)', 'Fictional logistics transfer (non-clinical)', 'تطبيق لوجستي افتراضي (غير سريري)'),
    branches: [{
      id: 'retrieval-v1-3-application',
      label: localized('Transfert d’étude', 'Study transfer', 'نقل المنهجية'),
      outcomeText: localized('Comparer la stratégie choisie au cycle complet.', 'Compare the chosen strategy with the full cycle.', 'قارن الاستراتيجية المختارة بالدورة الكاملة.'),
    }],
    initialBranchId: 'retrieval-v1-3-application',
    terminalBranchIds: ['retrieval-v1-3-application'],
    fictionalCase: true,
    initialNodeId: 'retrieval-v1-3-application-start',
    nodes: [{
      id: 'retrieval-v1-3-application-start',
      text: localized(
        'Étape 1 — Nouvelle note logistique : l’inventaire hebdomadaire a lieu le mardi à 14 h 30 dans la réserve C. Que fait Amine juste après une première lecture ?',
        'Step 1 — Fresh logistics note: weekly stock review meets Tuesday at 14:30 in Supply Room C. What does Amine do right after reading once?',
        'المرحلة 1 — مذكرة لوجستية جديدة: يُعقد الجرد الأسبوعي يوم الثلاثاء الساعة 14:30 في المخزن ج. ماذا يفعل أمين بعد القراءة الأولى؟',
      ),
      choices: [{
        id: 'retrieval-v1-3-visible',
        text: localized(
          'Garder la note affichée sous les yeux et la relire trois fois d’affilée.',
          'Keep the note in sight and reread it three times in a row.',
          'ترك المذكرة ظاهرة وإعادة قراءتها ثلاث مرات متتالية.',
        ),
        feedback: {
          rationale: localized(
            'La fiche reste sous les yeux d’Amine : il reconnaît les mots sans tester sa mémoire.',
            'With the note in front of him, Amine recognizes words without testing memory.',
            'تبقى المذكرة أمام عيني أمين فيتعرف الكلمات دون اختبار الذاكرة.',
          ),
          correctiveTakeaway: localized(
            'La reconnaissance visuelle lors d’une relecture ne garantit pas le rappel le mardi suivant.',
            'Visual recognition while reading does not prove next-Tuesday recall.',
            'التعرف البصري أثناء القراءة لا يضمن التذكر يوم الثلاثاء.',
          ),
        },
        nextNodeId: 'retrieval-v1-3-visible-end',
      }, {
        id: 'retrieval-v1-3-recall-check',
        text: localized(
          'Retourner la note, restituer le jour, l’heure et le local de mémoire, puis vérifier immédiatement.',
          'Turn the note face down, state the day, time, and room from memory, then check immediately.',
          'قلب المذكرة واسترجاع اليوم والوقت والمكان من الذاكرة ثم المقارنة فوراً.',
        ),
        feedback: {
          rationale: localized(
            'Amine teste d’abord sa mémoire sans aide, puis compare à la note pour repérer un oubli éventuel.',
            'Amine tests memory unaided first, then checks the note to spot any slip.',
            'يختبر أمين ذاكرته دون مساعدة ثم يراجع المذكرة لاكتشاف أي سهو.',
          ),
          correctiveTakeaway: localized(
            'Excellente étape 1 : il reste maintenant à décider comment consolider avant mardi.',
            'Strong Step 1 — now choose how to consolidate before Tuesday.',
            'خطوة أولى سليمة — بقي الآن اختيار توقيت المراجعة الثانية قبل الثلاثاء.',
          ),
        },
        nextNodeId: 'retrieval-v1-3-step2-spacing',
      }, {
        id: 'retrieval-v1-3-no-check',
        text: localized(
          'Fermer la note, deviner de mémoire, puis la ranger sans vérifier la réponse.',
          'Close the note, guess from memory, then file it away without checking the answer.',
          'إغلاق المذكرة والتخمين من الذاكرة ثم حفظها دون التحقق من الصواب.',
        ),
        feedback: {
          rationale: localized(
            'Fermer la note lance un essai, mais sans vérification Amine risque de retenir « 15 h 30 » au lieu de « 14 h 30 ».',
            'Closing the note creates recall effort, yet without checking Amine risks locking in the wrong hour.',
            'يتيح إغلاق المذكرة محاولة التذكر، لكن دون تحقق قد يرسخ أمين توقيتاً خاطئاً.',
          ),
          correctiveTakeaway: localized(
            'Ajoutez toujours une brève vérification sur la source avant de conclure.',
            'Always add a brief source comparison before wrapping up.',
            'أضف دائماً مقارنة موجزة بالمصدر قبل الانتهاء.',
          ),
        },
        nextNodeId: 'retrieval-v1-3-no-check-end',
      }],
    }, {
      id: 'retrieval-v1-3-step2-spacing',
      text: localized(
        'Étape 2 — Amine vient de corriger un détail oublié (« réserve C »). Quand a-t-il le plus intérêt à refaire un essai rapide ?',
        'Step 2 — Amine just caught one missed detail (“Supply Room C”). When is a quick follow-up check most helpful?',
        'المرحلة 2 — صحّح أمين لتوه تفصيلاً منسياً («المخزن ج»). متى يكون اختبار التذكر التالي أكثر فائدة؟',
      ),
      choices: [{
        id: 'retrieval-v1-3-cram-now',
        text: localized(
          'Répéter la phrase cinq fois immédiatement dans la même minute.',
          'Repeat the sentence five times immediately within the same minute.',
          'تكرار الجملة خمس مرات متتالية في الدقيقة نفسها.',
        ),
        feedback: {
          rationale: localized(
            'La répétition immédiate reste dans la mémoire de travail et simule une facilité trompeuse.',
            'Immediate repetition rides short-term working memory and mimics fluency.',
            'يعتمد التكرار الفوري على الذاكرة قصيرة الأمد ويعطي سهولة مخادعة.',
          ),
          correctiveTakeaway: localized(
            'Laisser passer un intervalle avant de re-tester rend l’effort de rappel utile.',
            'Allowing a time gap before re-testing keeps retrieval genuinely active.',
            'ترك فاصل زمني قبل إعادة الاختبار يجعل الاستدعاء نشطاً وفاعلاً.',
          ),
        },
        nextNodeId: 'retrieval-v1-3-no-check-end',
      }, {
        id: 'retrieval-v1-3-spaced-retry',
        text: localized(
          'Faire un court rappel sans fiche le lendemain après un vrai intervalle de temps.',
          'Do one brief unaided check the next day after a real time gap.',
          'إجراء اختبار استدعاء سريع دون الورقة في اليوم التالي بعد فاصل زمني حقيقي.',
        ),
        feedback: {
          rationale: localized(
            'Espacer deux tentatives de rappel oblige la mémoire à reconstruire l’information après oubli partiel.',
            'Spacing two recall checks forces genuine memory reconstruction after natural decay.',
            'يُجبر التباعد بين محاولتي التذكر الذاكرة على إعادة بناء المعلومة فعلياً.',
          ),
          correctiveTakeaway: localized(
            'C’est le cycle complet : masquer -> rappeler -> vérifier -> reprendre à distance.',
            'Full loop achieved: hide -> recall -> verify -> revisit after a gap.',
            'تمت الحلقة الكاملة: أخفِ ← استدعِ ← تحقّق ← أعد الاختبار بعد فاصل.',
          ),
        },
        nextNodeId: 'retrieval-v1-3-check-end',
      }],
    }, {
      id: 'retrieval-v1-3-visible-end',
      text: localized('La note est restée visible sans effort de rappel.', 'The note stayed visible without recall effort.', 'بقيت المذكرة ظاهرة دون جهد استدعاء.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Comparez cette impression de facilité avec un essai bref réalisé avant d’ouvrir le document.',
          'Compare this smooth reading feeling with a brief recall try performed before opening the document.',
          'قارن هذا الشعور السهل بمحاولة تذكر موجزة تسبق فتح الوثيقة.',
        ),
      },
    }, {
      id: 'retrieval-v1-3-check-end',
      text: localized('Boucle complète appliquée avec transfert et reprise différée.', 'Full loop applied with transfer and delayed revisit.', 'تطبيق الحلقة الكاملة مع النقل والمراجعة المتباعدة.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Cette boucle (masquer -> rappeler -> vérifier -> reprendre à distance) fonctionne aussi pour réviser tout concept théorique avant une garde.',
          'This loop (hide -> recall -> check -> revisit later) transfers across non-clinical orientation sheets and theoretical review alike.',
          'تصلح هذه الحلقة (أخفِ ← استدعِ ← تحقّق ← راجع بعد فترة) لنقل المنهجية إلى أي مذكرة مراجعة.',
        ),
      },
    }, {
      id: 'retrieval-v1-3-no-check-end',
      text: localized('Boucle incomplète : vérification finale ou espacement manquant.', 'Incomplete loop: final check or spacing missing.', 'حلقة غير مكتملة: ينقصها التحقق أو التباعد الزمني.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Associez toujours essai sans support, comparaison avec la source et courte reprise après intervalle.',
          'Always pair unaided attempt, source comparison, and one spaced follow-up check.',
          'اجمع دائماً بين المحاولة دون مساعدة، ومقابلة المصدر، والمراجعة المتباعدة.',
        ),
      },
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-active-retrieval-v1-3'],
    status: 'draft',
    contentCategory: 'educational',
    review: {
      version: '1.3.3',
      sourceReferences: ['source-roediger-butler-2011'],
    },
  }, {
    id: 'activity-active-retrieval-constructed-recall-v1-3',
    type: 'constructed_recall',
    prompt: localized(
      'Sans rouvrir l’explication ci-dessus, formulez avec vos mots les trois temps pour mémoriser durablement une consigne d’organisation.',
      'Without looking back at the explanation above, put the three steps for studying a workplace note into your own words.',
      'دون الرجوع إلى الشرح أعلاه، صُغ بكلماتك الخطوات الثلاث لاستذكار ورقة تنظيم عمل بصورة أرسخ.',
    ),
    instructions: localized(
      'Rédigez librement en quelques mots (rien n’est enregistré), puis affichez la réponse modèle pour comparer.',
      'Write briefly in your own words (nothing is stored), then reveal the model answer to compare.',
      'اكتب بإيجاز بكلماتك (لا يتم حفظ شيء)، ثم اعرض الإجابة النموذجية للمقارنة.',
    ),
    hint: localized(
      'Appuyez-vous sur les trois actions clés : 1. avant de regarder, 2. pendant l’essai, 3. une fois la note rouverte.',
      'Use three key actions: 1. before looking, 2. during your recall try, 3. once the sheet is reopened.',
      'اعتمد على ثلاثة أفعال أساسية: 1. قبل النظر، 2. أثناء الاستدعاء، 3. بعد إعادة فتح الورقة.',
    ),
    feedback: localized(
      'Comparez votre formulation libre aux repères ci-dessous ; aucune note ni interprétation automatique n’est appliquée.',
      'Compare your wording with the points below; no grading or automated interpretation is performed.',
      'قارن صياغتك بالعناصر أدناه؛ لا يوجد تقييم بالدرجات ولا تفسير آلي.',
    ),
    feedbackSpec: {
      rationale: localized(
        'Produire une formulation même imparfaite avant de lire le corrigé prépare l’attention à repérer les détails manquants.',
        'Producing your own wording—even imperfectly—before reading the model focuses attention on missing details.',
        'صياغة الفكرة بنفسك قبل رؤية النموذج يهيئ انتباهك لاكتشاف التفاصيل الناقصة.',
      ),
      correctiveTakeaway: localized(
        'Vérifiez si votre texte mentionne : (1) support caché, (2) tentative de formulation, (3) contrôle et correction.',
        'Check whether your draft includes: (1) hidden source, (2) recall attempt, (3) check and correction.',
        'تحقق مما إذا كانت صياغتك تتضمن: (1) إخفاء المرجع، (2) محاولة التذكر، (3) المراجعة والتصحيح.',
      ),
      retryGuidance: localized(
        'Si un élément manquait, reformulez mentalement la séquence complète en une phrase.',
        'If an element was missing, silently restate the full sequence in one sentence.',
        'إذا نقص عنصر، أعد صياغة التسلسل كاملاً ذهنياً في جملة واحدة.',
      ),
    },
    modelAnswer: localized(
      '1) Fermer ou masquer la fiche ; 2) tenter de rappeler ou reformuler l’essentiel sans aide ; 3) rouvrir la source pour comparer et corriger les écarts utiles.',
      '1) Close or hide the sheet; 2) try to recall or restate key points unaided; 3) reopen the source to compare and fix target gaps.',
      '1) إغلاق الورقة أو إخفاؤها؛ 2) محاولة استدعاء النقاط أو صياغتها دون مساعدة؛ 3) إعادة فتح المصدر للمقارنة وتصحيح الفجوات المهمة.',
    ),
    comparisonGuidance: localized(
      'Vos mots n’ont pas besoin d’être identiques : l’essentiel est que la tentative précède la vérification.',
      'Exact wording does not matter; what matters is that the recall attempt precedes verification.',
      'لا يشترط تطابق الألفاظ؛ المهم أن تسبق محاولة التذكر خطوة التحقق.',
    ),
    reflectionPrompt: localized(
      'Notez intérieurement quel détail aurait pu échapper lors d’une simple relecture.',
      'Privately note which detail might have slipped past during simple rereading.',
      'لاحظ لنفسك أي تفصيل كان يمكن أن يغيب عند مجرد إعادة القراءة.',
    ),
    objectiveIds: ['objective-active-retrieval-v1-3'],
    status: 'draft',
    contentCategory: 'educational',
    review: {
      version: '1.3.3',
      sourceReferences: ['source-roediger-butler-2011'],
    },
  }, {
    id: 'activity-aes-definition',
    type: 'mcq',
    prompt: localized(
      'Lors d’une garde, un stagiaire se demande : « Si j’ai subi un contact accidentel avec du sang patient, cela veut-il dire que je suis déjà infecté ? » Quelle réponse est juste ?',
      'During a shift, a trainee asks: “If I had unintended contact with patient blood, does that mean I am already infected?” Which answer is accurate?',
      'أثناء النوبة، يتساءل متدرب: «إذا وقع لي تلامس غير مقصود مع دم مريض، فهل يعني ذلك أنني أُصبتُ بالعدوى بالفعل؟» أي إجابة دقيقة؟',
    ),
    instructions: localized('Choisissez une seule réponse.', 'Choose one answer.', 'اختر إجابة واحدة.'),
    hint: localized(
      'Séparez l’événement du contact (exposition) de l’installation éventuelle d’un agent (infection) et de ses effets cliniques (maladie).',
      'Separate the contact event (exposure) from agent establishment (infection) and clinical illness (disease).',
      'افصل بين حدث التلامس (التعرض) واستقرار العامل (العدوى) وظهور الأعراض (المرض).',
    ),
    feedback: localized(
      'Une exposition décrit le contact initial ; ni l’infection ni la maladie ne peuvent être déduites du seul événement.',
      'Exposure describes the initial contact event; neither infection nor disease can be inferred from contact alone.',
      'يصف التعرض التلامس الأولي؛ ولا يمكن استنتاج العدوى أو المرض من الحدث وحده.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Distinction claire entre exposition, infection et maladie.',
        'Clear distinction among exposure, infection, and disease.',
        'تمييز واضح بين التعرض والعدوى والمرض.',
      ),
      rationale: localized(
        'Le Guide (p. 6) définit l’AES comme un contact professionnel involontaire ; l’infection suppose la pénétration et l’établissement d’un agent, et la maladie des manifestations cliniques relevant du suivi médical.',
        'The Guide (p. 6) defines AES as unintended occupational contact; infection involves agent establishment and disease involves clinical manifestations evaluated medically.',
        'يعرّف الدليل (ص 6) حادث التعرض بأنه تلامس مهني غير مقصود؛ أما العدوى فتعني استقرار العامل والمرض يعني مظاهر سريرية تخضع للتقييم الطبي.',
      ),
      distractorExplanation: localized(
        'Confondre contact et infection certaine alarme inutilement, tandis qu’ignorer le contact ou réduire l’AES aux seules aiguilles retarde la démarche d’évaluation.',
        'Equating contact with certain infection causes needless alarm, while ignoring contact or restricting AES only to needles delays proper evaluation.',
        'الخلط بين التلامس والعدوى الحتمية يسبب ذعراً غير مبرر، كما أن تجاهل التلامس أو حصر الحادث في الإبر يؤخر التقييم.',
      ),
      correctiveTakeaway: localized(
        'À retenir : Exposition ≠ Infection ≠ Maladie — le contact déclenche une évaluation professionnelle, pas un verdict immédiat.',
        'Takeaway: Exposure ≠ Infection ≠ Disease — contact prompts clinical assessment, not an immediate diagnosis.',
        'الخلاصة: التعرض ≠ العدوى ≠ المرض — التلامس يستدعي تقييماً مهنياً ولا يعني حكماً فورياً بالعدوى.',
      ),
      clinicalBoundary: localized(
        'Activité de clarification conceptuelle : elle ne pose aucun diagnostic, ne calcule aucun risque individuel et ne remplace pas la consultation médicale post-AES.',
        'Conceptual clarification exercise: it makes no diagnosis, computes no individual risk, and does not replace post-AES medical evaluation.',
        'نشاط توضيحي مفاهيمي: لا يضع تشخيصاً ولا يحسب مخاطر فردية ولا يحل محل الاستشارة الطبية بعد التعرض.',
      ),
      retryGuidance: localized(
        'Revoir les trois cartes comparatives et vérifier la place exacte du contact versus l’évaluation médicale.',
        'Revisit the three-state comparison and verify where contact stops and medical evaluation begins.',
        'راجع جدول المقارنة وتحقق من الفاصل بين التلامس والتقييم الطبي.',
      ),
    },
    options: [{
      id: 'aes-definition-exposure-only',
      text: localized(
        'Oui : dès qu’un fluide biologique touche une lésion cutanée, l’infection est déjà établie.',
        'Yes: as soon as biological fluid contacts broken skin, infection is already established.',
        'نعم: بمجرد ملامسة السائل البيولوجي للجلد المتضرر تكون العدوى قد استقرت.',
      ),
    }, {
      id: 'aes-definition-distinction',
      text: localized(
        'Non : le contact définit l’exposition ; infection et maladie restent des états distincts à évaluer.',
        'No: contact is exposure alone; infection and disease remain separate states to assess medically.',
        'لا: التلامس يصف التعرض فقط، بينما تبقى العدوى والمرض حالتين منفصلتين للتقييم.',
      ),
    }, {
      id: 'aes-definition-sterile-same',
      text: localized(
        'Oui : toute piqûre, même avec une aiguille stérile أبدًا utilisée, constitue déjà une AES.',
        'Yes: any prick, even with an unused sterile needle, already constitutes a biological AES.',
        'نعم: أي وخز، حتى بإبرة معقمة غير مستعملة، يُعدّ بالفعل حادث تعرض للدم.',
      ),
    }, {
      id: 'aes-definition-wait-symptoms',
      text: localized(
        'Non : il n’y a d’exposition à signaler qu’à partir du moment où des symptômes apparaissent.',
        'No: an exposure does not require evaluation unless clinical disease symptoms appear first.',
        'لا: لا يستدعي التعرض أي تقييم مهني إلا إذا ظهرت أعراض مرضية سريرية أولاً.',
      ),
    }],
    correctOptionId: 'aes-definition-distinction',
    optionFeedback: [{
      optionId: 'aes-definition-exposure-only',
      explanation: localized(
        'Le contact ne permet أبدًا à lui seul de conclure qu’une infection ou une maladie est présente.',
        'Contact alone never establishes that infection or disease has occurred.',
        'التلامس وحده لا يثبت أبداً وقوع عدوى أو مرض.',
      ),
    }, {
      optionId: 'aes-definition-distinction',
      explanation: localized(
        'Exact. Cette distinction permet de décrire précisément le contact et d’engager une évaluation sans fatalisme.',
        'Correct. This distinction keeps the contact factual and supports prompt clinical evaluation without panic.',
        'صحيح. يحفظ هذا التمييز دقة وصف الحدث ويدفع للتقييم الطبي بهدوء.',
      ),
    }, {
      optionId: 'aes-definition-sterile-same',
      explanation: localized(
        'Une aiguille stérile avant tout contact patient ne contient ni sang ni liquide biologique.',
        'A sterile needle prior to any patient contact carries no blood or biological fluid.',
        'الإبرة المعقمة قبل أي تلامس مع المريض لا تحمل دماً أو سائلًا بيولوجياً.',
      ),
    }, {
      optionId: 'aes-definition-wait-symptoms',
      explanation: localized(
        'Attendre d’éventuels symptômes ferait perdre tout intérêt à l’évaluation précoce post-exposition.',
        'Waiting for symptoms defeats the purpose of early post-exposure clinical evaluation.',
        'انتظار الأعراض يفوّت فائدة التقييم السريري المبكر بعد التعرض.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-aes-definition'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    },
  }, {
    id: 'activity-aes-definition-triage-matching',
    type: 'matching',
    prompt: localized(
      'Classez chaque situation de service selon les trois critères d’une AES (fluide biologique + porte d’entrée + contact involontaire).',
      'Classify each fictional ward situation using the three AES criteria (biological fluid + entry portal + unintended contact).',
      'صنّف كل موقف افتراضي في القسم وفق معايير حادث التعرض الثلاثة (سائل بيولوجي + منفذ دخول + تلامس غير مقصود).',
    ),
    instructions: localized(
      'Associez chaque situation à son statut conceptuel (une catégorie peut s’appliquer plus d’une fois).',
      'Match each scenario to its conceptual status (categories may be reused).',
      'اربط كل موقف بوضعيته المفاهيمية المناسبة (يمكن استخدام الفئة أكثر من مرة).',
    ),
    hint: localized(
      'Vérifiez d’abord s’il y a contact avec du sang ou un liquide biologique patient et une porte d’entrée cutanée/muqueuse/lésée.',
      'Check first whether patient blood/biological fluid and a skin/mucosal/damaged-skin portal are both present.',
      'تحقق أولاً هل اجتمع وجود دم أو سائل بيولوجي للمريض مع منفذ دخول (جلد مخترق أو مخاط أو جلد متضرر).',
    ),
    feedback: localized(
      'Identifier les trois ingrédients évite à la fois de banaliser une projection muqueuse et de confondre un objet stérile neuf avec une AES biologique.',
      'Checking all three ingredients avoids dismissing a mucosal splash while distinguishing an unused sterile sharp from a biological AES.',
      'التثبت من العناصر الثلاثة يمنع تجاهل رشاش الغشاء المخاطي ويميّز الوخز بأداة معقمة عن التعرض البيولوجي.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Identification des situations relevant d’une AES versus incident matériel stérile.',
        'Distinguishes biological AES events from unused sterile-instrument pricks.',
        'التمييز بين مواقف التعرض البيولوجي والحادث بأداة معقمة غير مستعملة.',
      ),
      rationale: localized(
        'Une piqûre après prélèvement sanguin et une projection sur la muqueuse oculaire réunissent liquide biologique patient, porte d’entrée et contact involontaire ; un mandrin stérile avant tout soin n’expose pas à un fluide biologique ; et même en cas de sang sur lésion, l’exposition reste à évaluer sans affirmer l’infection.',
        'A post-venipuncture needle prick and a bloody mucosal eye splash meet fluid + portal + unintended contact; an unused sterile stylet lacks biological fluid; and blood on an abrasion triggers clinical assessment without equaling infection.',
        'الوخز بعد سحب الدم والرشاش الدموي للعين يحققان المعايير الثلاثة؛ أما الإبرة المعقمة قبل الاستعمال فلا تحمل سائلًا بيولوجياً؛ والتلامس على خدش يوجب التقييم دون الجزم بالعدوى.',
      ),
      correctiveTakeaway: localized(
        'Trois éléments réunis (fluide + porte + contact imprévu) -> AES à évaluer médicalement ; matériel neuf stérile avant soin -> pas de fluide biologique.',
        'All three present (fluid + portal + unintended contact) -> AES for medical assessment; unused sterile gear -> no biological fluid.',
        'اجتماع العناصر الثلاثة ← حادث تعرض يخضع للتقييم الطبي؛ أما الأداة المعقمة قبل الرعاية ← دون سائل بيولوجي.',
      ),
      clinicalBoundary: localized(
        'Ce tri pédagogique ne calcule aucun risque et ne décide aucune prophylaxie ; tout cas douteux réel relève du clinicien référent.',
        'This learning classification calculates no risk and prescribes no prophylaxis; real uncertain incidents belong to clinician review.',
        'لا يحسب هذا التصنيف أي مخاطر ولا يقرر علاجاً؛ وأي واقعة فعلية مشكوك فيها تعود للطبيب المختص.',
      ),
      retryGuidance: localized(
        'Pour chaque carte, cherchez s’il existe un fluide biologique d’origine patient.',
        'For each item, verify first whether patient-derived blood or biological fluid was present.',
        'لكل موقف، اسأل أولاً هل وُجد دم أو سائل بيولوجي من المريض.',
      ),
    },
    pairingPolicy: 'right_reuse_allowed',
    leftItems: [{
      id: 'm101-left-used-needle',
      text: localized(
        'Piqûre à travers le gant juste après un prélèvement veineux chez un patient.',
        'Needle prick through glove right after drawing venous blood from a patient.',
        'وخز عبر القفاز مباشرة بعد سحب دم وريدي لمريض.',
      ),
    }, {
      id: 'm101-left-sterile-stylet',
      text: localized(
        'Piqûre par le mandrin d’un cathéter stérile neuf avant d’approcher le patient.',
        'Prick from a newly opened sterile catheter stylet before approaching the patient.',
        'وخز بمسبار قسطرة معقمة جديدة قبل الاقتراب من المريض.',
      ),
    }, {
      id: 'm101-left-eye-splash',
      text: localized(
        'Projection de liquide teinté de sang vers la conjonctive lors d’un débranchement.',
        'Blood-tinged fluid splash toward the eye conjunctiva during line disconnection.',
        'تناثر سائل ملوث بالدم نحو ملتحمة العين أثناء فصل وصلة.',
      ),
    }, {
      id: 'm101-left-cut-exposure',
      text: localized(
        'Sang patient sur une gerçure ouverte du pouce sans pouvoir conclure à une infection.',
        'Patient blood contacting an open thumb fissure—requiring evaluation without assuming infection.',
        'ملامسة دم مريض لشق مفتوح بالإبهام — يستدعي التقييم دون افتراض العدوى.',
      ),
    }],
    rightItems: [{
      id: 'm101-right-aes-event',
      text: localized(
        'Situation d’AES potentielle à évaluer (exposition ≠ infection)',
        'Potential AES event for evaluation (exposure ≠ infection)',
        'موقف تعرض محتمل يستوجب التقييم (التعرض ≠ العدوى)',
      ),
    }, {
      id: 'm101-right-sterile-nonbio',
      text: localized(
        'Incident matériel stérile sans fluide biologique patient',
        'Sterile-device injury with no patient biological fluid',
        'حادث بأداة معقمة دون أي سائل بيولوجي للمريض',
      ),
    }],
    correctPairs: [
      { leftId: 'm101-left-used-needle', rightId: 'm101-right-aes-event' },
      { leftId: 'm101-left-sterile-stylet', rightId: 'm101-right-sterile-nonbio' },
      { leftId: 'm101-left-eye-splash', rightId: 'm101-right-aes-event' },
      { leftId: 'm101-left-cut-exposure', rightId: 'm101-right-aes-event' },
    ],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-aes-definition'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-aes-routes',
    type: 'mcq',
    prompt: localized(
      'Lors d’un changement de pansement, une lame de bistouri utilisée entaille le gant et coupe superficiellement le doigt de l’infirmière. Quelle analyse correspond aux quatre situations du Guide ?',
      'During a dressing change, a used scalpel blade cuts through the glove and superficially nicks the nurse’s finger. Which analysis matches the Guide’s four exposure situations?',
      'أثناء تغيير الضمادة، شقّت شفرة مشرط مستعملة القفاز وجرحت إصبع الممرضة جرحاً سطحياً. أي تحليل يطابق الحالات الأربع في الدليل؟',
    ),
    instructions: localized('Choisissez une seule réponse.', 'Choose one answer.', 'اختر إجابة واحدة.'),
    hint: localized(
      'Avant de choisir, distinguez trois éléments : la nature du matériel en cause, la voie de contact, et l’état d’intégrité de la peau au point d’entrée.',
      'Before choosing, separate three elements: the nature of the material involved, the route of contact, and whether skin integrity was breached at the entry point.',
      'قبل الاختيار، ميّز ثلاثة عناصر: طبيعة المادة المعنية، ومسار التلامس، وهل اخترقت سلامة الجلد عند نقطة الدخول.',
    ),
    feedback: localized(
      'Une coupure par lame souillée traverse la barrière cutanée : c’est une exposition percutanée, distincte d’une projection muqueuse ou d’un contact sur peau saine.',
      'A cut from a used blade breaches the skin barrier: it is a percutaneous exposure, distinct from a mucosal splash or contact on intact skin.',
      'الجرح بشفرة مستعملة يخترق الحاجز الجلدي: إنه تعرض عبر الجلد، ويختلف عن الرشاش المخاطي أو التلامس مع جلد سليم.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Discrimination des quatre voies d’exposition sans réduire l’AES aux seules aiguilles.',
        'Discriminates across the four exposure categories without reducing AES to needles.',
        'التمييز بين حالات التعرض الأربع دون حصر الحوادث في الإبر.',
      ),
      rationale: localized(
        'Le Guide (pp. 6 et 13) inclut toute effraction cutanée par piqûre ou coupure dans la voie percutanée, même sans aiguille.',
        'The Guide (pp. 6 and 13) classifies any skin breach by puncture or cut under the percutaneous route, even without a needle.',
        'يصنف الدليل (ص 6 و13) أي اختراق جلدي بالوخز أو الجرح ضمن المسار عبر الجلد حتى دون إبرة.',
      ),
      distractorExplanation: localized(
        'Réserver l’AES aux aiguilles creuses néglige les coupures souillées ; confondre effraction cutanée et muqueuse ou assimiler une plaie à un contact sur peau saine dépasse les limites cliniques.',
        'Limiting AES to hollow needles misses contaminated cuts; merging skin breach with mucosal splash or treating a wound as intact-skin contact exceeds clinical boundaries.',
        'حصر الحادث في الإبر يهمل الجروح الملوثة، ودمج الاختراق الجلدي مع المسار المخاطي أو معاملة الجرح كتلامس مع جلد سليم يتجاوز الحدود السريرية.',
      ),
      correctiveTakeaway: localized(
        'À retenir : lame souillée qui coupe la peau = voie percutanée à décrire, avec conduite de soin réservée au protocole validé.',
        'Takeaway: a contaminated blade cutting skin = percutaneous portal to describe, with care reserved for the validated protocol.',
        'الخلاصة: الشفرة الملوثة التي تجرح الجلد = مسار عبر الجلد يجب وصفه، مع إبقاء العناية للبروتوكول المعتمد.',
      ),
      clinicalBoundary: localized(
        'Cette activité ne sélectionne aucun soin ni durée ; la conduite exacte relève du protocole clinique validé.',
        'This activity selects no care product or duration; exact care belongs to a validated clinical protocol.',
        'لا يختار هذا النشاط منتج عناية أو مدة؛ بل يعود النهج الدقيق للبروتوكول السريري المعتمد.',
      ),
      retryGuidance: localized(
        'Comparez les quatre catégories illustrées dans le schéma (percutanée, muqueuse, peau lésée, peau saine avec réserve).',
        'Compare the four categories shown in the routes diagram (percutaneous, mucosal, damaged skin, intact skin with review caution).',
        'قارن الفئات الأربع في مخطط المسارات (عبر الجلد، مخاطي، جلد متضرر، جلد سليم مع تحفظ التقييم).',
      ),
    },
    options: [{
      id: 'aes-routes-needles-only',
      text: localized(
        'Ce n’est pas une AES : seule une aiguille creuse peut transmettre un risque lors d’une piqûre.',
        'It is not an AES: only a hollow needle can transmit risk through a skin puncture.',
        'لا يعد حادث تعرض: الإبرة المجوفة وحدها هي التي تنقل الخطر عند الوخز.',
      ),
    }, {
      id: 'aes-routes-percutaneous-distinct',
      text: localized(
        'C’est une exposition percutanée par effraction cutanée, distincte d’une projection muqueuse ou d’un contact sain.',
        'This is percutaneous exposure through a skin breach, distinct from mucosal splash or intact skin.',
        'الإصابة تعرض عبر الجلد بسبب اختراق جلدي، ويختلف عن الرشاش المخاطي أو الجلد السليم.',
      ),
    }, {
      id: 'aes-routes-same-mucosal',
      text: localized(
        'L’effraction cutanée et la projection sur l’œil appartiennent à la même catégorie muqueuse.',
        'A skin breach and an eye splash both belong to the same mucosal exposure category.',
        'الاختراق الجلدي والرشاش على العين يندرجان معاً في الفئة المخاطية نفسها.',
      ),
    }, {
      id: 'aes-routes-intact-no-review',
      text: localized(
        'Il s’agit d’un simple contact sur peau saine : aucune évaluation professionnelle n’est nécessaire.',
        'This is simple contact on intact skin: no professional evaluation is needed here.',
        'يتعلق الأمر بمجرد تلامس مع جلد سليم: لا حاجة إلى أي تقييم مهني إطلاقاً.',
      ),
    }],
    correctOptionId: 'aes-routes-percutaneous-distinct',
    optionFeedback: [{
      optionId: 'aes-routes-needles-only',
      explanation: localized(
        'Une lame souillée qui coupe la peau constitue une effraction percutanée, même sans aiguille.',
        'A contaminated blade cutting skin is a percutaneous breach, even without a needle.',
        'الشفرة الملوثة التي تجرح الجلد تشكل اختراقاً عبر الجلد حتى دون إبرة.',
      ),
    }, {
      optionId: 'aes-routes-percutaneous-distinct',
      explanation: localized(
        'Exact. La voie percutanée est distincte de la muqueuse et de la peau saine, et la conduite de soin reste au protocole validé.',
        'Correct. The percutaneous route is distinct from mucosa and intact skin, and care remains within the validated protocol.',
        'صحيح. المسار عبر الجلد يختلف عن المخاطي والجلد السليم، وتبقى العناية ضمن البروتوكول المعتمد.',
      ),
    }, {
      optionId: 'aes-routes-same-mucosal',
      explanation: localized(
        'Une effraction cutanée et une projection sur une muqueuse sont deux voies distinctes dans le Guide.',
        'A skin breach and a mucosal splash are two distinct routes in the Guide.',
        'الاختراق الجلدي والرشاش على الغشاء المخاطي مساران مختلفان في الدليل.',
      ),
    }, {
      optionId: 'aes-routes-intact-no-review',
      explanation: localized(
        'Une effraction cutanée n’est pas un contact sur peau saine et justifie une évaluation professionnelle.',
        'A skin breach is not intact-skin contact and warrants professional evaluation.',
        'الاختراق الجلدي ليس تلامساً مع جلد سليم ويستوجب تقييماً مهنياً.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-aes-routes'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.3.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-aes-routes-matching',
    type: 'matching',
    prompt: localized(
      'Associez chaque situation fictive en soins infirmiers à la route ou au statut cutané correspondant.',
      'Match each fictional nursing situation to its exposure route or skin-integrity status.',
      'اربط كل موقف تمريضي افتراضي بمسار التعرض أو حالة الجلد الموافقة له.',
    ),
    instructions: localized(
      'Associez chaque situation à son repère exact.',
      'Pair each situation with its exact category.',
      'طابق كل موقف بالفئة الدقيقة الموافقة له.',
    ),
    hint: localized(
      'Regardez la barrière concernée : objet perforant la peau, muqueuse faciale, brèche cutanée préexistante ou barrière apparemment intacte.',
      'Focus on which barrier was contacted: skin-breaching sharp, facial mucosa, pre-existing skin break, or apparently intact skin.',
      'انظر إلى الحاجز المتأثر: اختراق جلدي بأداة، أو مخاط بالوجه، أو جرح/شق مسبق، أو جلد يبدو سليماً.',
    ),
    feedback: localized(
      'Identifier précisément la porte d’entrée facilite la description clinique soumise au médecin référent, sans أبدًا poser de verdict autonome sur une micro-lésion.',
      'Naming the portal accurately prepares clear information for physician assessment without self-judging an uncertain micro-lesion.',
      'تحديد المسار بدقة يوضح المعطيات للطبيب المرجعي دون الحكم الذاتي على أي آفة دقيقة.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Association juste des quatre catégories d’exposition et d’état cutané.',
        'Accurately associates the four exposure route and skin-integrity categories.',
        'ربط دقيق لفئات مسارات التعرض وسلامة الجلد الأربع.',
      ),
      rationale: localized(
        'Le Guide (pp. 6 et 13) distingue effraction percutanée, projection muqueuse, peau lésée et peau saine.',
        'The Guide (pp. 6 and 13) distinguishes percutaneous breach, mucosal splash, damaged skin, and intact skin.',
        'يميز الدليل (ص 6 و13) بين الاختراق عبر الجلد والرشاش المخاطي والجلد المتضرر والجلد السليم.',
      ),
      correctiveTakeaway: localized(
        'Toute zone présentant une eczématisation, fissure ou doute sur une micro-lésion ne doit pas être classée « saine » à la hâte.',
        'Any area with eczema, fissure, or uncertain micro-lesion must not be casually self-classified as intact skin.',
        'أي موضع به إكزيما أو شق أو شك في آفة دقيقة لا يجوز اعتباره جلداً سليماً بتسرع.',
      ),
      clinicalBoundary: localized(
        'Ce classement pédagogique ne remplace pas l’examen clinique ; les seuils entre peau saine et micro-lésion attendent la validation clinique tunisienne.',
        'This educational matching does not replace clinical examination; thresholds between intact skin and micro-lesions await Tunisian clinical sign-off.',
        'لا يغني هذا التصنيف التعليمي عن الفحص السريري؛ وتظل حدود الجلد السليم والآفة الدقيقة قيد المراجعة الطبية التونسية.',
      ),
      retryGuidance: localized(
        'Revoir l’illustration à quatre colonnes comparant piqûre, muqueuse, peau lésée et peau saine.',
        'Revisit the four-column visual distinguishing puncture, mucosa, damaged skin, and intact skin.',
        'راجع الرسم التوضيحي ذي الأعمدة الأربعة لمقارنة المسارات.',
      ),
    },
    pairingPolicy: 'one_to_one',
    leftItems: [{
      id: 'm102-left-puncture',
      text: localized('Coupure par éclat de verre souillé lors du tri d’un plateau.', 'Cut from a contaminated glass shard while sorting a tray.', 'جرح بشظية زجاج ملوثة أثناء فرز صينية.'),
    }, {
      id: 'm102-left-mucosa',
      text: localized('Gouttelettes biologiques atteignant la lèvre et l’intérieur du nez.', 'Biological droplets striking the lips and inner nose.', 'قطرات بيولوجية تصيب الشفة وباطن الأنف.'),
    }, {
      id: 'm102-left-damaged',
      text: localized('Contact sanguin sur une plaque d’eczéma fissurée au dos de la main.', 'Blood contact over a fissured eczema patch on the hand.', 'ملامسة دم لبؤرة إكزيما متشققة على ظهر اليد.'),
    }, {
      id: 'm102-left-intact',
      text: localized('Goutte sur avant-bras sans lésion visible ni signe douteux (à confirmer cliniquement).', 'Droplet on forearm with no visible cut or uncertain lesion (pending clinical review).', 'قطرة على الساعد دون جرح ظاهر (تخضع للتثبت السريري).'),
    }],
    rightItems: [{
      id: 'm102-right-percutaneous',
      text: localized('Exposition percutanée', 'Percutaneous exposure', 'تعرض عبر الجلد'),
    }, {
      id: 'm102-right-mucosal',
      text: localized('Exposition muqueuse', 'Mucosal exposure', 'تعرض مخاطي'),
    }, {
      id: 'm102-right-damaged',
      text: localized('Contact sur peau lésée', 'Damaged-skin contact', 'تلامس على جلد متضرر'),
    }, {
      id: 'm102-right-intact',
      text: localized('Contact sur peau apparemment saine (sous réserve d’avis)', 'Apparently intact skin (subject to review)', 'جلد يبدو سليماً (رهن التقييم)'),
    }],
    correctPairs: [
      { leftId: 'm102-left-puncture', rightId: 'm102-right-percutaneous' },
      { leftId: 'm102-left-mucosa', rightId: 'm102-right-mucosal' },
      { leftId: 'm102-left-damaged', rightId: 'm102-right-damaged' },
      { leftId: 'm102-left-intact', rightId: 'm102-right-intact' },
    ],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-aes-routes'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-aes-routes-scenario',
    type: 'scenario_branch',
    prompt: localized(
      'Cas fictif : Ines reçoit du sang au bord du poignet sur une zone sèche légèrement irritée dont elle ne sait pas si l’épiderme est fendu. Comment réagit-elle ?',
      'Fictional case: Ines gets blood on a dry, mildly irritated patch near her wrist and is unsure if tiny skin cracks exist. What does she decide?',
      'حالة افتراضية: أصاب دم حافة معصم إيناس فوق منطقة جافة ومتهيجة قليلاً ولا تجزم بوجود شقوق دقيقة. كيف تتصرف؟',
    ),
    instructions: localized(
      'Explorez un choix puis vérifiez les limites de l’auto-évaluation.',
      'Explore a choice and review the limits of self-assessment.',
      'استكشف خياراً وراجع حدود التقييم الذاتي.',
    ),
    hint: localized(
      'Une micro-lésion incertaine ne permet pas de s’auto-écarter d’un avis clinique.',
      'An uncertain micro-lesion does not allow self-dismissal without medical evaluation.',
      'الشك في آفة دقيقة لا يسمح باستبعاد الرأي الطبي ذاتياً.',
    ),
    feedback: localized(
      'Ce scénario non noté met en pratique la prudence face à une intégrité cutanée incertaine sans inventer un seuil clinique local.',
      'This ungraded scenario practices caution around uncertain skin integrity without inventing a local threshold rule.',
      'يدرب هذا السيناريو غير المقيّم على الحذر أمام الشك في سلامة الجلد دون اختراع معيار محلي.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Exploration des décisions face à une peau douteusement intacte.',
        'Explores reasoning when skin integrity is uncertain.',
        'استكشاف القرارات عند الشك في سلامة الجلد.',
      ),
      rationale: localized(
        'Une peau sèche ou irritée peut masquer de fines fissures ; en présence d’un doute, l’évaluation professionnelle tranchera plutôt qu’une conclusion autonome hâtive.',
        'Dry or irritated skin can mask hairline cracks; when uncertain, professional clinical assessment rather than hasty self-clearance applies.',
        'قد يخفي الجلد الجاف أو المتهيج شقوقاً دقيقة؛ وعند الشك يفصل التقييم المهني لا التطمين الذاتي المتسرع.',
      ),
      correctiveTakeaway: localized(
        'Doute sur peau saine vs micro-lésion -> décrire objectivement et faire évaluer cliniquement.',
        'Uncertain intact vs broken skin -> report objectively and seek clinical review.',
        'الشك بين جلد سليم وآفة دقيقة ← وصف موضوعي واستشارة سريرية.',
      ),
      clinicalBoundary: localized(
        'Aucune règle autonome de tri ou de soin n’est posée ; l’appréciation des micro-lésions reste en attente de validation clinique tunisienne.',
        'No standalone triage or treatment rule is established here; micro-lesion criteria await Tunisian clinical review.',
        'لا يقرر هذا التمرين قاعدة فرز أو علاج ذاتية؛ وتظل مسألة الآفات الدقيقة قيد المراجعة السريرية التونسية.',
      ),
      retryGuidance: localized(
        'Comparez l’auto-exclusion rapide avec le signalement prudent pour avis professionnel.',
        'Compare quick self-dismissal against cautious professional evaluation.',
        'قارن الاستبعاد الذاتي المتسرع بالتوجه الحذر لطلب الرأي المهني.',
      ),
    },
    scenarioLabel: localized('Situation clinique fictive (encadrée)', 'Fictional clinical boundary case', 'حالة سريرية افتراضية مقيدة'),
    branches: [{
      id: 'm102-scenario-branch',
      label: localized('Évaluation du doute cutané', 'Skin-integrity judgement', 'تقدير الشك الجلدي'),
      outcomeText: localized('Comparer auto-exclusion et demande d’avis professionnel.', 'Compare self-dismissal vs seeking clinical review.', 'قارن الاستبعاد الذاتي بطلب التقييم السريري.'),
    }],
    initialBranchId: 'm102-scenario-branch',
    terminalBranchIds: ['m102-scenario-branch'],
    fictionalCase: true,
    initialNodeId: 'm102-scenario-start',
    nodes: [{
      id: 'm102-scenario-start',
      text: localized(
        'Le sang a touché une zone gercée au bord du poignet. Ines se dit « Ce n’est qu’un peu de sécheresse, sûrement rien ». Quel choix respecte les limites de la leçon ?',
        'Blood touched a chapped zone near her wrist. Ines thinks “It is just dry skin, probably fine.” Which choice respects this lesson’s safety boundary?',
        'لامس الدم منطقة متشققة قليلاً بالمعصم. تفكر إيناس «إنه مجرد جفاف بسيط، لا بأس غالباً». أي اختيار يحترم حدود الدرس؟',
      ),
      choices: [{
        id: 'm102-choice-dismiss',
        text: localized(
          'Classer d’office en peau saine et ne solliciter aucun avis médical.',
          'Self-classify immediately as intact skin and skip medical review.',
          'تصنيف الحالة ذاتياً كجلد سليم وعدم طلب أي رأي طبي.',
        ),
        feedback: {
          rationale: localized(
            'Une micro-lésion douteuse sur zone irritée ne peut pas être écartée avec certitude sans contexte et examen clinique.',
            'An uncertain micro-lesion over irritated skin cannot be ruled out with certainty without clinical context and examination.',
            'لا يمكن استبعاد وجود آفة دقيقة في موضع متهيج بصورة قطعية دون سياق وفحص سريري.',
          ),
          correctiveTakeaway: localized(
            'Évitez l’auto-exclusion en cas de doute sur l’intégrité cutanée.',
            'Avoid self-dismissal whenever skin barrier integrity is doubtful.',
            'تجنب الاستبعاد الذاتي كلما وُجد شك في سلامة الحاجز الجلدي.',
          ),
          clinicalBoundary: localized(
            'L’évaluation des micro-lésions relève du médecin référent (en attente de validation clinique tunisienne).',
            'Micro-lesion qualification belongs to the evaluating physician (pending Tunisian clinical sign-off).',
            'يخضع تقييم الآفات الدقيقة للطبيب المختص بانتظار البت السريري.',
          ),
        },
        nextNodeId: 'm102-scenario-dismiss-end',
      }, {
        id: 'm102-choice-clinical-review',
        text: localized(
          'Décrire objectivement le contact et l’irritation douteuse, et solliciter l’évaluation professionnelle.',
          'Describe the contact and uncertain skin irritation objectively and seek professional clinical evaluation.',
          'وصف التلامس والتهيج المشكوك فيه بموضوعية وطلب التقييم المهني السريري.',
        ),
        feedback: {
          rationale: localized(
            'En gardant le doute visible plutôt que de trancher seule, Ines permet au clinicien d’apprécier l’état cutané réel.',
            'Keeping uncertainty visible instead of self-clearing allows the clinician to assess genuine skin status.',
            'إبقاء الشك واضحاً بدلاً من البت الذاتي يمكّن الطبيب من تقييم حالة الجلد بدقة.',
          ),
          correctiveTakeaway: localized(
            'Prudence = signaler ce qui a été observé sans se rassurer seul sur une fissure douteuse.',
            'Cautious practice = report what was observed without self-reassuring over uncertain cracks.',
            'الحذر المهني = الإبلاغ عما لوحظ دون تطمين ذاتي بشأن شق مشكوك فيه.',
          ),
          clinicalBoundary: localized(
            'Ce choix ne prescrit ni geste spécifique ni prophylaxie ; il oriente vers le professionnel compétent.',
            'This choice prescribes neither specific care nor prophylaxis; it guides toward qualified assessment.',
            'لا يصف هذا الخيار إجراءً علاجياً ولا وقاية دوائية؛ بل يوجّه نحو التقييم المختص.',
          ),
        },
        nextNodeId: 'm102-scenario-review-end',
      }],
    }, {
      id: 'm102-scenario-dismiss-end',
      text: localized('Auto-exclusion risquée malgré un doute cutané.', 'Premature self-dismissal despite skin uncertainty.', 'استبعاد ذاتي متسرع رغم الشك الجلدي.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Face à une gerçure ou micro-lésion douteuse, la décision appartient à l’évaluation clinique et non à une supposition.',
          'When facing a chapped area or uncertain micro-lesion, classification belongs to clinical evaluation rather than guesswork.',
          'أمام شق أو آفة دقيقة مشكوك فيها، يعود التقدير للتقييم السريري لا للتخمين.',
        ),
      },
    }, {
      id: 'm102-scenario-review-end',
      text: localized('Orientation prudente respectant les limites cliniques.', 'Cautious orientation respecting clinical boundaries.', 'توجه حذر يحترم الحدود السريرية.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Décrire objectivement le contact et soumettre le doute au clinicien protège contre la sous-déclaration.',
          'Describing the contact objectively and submitting uncertain skin status to clinical review guards against under-reporting.',
          'يساعد وصف التلامس بموضوعية وعرض الشك على الطبيب في الوقاية من إغفال التعرضات.',
        ),
      },
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-aes-routes'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-exposure-route-boundary',
    type: 'mcq',
    prompt: localized(
      'Lors d’une projection oculaire versus une piqûre au doigt, pourquoi faut-il distinguer d’abord la voie d’exposition sans choisir automatiquement le même soin pour les deux ?',
      'Between an eye splash and a finger puncture, why distinguish the exposure route first instead of picking one automatic care sequence for both?',
      'بين رشاش نحو العين ووخز في الإصبع، لماذا نميّز مسار التعرض أولاً بدلاً من اختيار تسلسل العناية نفسه تلقائياً للحالتين؟',
    ),
    instructions: localized('Choisissez une seule réponse.', 'Choose one answer.', 'اختر إجابة واحدة.'),
    hint: localized(
      'Distinguer une voie muqueuse d’une voie percutanée oriente le relais professionnel, tout en réservant le choix exact d’antiseptique et de durée aux protocoles validés.',
      'Separating mucosal from percutaneous exposure prepares clear handover while reserving specific antiseptics and rinse timing for validated clinical protocols.',
      'التمييز بين المسار المخاطي والمسار عبر الجلد يوضح المعطيات للتقييم المهني مع إبقاء اختيار المطهر والمدة ضمن البروتوكول السريري المعتمد.',
    ),
    feedback: localized(
      'La description distingue objectivement la voie exposée pour préparer la prise en charge, sans choisir soi-même antiseptique, collyre ou durée.',
      'Factual route distinction prepares care cleanly without self-selecting antiseptic agents, eye drops, or rinse duration.',
      'يميز الوصف الواقعي مسار التعرض لتهيئة التكفل الطبي، بينما يبقى اختيار المطهر أو المدة قراراً سريرياً معتمداً.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Distinction entre repérage factuel de la voie et décision clinique de soin.',
        'Distinguishes factual route naming from validated clinical treatment decisions.',
        'التمييز بين التوصيف الواقعي لمسار التعرض والقرار السريري للعلاج.',
      ),
      clinicalBoundary: localized(
        'Cette activité ne sélectionne aucun soin ni traitement ; antiseptiques et durées de rinçage relèvent exclusivement du protocole clinique validé.',
        'This activity selects no care agent or rinse duration; exact treatment belongs solely to validated clinical protocols.',
        'لا يختار هذا النشاط مطهراً ولا مدة شطف؛ وينتمي النهج الدقيق حصراً إلى بروتوكول سريري معتمد.',
      ),
      rationale: localized(
        'Une projection muqueuse (œil, bouche, nez) et une effraction cutanée relèvent de barrières distinctes : décrire la porte d’entrée structure l’évaluation professionnelle plutôt que d’improviser un geste unique.',
        'Mucosal splash (eye, mouth, nose) and skin puncture affect distinct anatomical barriers; naming the portal structures clinical handover rather than applying one uniform reflex.',
        'الرشاش المخاطي والاختراق الجلدي يمسان حاجزين مختلفين؛ لذا ينظم تحديد المسار التقييم المهني بدلاً من تعميم تصرف واحد.',
      ),
      distractorExplanation: localized(
        'Appliquer automatiquement un soin cutané à l’œil, confondre exposition muqueuse et peau saine, ou reporter toute évaluation clinique en attente d’un symptôme sont des erreurs de jugement.',
        'Applying skin agents automatically to the eye, dismissing mucosal splashes, or waiting for symptoms are unsafe misconceptions.',
        'تعميم إجراء جلدي على العين، أو إهمال الرشاش المخاطي، أو انتظار الأعراض أخطاء في التقدير.',
      ),
      correctiveTakeaway: localized(
        'À retenir : nommer précisément la voie ≠ prescrire soi-même l’antiseptique ou la durée.',
        'Takeaway: naming the portal accurately ≠ self-selecting an antiseptic agent or duration.',
        'الخلاصة: تحديد مسار التعرض ≠ اختيار المطهر أو المدة ذاتياً.',
      ),
      retryGuidance: localized(
        'Comparez description factuelle de la porte d’entrée et décision clinique réservée dans la comparaison de la leçon.',
        'Compare factual portal description with reserved clinical decision-making in the lesson table.',
        'قارن الوصف الواقعي للمسار بالقرار السريري المحصور بالبروتوكول في جدول الدرس.',
      ),
    },
    options: [{
      id: 'route-boundary-same-protocol',
      text: localized(
        'Inutile de les séparer : la même procédure cutanée convient à tout contact biologique.',
        'No need to separate them: one identical skin procedure fits any biological contact.',
        'لا حاجة للفصل: يكفي تطبيق الإجراء الجلدي نفسه عند أي تلامس بيولوجي.',
      ),
    }, {
      id: 'route-boundary-distinguish-for-protocol',
      text: localized(
        'Chaque voie suit une prise en charge validée propre, sans choisir soi-même produit ni durée.',
        'Each portal follows its own validated care pathway without self-selecting agents or duration.',
        'لكل مسار إجراء سريري معتمد خاص، دون اختيار المطهر أو المدة ذاتياً.',
      ),
    }, {
      id: 'route-boundary-choose-antiseptic-self',
      text: localized(
        'Cela sert surtout à choisir soi-même la concentration d’antiseptique pour l’œil et la peau.',
        'It mainly helps you pick the right antiseptic strength yourself for eye and skin contact.',
        'يفيد ذلك فقط في اختيار تركيز المطهر المناسب ذاتياً للعين والجلد.',
      ),
    }, {
      id: 'route-boundary-wait-pain',
      text: localized(
        'Cette distinction n’est utile qu’en cas de douleur ou de saignement persistant en fin de garde.',
        'Distinguishing exposure portals only matters if pain or bleeding lasts until shift end.',
        'لا يفيد تمييز المسارات إلا إذا استمر الألم أو النزف في نهاية النوبة.',
      ),
    }],
    correctOptionId: 'route-boundary-distinguish-for-protocol',
    optionFeedback: [{
      optionId: 'route-boundary-same-protocol',
      explanation: localized(
        'Une muqueuse (œil, bouche) et une piqûre cutanée n’appellent pas automatiquement la même procédure.',
        'Mucosal splashes (eye, mouth) and skin punctures do not automatically share one skin procedure.',
        'الرشاش المخاطي والوخز الجلدي لا يخضعان تلقائياً لإجراء جلدي واحد.',
      ),
    }, {
      optionId: 'route-boundary-distinguish-for-protocol',
      explanation: localized(
        'Exact. Décrire factuellement la voie exposée prépare le protocole validé et l’avis médical sans s’auto-prescrire.',
        'Correct. Naming the exposed portal factually prepares validated care and physician assessment without self-prescription.',
        'صحيح. التوصيف الدقيق للمسار يهيئ البروتوكول المعتمد والتقييم الطبي دون وصف ذاتي.',
      ),
    }, {
      optionId: 'route-boundary-choose-antiseptic-self',
      explanation: localized(
        'Le choix précis d’un antiseptique ou d’une durée relève uniquement des protocoles cliniques validés.',
        'Selecting specific antiseptics or rinse timings belongs solely to validated clinical protocols.',
        'اختيار المطهر أو المدة الدقيقة يعود حصراً للبروتوكول السريري المعتمد.',
      ),
    }, {
      optionId: 'route-boundary-wait-pain',
      explanation: localized(
        'Attendre la fin de garde ou un symptôme retarde inutilement le repérage et l’évaluation professionnelle.',
        'Waiting for pain or shift end delays factual route recognition and clinical assessment.',
        'انتظار نهاية النوبة أو الألم يؤخر التوصيف السريع والتقييم المهني.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-exposure-route-boundary'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-m201-route-role-matching',
    type: 'matching',
    prompt: localized(
      'Associez chaque situation d’urgence fictive à la limite exacte de la leçon (décrire la voie sans s’auto-prescrire un soin).',
      'Match each fictional urgent situation to the exact lesson boundary (distinguishing routes without self-prescribing treatment).',
      'اربط كل موقف استعجالي افتراضي بالحدّ الدقيق للدرس (تمييز المسار دون وصف العلاج ذاتياً).',
    ),
    instructions: localized(
      'Associez chaque situation à l’énoncé adapté.',
      'Pair each situation with its matching statement.',
      'طابق كل حالة بالمبدأ الموافق لها.',
    ),
    hint: localized(
      'Séparez les trois voies à signaler factuellement (percutanée, muqueuse, doute cutané) de ce qui reste réservé aux protocoles validés.',
      'Separate the three routes described factually (percutaneous, mucosal, uncertain skin) from what remains reserved for validated facility care.',
      'افصل بين توصيف المسارات الثلاثة (عبر الجلد، المخاطي، والشك الجلدي) وبين ما يظل محصوراً في البروتوكول المعتمد.',
    ),
    feedback: localized(
      'Relier chaque situation à sa catégorie prépare clairement la prise en charge sans inventer d’antiseptique ni de minuterie.',
      'Aligning each situation with its route and scope prepares clinical evaluation clearly without inventing agents or timers.',
      'يربط هذا التمرين كل موقف بنوع المسار وحدوده لتهيئة التقييم الطبي دون اختراع مطهرات أو مدد.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Tri fiable des voies d’exposition et de la limite entre description et décision clinique.',
        'Accurate alignment of exposure portals and clinical decision boundaries.',
        'تمييز دقيق لمسارات التعرض والفاصل بين الوصف والقرار السريري.',
      ),
      rationale: localized(
        'Le Guide (pp. 6, 13) sépare les voies cutanées/percutanées, muqueuses et l’incertitude cutanée des décisions exactes d’antisepsie, de durée et de traitement.',
        'Guide pp. 6 and 13 separate percutaneous, mucosal, and uncertain-skin description from exact antiseptic, rinse timing, and clinical treatment decisions.',
        'يفصل الدليل (ص 6 و13) وصف المسارات عبر الجلد والمخاطية والشك الجلدي عن القرار الدقيق للمطهرات والمدد والعلاج.',
      ),
      correctiveTakeaway: localized(
        'Décrire objectivement la voie accélère le relais clinique ; choisir le produit ou la durée reste réservé aux protocoles validés.',
        'Accurate route naming speeds professional handover while keeping antiseptic agents and rinse timings inside validated protocols.',
        'الوصف الدقيق للمسار يسرّع التقييم المهني مع إبقاء اختيار المطهر والمدة ضمن البروتوكول المعتمد.',
      ),
      clinicalBoundary: localized(
        'Aucune consigne thérapeutique locale ni durée chiffrée n’est validée par ce tri.',
        'No antiseptic formulation or rinse duration is established by this matching check.',
        'لا يقرر هذا التمرين مادة مطهرة أو مدة غسل محددة.',
      ),
      retryGuidance: localized(
        'Vérifiez sur chaque ligne s’il s’agit d’une brèche, d’une projection muqueuse, d’une lésion douteuse ou d’une décision réservée au protocole.',
        'Check each line for needle/cut breach, ocular/oral splash, uncertain skin barrier, or protocol-reserved care.',
        'تحقق في كل عبارة هل تمثل وخزاً أم رشاشاً مخاطياً أم شكاً جلدياً أم قراراً مخصصاً للبروتوكول.',
      ),
    },
    pairingPolicy: 'one_to_one',
    leftItems: [{
      id: 'm201-left-needle',
      text: localized('Piqûre à travers le gant après prélèvement sanguin.', 'Finger prick through a glove after blood draw.', 'وخز عبر القفاز بعد سحب عينة دم.'),
    }, {
      id: 'm201-left-eye',
      text: localized('Éclaboussure de liquide biologique vers l’œil pendant un soin.', 'Biological fluid splash toward the eye during care.', 'تناثر سائل بيولوجي نحو العين أثناء الرعاية.'),
    }, {
      id: 'm201-left-crack',
      text: localized('Contact cutané sur une irritation sèche dont l’intégrité reste douteuse.', 'Fluid contact on dry, irritated skin with uncertain barrier cracks.', 'ملامسة جلد جاف متهيج مع شك في وجود تشققات دقيقة.'),
    }, {
      id: 'm201-left-agent',
      text: localized('Choix précis d’un antiseptique, d’une durée de rinçage ou d’un traitement.', 'Selecting a specific antiseptic concentration, rinse time, or regimen.', 'تحديد تركيز المطهر أو مدة الشطف أو خطة العلاج.'),
    }],
    rightItems: [{
      id: 'm201-right-perc',
      text: localized('Voie percutanée à décrire objectivement sans geste proscrit', 'Percutaneous portal to report factually without prohibited reflexes', 'مسار عبر الجلد يُوصف بموضوعية دون تصرفات ممنوعة'),
    }, {
      id: 'm201-right-muc',
      text: localized('Voie muqueuse distincte à signaler sans choisir de collyre ou durée', 'Distinct mucosal route to flag without improvising drops or timers', 'مسار مخاطي مستقل يُبلَّغ عنه دون ارتجال قطرات أو مدد'),
    }, {
      id: 'm201-right-doubt',
      text: localized('Intégrité cutanée incertaine à soumettre à l’évaluation médicale', 'Uncertain skin integrity requiring clinical evaluation rather than dismissal', 'سلامة جلدية مشكوك فيها تستوجب التقييم الطبي دون استبعاد ذاتي'),
    }, {
      id: 'm201-right-protocol',
      text: localized('Décision clinique réservée aux protocoles validés', 'Clinical decision reserved for validated protocols', 'قرار سريري محصور بالبروتوكول المعتمد'),
    }],
    correctPairs: [
      { leftId: 'm201-left-needle', rightId: 'm201-right-perc' },
      { leftId: 'm201-left-eye', rightId: 'm201-right-muc' },
      { leftId: 'm201-left-crack', rightId: 'm201-right-doubt' },
      { leftId: 'm201-left-agent', rightId: 'm201-right-protocol' },
    ],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-exposure-route-boundary'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-m201-route-handover-scenario',
    type: 'scenario_branch',
    prompt: localized(
      'Cas fictif en salle de garde : Salma reçoit une projection vers l’œil en rebranchant une tubulure. Un collègue lui dit « ce n’est pas une aiguille, applique la même procédure cutanée et attends la fin de garde ». Que choisit-elle ?',
      'Fictional ward scene: Salma sustains a fluid splash toward her eye while resetting tubing. A colleague says “no needle broke your skin—just treat it like skin contact and finish the shift.” How does she act within safety limits?',
      'موقف افتراضي: تعرّضت سلمى لرشاش سائل نحو العين أثناء تثبيت أنبوب، فقال لها زميل «لا يوجد وخز بالإبرة، تعاملي معه كتلامس جلدي وأكملي النوبة». كيف تتصرف ضمن حدود السلامة؟',
    ),
    instructions: localized(
      'Explorez un choix puis examinez le bilan de limite clinique.',
      'Explore a choice and review the clinical-boundary debrief.',
      'استكشف خياراً وراجع خلاصة الحدود السريرية.',
    ),
    hint: localized(
      'Une projection oculaire relève d’une voie muqueuse distincte à faire évaluer rapidement selon le protocole clinique validé, sans improviser de produit.',
      'An eye splash involves a distinct mucosal portal requiring facility-validated response and prompt professional review without improvising solutions.',
      'الرشاش العيني يمثل مساراً مخاطياً مستقلاً يستدعي اتباع البروتوكول المعتمد والتقييم المهني السريع دون ارتجال مواد.',
    ),
    feedback: localized(
      'Ce scénario non noté renforce la reconnaissance immédiate de la voie muqueuse et le recours au protocole clinique approuvé.',
      'This ungraded scenario strengthens prompt mucosal-route recognition and reliance on validated clinical care.',
      'يعزز هذا السيناريو غير المقيّم تمييز المسار المخاطي والالتزام بالبروتوكول السريري المعتمد.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Orientation vers l’identification de voie muqueuse et le recours clinique validé.',
        'Guides learner toward mucosal-route recognition and validated clinical protocol.',
        'توجيه المتعلم إلى تمييز المسار المخاطي والرجوع للبروتوكول المعتمد.',
      ),
      rationale: localized(
        'Confondre exposition muqueuse et peau saine ou appliquer un antiseptique cutané sur l’œil serait inadapté ; nommer la voie muqueuse enclenche la prise en charge validée.',
        'Treating an eye splash as intact skin or guessing skin care delays validated mucosal response and professional assessment.',
        'اعتبار الرشاش العيني كجلد سليم أو تطبيق عناية غير مخصصة يؤخر المسار السريري المعتمد.',
      ),
      correctiveTakeaway: localized(
        'Projection vers l’œil = voie muqueuse à part entière -> suivre la conduite validée de l’établissement et consulter sans retard.',
        'Eye splash = full mucosal exposure portal -> follow facility-validated protocol and consult promptly.',
        'الرشاش نحو العين = مسار مخاطي كامل ← اتباع البروتوكول المعتمد واستشارة المهني دون تأخير.',
      ),
      clinicalBoundary: localized(
        'N’énonce ni produit de rinçage spécifique ni durée chiffrée ; les modalités exactes appartiennent au protocole clinique validé.',
        'Prescribes neither a specific solution nor an exact rinse duration; facility-validated protocols govern treatment.',
        'لا يحدد مادة غسل معينة ولا مدة رقمية؛ إذ تعود التفاصيل للبروتوكول السريري المعتمد.',
      ),
      retryGuidance: localized(
        'Comparez les conséquences d’un report passif avec celles d’un repérage clair de la voie muqueuse.',
        'Compare delaying action with clearly identifying the mucosal exposure portal.',
        'قارن نتائج التأجيل السلبي بنتائج توصيف المسار المخاطي بوضوح.',
      ),
    },
    scenarioLabel: localized('Orientation immédiate fictive (fictive)', 'Fictional urgent route handover', 'توجيه فوري افتراضي'),
    branches: [{
      id: 'm201-scenario-branch',
      label: localized('Réaction face à la projection', 'Response to splash', 'التصرف أمام الرشاش'),
      outcomeText: localized('Comparer banalisation et orientation adaptée.', 'Compare dismissal vs appropriate route escalation.', 'قارن التهوين بالتوجيه السليم.'),
    }],
    initialBranchId: 'm201-scenario-branch',
    terminalBranchIds: ['m201-scenario-branch'],
    fictionalCase: true,
    initialNodeId: 'm201-scenario-start',
    nodes: [{
      id: 'm201-scenario-start',
      text: localized(
        'Une éclaboussure a atteint la région oculaire de Salma sans piqûre. Quelle décision respecte la séparation entre repérage factuel et protocole validé ?',
        'Fluid splashed near Salma’s eye with no needlestick involved. Which choice honors route recognition and validated care boundaries?',
        'أصاب رشاش سائل منطقة العين لدى سلمى من دون وخز إبرة. أي خيار يحترم تمييز المسار وحدود البروتوكول المعتمد؟',
      ),
      choices: [{
        id: 'm201-choice-delay-skin',
        text: localized(
          'Attendre la fin de garde puisqu’il n’y a eu aucune aiguille, ou improviser un produit cutané.',
          'Wait until shift end because no needle punctured skin, or apply skin antiseptic locally.',
          'الانتظار إلى نهاية النوبة لعدم وجود إبرة، أو استعمال مطهر جلدي ارتجالاً.',
        ),
        feedback: {
          rationale: localized(
            'La voie muqueuse est exposée indépendamment de toute piqûre, et un antiseptique cutané improvisé est hors cadre.',
            'Mucosal exposure occurs regardless of needle puncture, and improvising skin agents near the eye violates scope.',
            'التعرض المخاطي يتحقق دون الحاجة لوخز، واستعمال مطهر جلدي ارتجالياً أمر غير سليم.',
          ),
          correctiveTakeaway: localized(
            'Ne réduisez أبدًا les AES aux seules aiguilles et n’improvisiez pas d’agent chimique.',
            'Never equate AES exclusively with needles or improvise chemical agents.',
            'لا تحصر الحوادث في الإبر ولا ترتجل استعمال مواد مطهرة.',
          ),
          clinicalBoundary: localized(
            'Le soin exact des muqueuses relève des protocoles cliniques validés.',
            'Exact mucosal care awaits validated clinical policy.',
            'تفاصيل عناية الأغشية المخاطية محصورة بالبروتوكولات المعتمدة.',
          ),
        },
        nextNodeId: 'm201-scenario-delay-end',
      }, {
        id: 'm201-choice-escalate-mucosal',
        text: localized(
          'Identifier explicitement une projection muqueuse, suivre sans délai la conduite validée du service et solliciter l’évaluation médicale.',
          'Explicitly flag a mucosal exposure route, follow the unit’s validated immediate-response procedure, and seek prompt medical assessment.',
          'تحديد الحالة كتعرض لمسار مخاطي، واتباع الإجراء الفوري المعتمد بالقسم وطلب التقييم الطبي السريع.',
        ),
        feedback: {
          rationale: localized(
            'Salma distingue exactement la voie muqueuse sans se substituer ni au protocole approuvé ni au médecin référent.',
            'Salma accurately names the mucosal portal while relying on facility-approved care and referring-physician assessment.',
            'تميّز سلمى المسار المخاطي بدقة دون استبدال البروتوكول المعتمد أو الطبيب المرجعي.',
          ),
          correctiveTakeaway: localized(
            'Nommer la voie muqueuse oriente vers la réponse adaptée sans autodiagnostic.',
            'Naming the mucosal portal initiates proper validated care without self-prescription.',
            'تحديد المسار المخاطي يوجّه نحو المسار السليم دون وصف ذاتي.',
          ),
          clinicalBoundary: localized(
            'Respecte la séparation entre éducation aux voies d’exposition et décisions thérapeutiques réservées.',
            'Preserves the separation between route education and reserved treatment decisions.',
            'يحترم الفصل بين التثقيف حول المسارات والقرارات العلاجية المحصورة.',
          ),
        },
        nextNodeId: 'm201-scenario-safe-end',
      }],
    }, {
      id: 'm201-scenario-delay-end',
      text: localized('Banalisation d’une exposition muqueuse.', 'Overlooked mucosal exposure route.', 'إغفال مسار التعرض المخاطي.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Toute projection vers l’œil ou la bouche active la voie muqueuse : elle justifie le recours au protocole validé sans délai ni produit improvisé.',
          'Any splash toward eye or mouth involves the mucosal route and calls for validated procedures without delay or improvised products.',
          'أي رشاش نحو العين أو الفم يفعّل المسار المخاطي ويستوجب اتباع البروتوكول المعتمد دون تأخير أو ارتجال.',
        ),
      },
    }, {
      id: 'm201-scenario-safe-end',
      text: localized('Repérage fiable et relais professionnel enclenché.', 'Accurate portal recognition and proper escalation.', 'تحديد دقيق للمسار وتوجيه مهني سليم.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Vous avez nommé la voie muqueuse avec précision tout en respectant les limites cliniques sur les agents et durées non validés.',
          'You distinguished the mucosal route accurately while honoring clinical boundaries on unvalidated agents and rinse timings.',
          'ميّزت المسار المخاطي بدقة مع احترام الحدود السريرية الخاصة بالمطهرات والمدد غير المعتمدة.',
        ),
      },
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-exposure-route-boundary'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-skin-percutaneous-wash',
    type: 'mcq',
    prompt: localized(
      'Pour les piqûres, blessures ou contacts directs sur peau lésée, qu’établit exactement la p. 13 (§7.1) du Guide — et que laisse-t-elle hors de cette leçon ?',
      'For punctures, injuries, or direct contact on damaged skin, what does Guide p. 13 (§7.1) state — and what must not be invented beyond the text?',
      'في حالات الوخز أو الإصابة أو التلامس المباشر مع جلد متضرر، ما الذي ينص عليه الدليل ص 13 (§7.1) تحديداً وما الذي لا يجوز استنتاجه خارجه؟',
    ),
    instructions: localized(
      'Choisissez la réponse qui respecte exactement le texte vérifié et ses limites.',
      'Choose the answer that accurately preserves the verified wording and its scope boundaries.',
      'اختر الإجابة التي تحفظ النص الموثق وحدوده بدقة.',
    ),
    hint: localized(
      'Cherchez le seul geste explicitement nommé (« eau courante avec du savon ») et vérifiez s’il manque ou non un produit antiseptique ou une minuterie dans ce passage.',
      'Look for the sole cleansing wording explicitly named (“running water and soap”) and verify whether any antiseptic name or duration is given here.',
      'ابحث عن عبارة التنظيف الصريحة («الماء الجاري والصابون») وتثبت من غياب اسم مطهر أو مدة رقمية في هذا المقطع.',
    ),
    feedback: localized(
      'Le guide cite un nettoyage à l’eau courante avec du savon, sans fixer ici ni durée chiffrée ni nom d’antiseptique : connaître cette frontière évite d’improviser une consigne absente du texte.',
      'The guide cites cleaning with running water and soap without specifying a duration or antiseptic agent here; recognizing that boundary prevents inventing missing protocol steps.',
      'يذكر الدليل التنظيف بالماء الجاري والصابون دون تحديد مدة رقمية أو اسم مطهر هنا؛ ومعرفة هذا الحد تمنع ارتجال خطوات غير واردة في النص.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Identification fidèle du repère eau courante + savon tout en reconnaissant les lacunes en cours de validation.',
        'Accurately identifies running water and soap while distinguishing elements pending clinical validation.',
        'تحديد دقيق لعبارة الماء الجاري والصابون مع تمييز العناصر المنتظرة للمصادقة السريرية.',
      ),
      rationale: localized(
        'La page 13 (§7.1) mentionne le nettoyage à l’eau courante avec du savon pour les piqûres, blessures et peau lésée, et évoque ensuite rinçage, séchage et antiseptique sans préciser ni durée ni molécule.',
        'Page 13 (§7.1) states cleaning with running water and soap for punctures, wounds, and damaged skin, while agent choice and exact rinse timing remain unspecified here.',
        'تورد ص 13 (§7.1) التنظيف بالماء الجاري والصابون للوخز والجروح والجلد المتضرر، وتذكر لاحقاً الشطف والتجفيف والمطهر دون تحديد مدة أو نوع دواء.',
      ),
      distractorExplanation: localized(
        'Inventer une durée ou un antiseptique précis dépasse le texte ; confondre piqûre cutanée avec projection oculaire ou croire le geste autorisé à provoquer un saignement contredit le §7.1.',
        'Inventing a fixed minute count or specific antiseptic exceeds the source; confusing eye splashes or inducing bleeding contradicts §7.1.',
        'اختراع مدة أو اسم مطهر يتجاوز النص؛ والخلط مع رشاش العين أو إحداث النزف يخالفان §7.1.',
      ),
      correctiveTakeaway: localized(
        'À retenir : « eau courante avec du savon » = repère source vérifié ; durée et choix d’antiseptique = validation clinique distincte requise.',
        'Takeaway: “running water and soap” = verified source cue; duration and antiseptic selection = separate clinical validation required.',
        'الخلاصة: «الماء الجاري والصابون» إشارة مرجعية موثقة، بينما المدة واختيار المطهر رهن التحقق السريري.',
      ),
      clinicalBoundary: localized(
        'Cette activité vérifie la lecture du repère source et ses limites ; elle ne constitue pas un protocole complet ni une consigne autonome de soin.',
        'This activity tests source-scope awareness and boundaries; it does not deliver a complete or standalone care protocol.',
        'يتحقق هذا النشاط من حدود القراءة المرجعية؛ ولا يشكل بروتوكولاً سريرياً كاملاً أو مستقلاً.',
      ),
      retryGuidance: localized(
        'Revoir l’encadré explicatif et le point de vigilance : identifiez ce qui est cité versus ce qui reste non nommé.',
        'Review the explanation and caution card to separate what is cited from what remains unspecified.',
        'راجع نص الشرح ونقطة التنبيه للفصل بين ما ورد صراحة وما لم يُحدد بعد.',
      ),
    },
    options: [{
      id: 'skin-wash-running-water-soap',
      text: localized(
        'Il cite un nettoyage à l’eau courante avec du savon, sans préciser ni durée chiffrée ni nom d’antiseptique.',
        'It cites cleaning with running water and soap, specifying neither a fixed duration nor a named antiseptic agent.',
        'يذكر التنظيف بالماء الجاري والصابون، دون تحديد مدة رقمية أو تسمية مطهر معين.',
      ),
    }, {
      id: 'skin-wash-agent-and-duration',
      text: localized(
        'Il impose un antiseptique précis et une durée minutée fixe applicables à toutes les expositions.',
        'It prescribes one named antiseptic agent and a fixed minute duration for all exposures.',
        'يفرض مطهراً محدداً ومدة زمنية ثابتة لكل أنواع التعرض.',
      ),
    }, {
      id: 'skin-wash-induce-bleeding-first',
      text: localized(
        'Il recommande de faire saigner la piqûre avant de nettoyer à l’eau et au savon.',
        'It advises squeezing the puncture to make it bleed before washing with water and soap.',
        'يوصي بجعل موضع الوخز ينزف قبل الغسل بالماء والصابون.',
      ),
    }, {
      id: 'skin-wash-sufficient-for-eyes',
      text: localized(
        'Cette mention s’applique à l’identique pour rincer l’œil avec du savon.',
        'That exact wording directs washing the eye with soap as well.',
        'تنطبق العبارة نفسها لغسل العين بالصابون أيضاً.',
      ),
    }],
    correctOptionId: 'skin-wash-running-water-soap',
    optionFeedback: [{
      optionId: 'skin-wash-running-water-soap',
      explanation: localized(
        'Exact. La p. 13 (§7.1) énonce « nettoyage à l’eau courante avec du savon » tout en laissant molécule antiseptique et durée hors de ce passage.',
        'Correct. Page 13 (§7.1) names cleaning with running water and soap without adding an antiseptic product name or minute duration.',
        'صحيح. تنص ص 13 (§7.1) على التنظيف بالماء الجاري والصابون دون تحديد اسم مطهر أو مدة رقمية.',
      ),
    }, {
      optionId: 'skin-wash-agent-and-duration',
      explanation: localized(
        'La source ne nomme ni agent antiseptique précis ni durée chiffrée dans ce passage.',
        'The source names no specific antiseptic agent and states no duration in this passage.',
        'لا يسمي المصدر مطهراً محدداً ولا يذكر مدة في هذا المقطع.',
      ),
    }, {
      optionId: 'skin-wash-induce-bleeding-first',
      explanation: localized(
        'Faire saigner la lésion figure justement parmi les trois gestes explicitement proscrits à la page 13.',
        'Making the wound bleed is explicitly listed among the prohibited actions on page 13.',
        'جعل الجرح ينزف مذكور صراحة ضمن الأفعال الممنوعة في الصفحة 13.',
      ),
    }, {
      optionId: 'skin-wash-sufficient-for-eyes',
      explanation: localized(
        'Le repère porte sur piqûres, blessures et peau lésée, et ne propose pas l’usage de savon sur les muqueuses oculaires.',
        'This wording addresses punctures, wounds, and damaged skin—not eye mucosal irrigation.',
        'تخص العبارة الوخز والجروح والجلد المتضرر ولا تصف غسل العين بالصابون.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-skin-percutaneous-wash'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-skin-percutaneous-wash-scope-matching',
    type: 'matching',
    prompt: localized(
      'Classez chaque élément selon ce que le Guide établit pour les piqûres, blessures ou contacts directs sur peau lésée — et ce qui reste hors de ce passage.',
      'Classify each element according to what the Guide establishes for punctures, injuries or direct contact on damaged skin — and what stays outside this passage.',
      'صنّف كل عنصر وفق ما يثبته الدليل للوخز أو الإصابة أو التلامس المباشر مع جلد متضرر — وما يخرج عن هذا المقطع.',
    ),
    instructions: localized(
      'Associez chaque élément à son repère exact (un même repère peut s’appliquer plusieurs fois).',
      'Match each element to its exact cue (a cue may apply more than once).',
      'طابق كل عنصر بمعياره الدقيق (يمكن أن ينطبق المعيار نفسه أكثر من مرة).',
    ),
    hint: localized(
      'Repérez d’abord la situation (piqûre ou peau lésée versus œil/muqueuse), puis demandez-vous si le passage nomme une durée ou un antiseptique précis.',
      'First identify the situation (puncture or damaged skin versus eye/mucosa), then ask whether the passage names a duration or a specific antiseptic.',
      'حدّد أولاً الحالة (وخز أو جلد متضرر مقابل العين/المخاطية)، ثم اسأل هل يذكر المقطع مدة أو مطهراً محدداً.',
    ),
    feedback: localized(
      'Séparer ce qui est cité, ce qui reste non précisé et ce qui relève d’une autre voie évite d’étendre le repère au-delà du texte.',
      'Separating what is cited, what remains unspecified and what belongs to another route prevents extending the cue beyond the text.',
      'الفصل بين ما ورد وما لم يُحدد وما يخص مساراً آخر يمنع توسيع العبارة خارج النص.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Tri correct entre repère cité, élément non précisé et situation muqueuse hors passage.',
        'Accurately sorts the cited cue, unspecified elements and mucosal situations outside the passage.',
        'تصنيف دقيق بين العبارة الواردة والعناصر غير المحددة والحالات المخاطية خارج المقطع.',
      ),
      rationale: localized(
        'Le Guide (p. 13, §7.1) cite le nettoyage à l’eau courante avec du savon pour piqûres, blessures et peau lésée, sans nommer d’antiseptique ni de durée, et ce repère cutané ne décrit pas la voie muqueuse.',
        'The Guide (p. 13, §7.1) cites cleaning with running water and soap for punctures, injuries and damaged skin without naming an antiseptic or duration, and this skin cue does not describe the mucosal route.',
        'يذكر الدليل (ص 13، §7.1) التنظيف بالماء الجاري والصابون للوخز والجروح والجلد المتضرر دون تسمية مطهر أو مدة، ولا تصف عبارة الجلد هذه المسار المخاطي.',
      ),
      correctiveTakeaway: localized(
        'À retenir : piqûre/blessure/peau lésée = repère cité ; œil/muqueuse et durée/antiseptique = hors de ce passage.',
        'Takeaway: puncture/injury/damaged skin = cited cue; eye/mucosa and duration/antiseptic = outside this passage.',
        'الخلاصة: الوخز/الإصابة/الجلد المتضرر = العبارة الواردة؛ العين/المخاطية والمدة/المطهر = خارج هذا المقطع.',
      ),
      clinicalBoundary: localized(
        'Ce tri ne fixe ni durée de rinçage ni choix d’antiseptique ; ces éléments restent soumis au protocole clinique validé.',
        'This sorting fixes neither rinse duration nor antiseptic choice; these elements remain subject to the validated clinical protocol.',
        'لا يحدد هذا التصنيف مدة الشطف ولا نوع المطهر؛ ويظلان خاضعين للبروتوكول السريري المعتمد.',
      ),
      retryGuidance: localized(
        'Vérifiez chaque ligne : s’agit-il d’une piqûre ou d’une peau lésée, d’une projection oculaire, ou d’un paramètre non précisé ?',
        'Check each line: is it a puncture or damaged skin, an eye splash, or an unspecified parameter?',
        'تحقق من كل سطر: هل هو وخز أو جلد متضرر، أم رشاش عيني، أم معيار غير محدد؟',
      ),
    },
    pairingPolicy: 'right_reuse_allowed',
    leftItems: [{
      id: 'm202-left-puncture',
      text: localized('Piqûre au doigt par une aiguille lors d’un prélèvement.', 'Finger puncture from a needle during a blood draw.', 'وخز في الإصبع بإبرة أثناء سحب عينة.'),
    }, {
      id: 'm202-left-damaged-skin',
      text: localized('Une aide-soignante demande si une fissure ouverte de la main suit la même mention.', 'A nursing assistant asks whether an open hand fissure follows the same cue.', 'تسأل مساعدة التمريض هل يخضع شق مفتوح في اليد للعبارة نفسها.'),
    }, {
      id: 'm202-left-eye',
      text: localized('Projection près de l’œil pendant un soin : ce repère cutané s’applique-t-il ?', 'Splash near the eye during care: does this skin cue apply?', 'رشاش قرب العين أثناء الرعاية: هل تنطبق عبارة الجلد هذه؟'),
    }, {
      id: 'm202-left-duration',
      text: localized('Un collègue demande combien de minutes rincer : le passage donne-t-il un chiffre ?', 'A colleague asks how many minutes to rinse: does the passage give a number?', 'يسأل زميل كم دقيقة يستغرق الشطف: هل يذكر المقطع رقماً؟'),
    }],
    rightItems: [{
      id: 'm202-right-cited',
      text: localized('Repère cité par le Guide (eau courante et savon)', 'Cue cited by the Guide (running water and soap)', 'عبارة واردة في الدليل (الماء الجاري والصابون)'),
    }, {
      id: 'm202-right-mucosal',
      text: localized('Voie muqueuse : hors de ce passage', 'Mucosal route: outside this passage', 'المسار المخاطي: خارج هذا المقطع'),
    }, {
      id: 'm202-right-unspecified',
      text: localized('Élément non précisé dans ce passage', 'Element not specified in this passage', 'عنصر غير محدد في هذا المقطع'),
    }],
    correctPairs: [
      { leftId: 'm202-left-puncture', rightId: 'm202-right-cited' },
      { leftId: 'm202-left-damaged-skin', rightId: 'm202-right-cited' },
      { leftId: 'm202-left-eye', rightId: 'm202-right-mucosal' },
      { leftId: 'm202-left-duration', rightId: 'm202-right-unspecified' },
    ],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-skin-percutaneous-wash'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-prohibited-gestures',
    type: 'multi_select',
    prompt: localized(
      'Sous le coup du stress après une piqûre au doigt, quels gestes la page 13 (§7.1) du Guide national cite-t-elle explicitement comme étant à proscrire ?',
      'Under stress after a finger puncture, which actions does page 13 (§7.1) of the national Guide explicitly list as prohibited?',
      'تحت ضغط التوتر بعد وخز بالإصبع، ما الأفعال التي ينص الدليل الوطني في ص 13 (§7.1) صراحة على منعها؟',
    ),
    instructions: localized(
      'Sélectionnez exactement les trois éléments de la liste source.',
      'Select the exact three items named in the source list.',
      'اختر العناصر الثلاثة الواردة تحديداً في قائمة المصدر.',
    ),
    hint: localized(
      'Cherchez les trois manœuvres directes sur la lésion ou le membre citées mot pour mot au §7.1 (saignement provoqué, bouche, lien constrictif).',
      'Identify the three direct interventions on the wound or limb named in §7.1 (inducing bleeding, mouth contact, constricting band).',
      'ابحث عن التصرفات الثلاثة المباشرة على موضع الإصابة أو الطرف في §7.1 (إحداث النزف، الفم، الرباط العاصب).',
    ),
    feedback: localized(
      'Le guide cite exactement ces trois gestes. L’exercice ne fournit ni motif clinique ni conclusion sur des gestes non mentionnés.',
      'The guide names exactly these three actions. The exercise provides neither a clinical rationale nor conclusions about actions not mentioned.',
      'يذكر الدليل هذه الأفعال الثلاثة تحديداً. ولا يقدم التمرين تعليلاً سريرياً أو استنتاجات بشأن أفعال لم تُذكر.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Identification fidèle des trois gestes explicitement proscrits à la p. 13 §7.1.',
        'Accurate identification of the three actions explicitly prohibited on p. 13 §7.1.',
        'تحديد دقيق للأفعال الثلاثة الممنوعة صراحة في ص 13 §7.1.',
      ),
      rationale: localized(
        'Le Guide p. 13 §7.1 proscrit explicitement : faire saigner la lésion, sucer la lésion et mettre un garrot en amont ; il n’ajoute pas d’autre élément dans cette liste.',
        'Guide p. 13 §7.1 explicitly prohibits making the wound bleed, sucking the lesion, and placing a tourniquet above it; no extra item appears in that list.',
        'يمنع الدليل (ص 13 §7.1) صراحة جعل الجرح ينزف، ومصّ موضع الإصابة، ووضع عاصبة أعلى الموضع، ولا يضيف عنصراً رابعاً في تلك القائمة.',
      ),
      distractorExplanation: localized(
        'Interrompre calmement l’activité et solliciter l’orientation clinique validée constitue la posture prudente attendue, et ne figure pas parmi les gestes proscrits du §7.1.',
        'Calmly stopping the task and following validated guidance is safe practice—not one of the three prohibited §7.1 reflexes.',
        'التوقف بهدوء عن النشاط واتباع التوجيه المهني تصرف آمن وليس ضمن قائمة الأفعال الممنوعة في §7.1.',
      ),
      correctiveTakeaway: localized(
        'À retenir : ni faire saigner, ni sucer la lésion, ni poser un garrot en amont — sans étendre la liste hors source.',
        'Takeaway: do not make bleed, suck, or apply a tourniquet above—without extending beyond the cited list.',
        'الخلاصة: لا تجعل الجرح ينزف، ولا تمصّ الإصابة، ولا تضع عاصبة أعلى الموضع دون توسيع القائمة.',
      ),
      clinicalBoundary: localized(
        'L’exercice restitue une liste source et ne remplace ni un protocole complet (antiseptiques et durées en attente de validation) ni une évaluation clinique.',
        'The exercise recalls a source list and replaces neither a complete protocol (antiseptics and rinse timing pending validation) nor clinical evaluation.',
        'يعيد التمرين قائمة من المصدر ولا يحل محل بروتوكول كامل أو تقييم سريري.',
      ),
      retryGuidance: localized(
        'Vérifiez un par un les trois verbes d’action cités dans la section « Liste explicite du guide ».',
        'Check each action item against the three explicit items in the lesson’s “Guide’s explicit list” section.',
        'راجع الخيارات مقابل الأفعال الثلاثة الصريحة في قسم «القائمة الصريحة الواردة في الدليل».',
      ),
    },
    options: [{
      id: 'avoid-make-bleed',
      text: localized(
        'Faire saigner la lésion.',
        'Make the lesion bleed.',
        'جعل موضع الإصابة ينزف.',
      ),
    }, {
      id: 'avoid-suck-lesion',
      text: localized(
        'Sucer la lésion.',
        'Suck the lesion.',
        'مصّ موضع الإصابة.',
      ),
    }, {
      id: 'avoid-tourniquet',
      text: localized(
        'Mettre un garrot en amont de la lésion.',
        'Place a tourniquet above the lesion.',
        'وضع عاصبة أعلى موضع الإصابة.',
      ),
    }, {
      id: 'avoid-calm-pause-report',
      text: localized(
        'Interrompre le soin et demander un avis validé.',
        'Pause care and follow validated guidance.',
        'إيقاف الإجراء واتباع التوجيه المعتمد.',
      ),
    }],
    correctOptionIds: [
      'avoid-make-bleed',
      'avoid-suck-lesion',
      'avoid-tourniquet',
    ],
    minimumSelections: 3,
    maximumSelections: 3,
    optionFeedback: [{
      optionId: 'avoid-make-bleed',
      explanation: localized(
        'Le guide cite explicitement « Faire saigner ».',
        'The guide explicitly lists “make the wound bleed.”',
        'يذكر الدليل صراحة «جعل الجرح ينزف».',
      ),
    }, {
      optionId: 'avoid-suck-lesion',
      explanation: localized(
        'Le guide cite explicitement « Sucer la lésion ».',
        'The guide explicitly lists “suck the lesion.”',
        'يذكر الدليل صراحة «مصّ موضع الإصابة».',
      ),
    }, {
      optionId: 'avoid-tourniquet',
      explanation: localized(
        'Le guide cite explicitement le garrot en amont de la lésion.',
        'The guide explicitly lists a tourniquet above the lesion.',
        'يذكر الدليل صراحة وضع عاصبة أعلى موضع الإصابة.',
      ),
    }, {
      optionId: 'avoid-calm-pause-report',
      explanation: localized(
        'Interrompre calmement le geste en cours pour sécuriser et demander une orientation professionnelle est adapté et n’est pas proscrit.',
        'Calmly stopping to secure the workspace and seek facility-validated guidance is appropriate—not prohibited.',
        'التوقف الهادئ لتأمين العمل وطلب التوجيه المعتمد سلوك آمن وليس ضمن الممنوعات.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-prohibited-gestures'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-prohibited-gestures-scenario',
    type: 'scenario_branch',
    prompt: localized(
      'Situation fictive en salle de soins : juste après une petite piqûre au doigt, un étudiant affolé dit « Passe-moi un élastique pour serrer au-dessus ou fais saigner tout de suite ! ». Quelle posture adoptez-vous ?',
      'Fictional treatment-room scene: right after a minor finger prick, a panicked trainee says “Grab a band to tie above it or make it bleed quickly!” How do you respond?',
      'موقف افتراضي في قاعة العلاج: بعد وخز طفيف بالإصبع، يقول متدرب مرتبك «أعطني رباطاً لشده أعلى الإصبع أو أخرج الدم بسرعة!». كيف تتصرف؟',
    ),
    instructions: localized(
      'Explorez un choix puis vérifiez la limite de sécurité p. 13 §7.1.',
      'Explore a choice and verify the p. 13 §7.1 safety boundary.',
      'استكشف خياراً وتثبت من حدود السلامة في ص 13 §7.1.',
    ),
    hint: localized(
      'Écartez les trois gestes explicitement proscrits sans inventer de produit antiseptique ni de minuterie hors source.',
      'Reject the three explicitly prohibited reflexes calmly without inventing antiseptic names or unapproved timers.',
      'ارفض الأفعال الثلاثة الممنوعة بهدوء دون اختراع أسماء مطهرات أو مدد غير معتمدة.',
    ),
    feedback: localized(
      'Cette mise en situation non notée aide à résister à la panique de groupe tout en respectant les limites cliniques sur les soins exacts.',
      'This ungraded scenario builds calm resistance to group panic while respecting pending clinical protocol boundaries.',
      'يدرب هذا الموقف غير المقيّم على الثبات الهادئ أمام الارتباك الجماعي مع احترام الحدود السريرية المعلقة.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Refus calme des réflexes proscrits sous pression temporelle fictive.',
        'Calm rejection of prohibited reflexes under fictional ward stress.',
        'رفض هادئ للتصرفات الممنوعة تحت ضغط موقف افتراضي.',
      ),
      rationale: localized(
        'Poser un garrot en amont ou faire saigner contredit directement la page 13 §7.1 ; refuser ces gestes et s’en tenir aux protocoles cliniques validés protège contre une erreur immédiate.',
        'Applying a tourniquet above or making the wound bleed directly violates p. 13 §7.1; rejecting them avoids immediate error while awaiting full validated care pathways.',
        'وضع عاصبة أعلى الموضع أو جعل الجرح ينزف يخالف صراحة ص 13 §7.1؛ ورفضهما يمنع الخطأ الفوري.',
      ),
      correctiveTakeaway: localized(
        'Gardez la liste §7.1 intacte : ni garrot, ni saignement provoqué, ni succion — puis suivez la prise en charge clinique validée de la structure.',
        'Hold the §7.1 boundary firm: no tourniquet, no induced bleeding, no sucking—then follow validated facility care guidance.',
        'التزم بحدود §7.1: لا عاصبة، لا إحداث نزف، لا مصّ، ثم اتبع المسار السريري المعتمد.',
      ),
      clinicalBoundary: localized(
        'Scénario limité au rejet des trois gestes du §7.1 ; aucun antiseptique spécifique ni durée de lavage ou rinçage n’est prescrit ici.',
        'Scenario stays bounded to rejecting the three §7.1 actions; no specific antiseptic agent or rinse duration is prescribed.',
        'يقتصر السيناريو على تجنب الأفعال الثلاثة في §7.1 دون تحديد مطهر معين أو مدة غسل.',
      ),
      retryGuidance: localized(
        'Comparez chaque option au regard des trois gestes cités p. 13 §7.1.',
        'Check each choice against the three p. 13 §7.1 actions.',
        'قارن كل خيار بالأفعال الثلاثة المذكورة في ص 13 §7.1.',
      ),
    },
    scenarioLabel: localized('Réaction calme sous pression (fictive)', 'Calm response under fictional urgency', 'تصرف هادئ تحت الضغط (افتراضي)'),
    branches: [{
      id: 'm204-scenario-branch',
      label: localized('Réaction immédiate', 'Immediate stance', 'الموقف الفوري'),
      outcomeText: localized('Évaluer la conformité avec le §7.1.', 'Check adherence to §7.1.', 'التحقق من الموافقة مع §7.1.'),
    }],
    initialBranchId: 'm204-scenario-branch',
    terminalBranchIds: ['m204-scenario-branch'],
    fictionalCase: true,
    initialNodeId: 'm204-scenario-start',
    nodes: [{
      id: 'm204-scenario-start',
      text: localized(
        'Un étudiant paniqué propose un garrot en amont ou de faire saigner la piqûre. Que répondez-vous immédiatement ?',
        'A stressed trainee urges placing a band above the puncture or making it bleed. What is your immediate response?',
        'يقترح متدرب متوتر وضع رباط أعلى الإصابة أو جعل الوخز ينزف. ما استجابتك الفورية؟',
      ),
      choices: [{
        id: 'm204-choice-allow-reflex',
        text: localized(
          'Accepter de faire saigner légèrement puis poser un lien en amont pour « bloquer ».',
          'Induce minor bleeding and place a constricting band above to “block” it.',
          'الموافقة على إحداث نزف بسيط ثم وضع رباط أعلى الإصابة.',
        ),
        feedback: {
          rationale: localized(
            'Faire saigner la lésion et mettre un garrot en amont sont tous deux explicitement proscrits par le Guide national p. 13 §7.1.',
            'Making the wound bleed and placing a tourniquet above are both explicitly listed as prohibited in Guide p. 13 §7.1.',
            'كلا الفعلين (جعل الجرح ينزف ووضع عاصبة أعلى الموضع) ممنوع صراحة في الدليل ص 13 §7.1.',
          ),
          correctiveTakeaway: localized(
            'Ne أبدًا céder à ces deux réflexes sous l’effet du stress.',
            'Never yield to either of those stress reflexes.',
            'لا تستجب لهذين التصرفين أبداً تحت تأثير التوتر.',
          ),
          clinicalBoundary: localized(
            'Rappel strict de la liste p. 13 §7.1 sans ajout d’antiseptique ni de durée.',
            'Strict p. 13 §7.1 warning without specifying antiseptic agents or duration.',
            'تذكير صريح بقائمة ص 13 §7.1 دون إضافة مطهر أو مدة.',
          ),
        },
        nextNodeId: 'm204-scenario-unsafe-end',
      }, {
        id: 'm204-choice-calm-reject',
        text: localized(
          'Refuser calmement le garrot, le saignement provoqué et toute succion, sécuriser le soin et orienter vers le protocole clinique validé.',
          'Calmly refuse a tourniquet, induced bleeding, or sucking, make the workspace safe, and follow the facility’s validated clinical protocol.',
          'رفض العاصبة وإحداث النزف والمصّ بهدوء، وتأمين مكان العمل ثم اتباع البروتوكول السريري المعتمد.',
        ),
        feedback: {
          rationale: localized(
            'Vous écartez explicitement les trois gestes à proscrire cités p. 13 §7.1 sans improviser de consigne non validée.',
            'You clearly reject all three §7.1 prohibited actions without improvising unvalidated clinical steps.',
            'ترفض بوضوح الأفعال الثلاثة الممنوعة في §7.1 دون ارتجال خطوات غير معتمدة.',
          ),
          correctiveTakeaway: localized(
            'Refuser les trois gestes proscrits est la barrière de sécurité immédiate avant le recours médical.',
            'Rejecting all three prohibited maneuvers protects the injured hand prior to validated clinical care.',
            'تجنب الأفعال الثلاثة الممنوعة يشكّل حاجز الأمان الأول قبل التقييم السريري.',
          ),
          clinicalBoundary: localized(
            'Les modalités exactes de lavage, d’antisepsie et d’orientation médicale relèvent des protocoles cliniques validés.',
            'Exact washing, antiseptic selection, and medical referral follow validated institutional clinical protocols.',
            'تعود تفاصيل الغسل والتطهير والإحالة الطبية إلى البروتوكولات السريرية المعتمدة.',
          ),
        },
        nextNodeId: 'm204-scenario-safe-end',
      }],
    }, {
      id: 'm204-scenario-unsafe-end',
      text: localized('Risque d’appliquer des gestes explicitement proscrits.', 'Risk of performing explicitly prohibited gestures.', 'خطر تطبيق أفعال ممنوعة صراحة.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Sous stress, la liste p. 13 §7.1 sert justement de garde-fou : aucun saignement provoqué, aucune succion, aucun garrot en amont.',
          'Under urgency, p. 13 §7.1 acts as a clear guardrail: no induced bleeding, no sucking, and no tourniquet above the lesion.',
          'تعمل قائمة ص 13 §7.1 كحاجز أمان عند الارتباك: لا نزف مفتعل، لا مصّ، ولا عاصبة أعلى الإصابة.',
        ),
      },
    }, {
      id: 'm204-scenario-safe-end',
      text: localized('Posture calme conforme aux limites du §7.1.', 'Calm stance honoring §7.1 boundaries.', 'موقف هادئ يلتزم بحدود §7.1.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'En écartant les trois gestes proscrits sans ajouter de règle improvisée, vous préservez la sécurité en attendant la conduite médicale validée.',
          'Rejecting the three prohibited maneuvers without improvising keeps the response aligned with safety boundaries.',
          'برفض الأفعال الثلاثة الممنوعة دون ارتجال، تحافظ على السلامة لحين تطبيق البروتوكول الطبي المعتمد.',
        ),
      },
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-prohibited-gestures'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-prevention-system-safety',
    type: 'mcq',
    prompt: localized(
      'Dans une structure sanitaire, quel énoncé reprend fidèlement les deux repères de prévention cités par le Guide national ?',
      'In a health facility, which statement accurately captures the two prevention points cited in the national Guide?',
      'في المؤسسة الصحية، أي عبارة تنقل بدقة نقطتي الوقاية الواردتين في الدليل الوطني؟',
    ),
    instructions: localized('Choisissez une seule réponse.', 'Choose one answer.', 'اختر إجابة واحدة.'),
    hint: localized(
      'Reliez la dimension collective (plusieurs métiers cités p. 21) au recueil des circonstances (§8.4), sans inventer une règle d’établissement.',
      'Connect the multi-role collective dimension (p. 21) with knowing AES circumstances (§8.4), without inventing a facility-wide rule.',
      'اربط بين البعد الجماعي (مختلف المهن ص 21) ومعرفة ظروف الحادث (§8.4) دون اختراع قاعدة محلية.',
    ),
    feedback: localized(
      'Le Guide associe la prévention à la collaboration entre métiers et à la connaissance des circonstances; il ne décrit pas une procédure locale.',
      'The Guide links prevention with collaboration across roles and knowledge of circumstances; it does not describe a local procedure.',
      'يربط الدليل الوقاية بالتعاون بين المهن ومعرفة الظروف؛ ولا يصف إجراءً محلياً.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Identification des deux piliers non cliniques du Guide : collaboration pluriprofessionnelle et circonstances.',
        'Identifies both non-clinical pillars from the Guide: cross-role collaboration and circumstances.',
        'تحديد الركيزتين غير السريريتين في الدليل: التعاون بين المهن ومعرفة الظروف.',
      ),
      rationale: localized(
        'Le Guide énonce la collaboration entre plusieurs métiers (p. 21) et l’importance de connaître les circonstances d’une AES (p. 22, §8.4).',
        'The Guide states the need for collaboration among occupational groups (p. 21) and the importance of knowing AES circumstances (p. 22, §8.4).',
        'يذكر الدليل ضرورة التعاون بين المهن (ص 21) وأهمية معرفة ظروف حادثة التعرض للدم (ص 22، §8.4).',
      ),
      distractorExplanation: localized(
        'Réduire la prévention à la vigilance d’une seule personne ou conclure automatiquement à une cause unique dépasse les limites du Guide.',
        'Reducing prevention to individual vigilance alone or asserting a single proven cause goes beyond what the Guide supports.',
        'اختزال الوقاية في يقظة فرد واحد فقط أو الجزم بسبب وحيد يتجاوز ما يسنده الدليل.',
      ),
      correctiveTakeaway: localized(
        'À retenir : prévention partagée entre métiers + compréhension des circonstances pour prévenir une récidive.',
        'Takeaway: shared cross-role prevention + understanding circumstances to prevent recurrence.',
        'الخلاصة: وقاية مشتركة بين المهن + فهم الظروف لمنع التكرار.',
      ),
      retryGuidance: localized(
        'Vérifiez si l’énoncé mentionne les deux idées du Guide sans ajouter une cause ou une procédure.',
        'Check whether the statement includes both Guide points without adding a cause or procedure.',
        'تحقق مما إذا كانت العبارة تذكر نقطتي الدليل دون إضافة سبب أو إجراء.',
      ),
    },
    options: [{
      id: 'system-individual-only',
      text: localized(
        'La prévention repose uniquement sur la vigilance d’une personne.',
        'Prevention depends only on one person’s vigilance.',
        'تعتمد الوقاية على يقظة شخص واحد فقط.',
      ),
    }, {
      id: 'system-learning',
      text: localized(
        'La prévention nécessite la collaboration entre métiers; connaître les circonstances d’une AES est important pour prévenir une récidive.',
        'Prevention requires collaboration across occupational roles; knowing AES circumstances is important for preventing recurrence.',
        'تتطلب الوقاية التعاون بين المهن؛ ومعرفة ظروف حادثة التعرض للدم مهمة لمنع تكرارها.',
      ),
    }, {
      id: 'system-single-cause',
      text: localized(
        'Une fiche d’événement établit à elle seule une cause et la mesure locale à appliquer.',
        'An event record alone establishes a cause and the local measure to apply.',
        'يثبت سجل الحدث وحده السبب والتدبير المحلي الواجب تطبيقه.',
      ),
    }, {
      id: 'system-universal-procedure',
      text: localized(
        'Le Guide fixe une procédure unique pour chaque établissement.',
        'The Guide sets one procedure for every facility.',
        'يحدد الدليل إجراءً واحداً لكل مؤسسة.',
      ),
    }],
    correctOptionId: 'system-learning',
    optionFeedback: [{
      optionId: 'system-individual-only',
      explanation: localized(
        'Le Guide précise que la prévention nécessite aussi une collaboration entre différents métiers.',
        'The Guide states that prevention requires collaboration among different occupational groups.',
        'يذكر الدليل أن الوقاية تتطلب التعاون بين مختلف المهن.',
      ),
    }, {
      optionId: 'system-learning',
      explanation: localized(
        'Correct. Ces deux éléments correspondent aux repères du Guide, sans attribuer une cause précise.',
        'Correct. These two elements match the Guide’s points without assigning a specific cause.',
        'صحيح. يتوافق هذان العنصران مع ما يورده الدليل دون نسبة سبب محدد.',
      ),
    }, {
      optionId: 'system-single-cause',
      explanation: localized(
        'Le Guide souligne l’importance des circonstances, mais ce choix ajoute une cause et une mesure que la fiche ne prouve pas.',
        'The Guide emphasizes circumstances, but this choice adds a cause and measure that the record does not establish.',
        'يؤكد الدليل أهمية الظروف، لكن هذا الخيار يضيف سبباً وتدبيراً لا يثبتهما السجل.',
      ),
    }, {
      optionId: 'system-universal-procedure',
      explanation: localized(
        'Le passage cité ne fixe pas une procédure applicable à chaque établissement.',
        'The cited passage does not set a procedure for every facility.',
        'لا يحدد المقطع المذكور إجراءً ينطبق على كل مؤسسة.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-system-level-prevention'],
    status: 'draft',
    contentCategory: 'educational',
    review: {
      version: '1.2.1',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-prevention-role-collaboration-matching',
    type: 'matching',
    prompt: localized(
      'Associez chaque situation de service fictive au repère d’organisation du Guide (pp. 21–22) qui lui correspond.',
      'Match each fictional ward observation to the matching organizational prevention point from the Guide (pp. 21–22).',
      'اربط كل ملاحظة افتراضية في القسم بالمبدأ التنظيمي المناسب لها في الدليل (ص 21–22).',
    ),
    instructions: localized(
      'Associez chaque élément de gauche au repère correspondant.',
      'Pair each left item with its matching point.',
      'طابق كل عنصر على اليمين مع المبدأ الموافق له.',
    ),
    hint: localized(
      'Identifiez s’il s’agit du rôle partagé entre métiers, de la distinction entre acte initial et traitement du matériel, de la formation continue ou d’une limite de portée.',
      'Distinguish shared cross-role action, care-act vs material-handling circumstances, continuing training/reminders, and non-prescriptive scope limits.',
      'ميّز بين التعاون بين المهن، وتحديد نوع الفعل أو معالجة المعدات، والتكوين المستمر، وحدود عدم فرض إجراء محلي.',
    ),
    feedback: localized(
      'Ces associations relient des situations concrètes de service aux principes du Guide sans inventer de règle locale.',
      'These matches link realistic ward situations to Guide principles without inventing facility rules.',
      'تربط هذه المطابقات مواقف القسم الواقعية بمبادئ الدليل دون اختراع قواعد محلية.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Mise en correspondance des repères du Guide pp. 21–22 avec le travail collectif en service.',
        'Maps Guide pp. 21–22 principles onto collective ward practice.',
        'ربط مبادئ الدليل (ص 21–22) بعمل الفريق في القسم.',
      ),
      rationale: localized(
        'Le Guide cite explicitement la coordination entre administrateurs, surveillants, médecins, infirmiers et ouvriers de nettoyage, l’analyse de l’acte ou du tri du matériel, et la formation continue.',
        'The Guide explicitly cites coordination across administrators, supervisors, physicians, nurses, and cleaning staff, identifying the act or equipment handling stage, and continuing education.',
        'ينص الدليل صراحة على التنسيق بين الإداريين والمشرفين والأطباء والممرضين وأعوان التنظيف، وتحديد الفعل أو مرحلة معالجة المعدات، والتكوين المستمر.',
      ),
      correctiveTakeaway: localized(
        'Observer l’organisation (rôles, étape de travail, formation) éclaire la prévention sans transformer une hypothèse en certitude.',
        'Examining work organization (roles, work stage, training) informs prevention without turning hypotheses into certainty.',
        'فحص تنظيم العمل (الأدوار ومرحلة العمل والتكوين) يدعم الوقاية دون تحويل الفرضيات إلى أحكام قاطعة.',
      ),
      retryGuidance: localized(
        'Revoir l’encadré comparatif et la section explicative sur les pp. 21–22 pour vérifier chaque association.',
        'Revisit the comparison and Guide pp. 21–22 explanation to check each match.',
        'راجع جدول المقارنة وشرح الدليل (ص 21–22) للتثبت من كل مطابقة.',
      ),
    },
    pairingPolicy: 'one_to_one',
    leftItems: [{
      id: 'm5-left-roles',
      text: localized(
        'Relier soins infirmiers, encadrement, médecins, administration et agents de nettoyage.',
        'Connecting nurses, supervisors, physicians, administration, and cleaning staff.',
        'ربط الممرضين والمشرفين والأطباء والإدارة وأعوان التنظيف.',
      ),
    }, {
      id: 'm5-left-act-stage',
      text: localized(
        'Préciser si l’événement survient pendant le geste de soin ou lors de l’élimination du matériel.',
        'Specifying whether the incident occurred during a care act or equipment disposal.',
        'تحديد ما إذا وقع الحادث أثناء فعل الرعاية أم أثناء التخلص من المعدات.',
      ),
    }, {
      id: 'm5-left-training',
      text: localized(
        'Soutenir la formation continue et les affiches rappelant les gestes à risque.',
        'Supporting continuing training and posters recalling risky gestures.',
        'دعم التكوين المستمر والملصقات المذكّرة بالحركات المحفوفة بالمخاطر.',
      ),
    }, {
      id: 'm5-left-scope-limit',
      text: localized(
        'Éviter d’imposer un protocole local unique ou de désigner une cause sans preuve.',
        'Avoiding imposing a single facility SOP or assigning an unproven cause.',
        'تجنب فرض بروتوكول محلي موحد أو الجزم بسبب دون دليل.',
      ),
    }],
    rightItems: [{
      id: 'm5-right-collab',
      text: localized('Collaboration entre corps de métiers (p. 21)', 'Cross-role collaboration (p. 21)', 'التعاون بين مختلف المهن (ص 21)'),
    }, {
      id: 'm5-right-circumstances',
      text: localized('Connaissance des circonstances et de l’acte (§8.4)', 'Knowing circumstances and act stage (§8.4)', 'معرفة الظروف ومرحلة الفعل (§8.4)'),
    }, {
      id: 'm5-right-awareness',
      text: localized('Formation continue et sensibilisation (pp. 21–22)', 'Continuing education and posters (pp. 21–22)', 'التكوين المستمر والتوعية (ص 21–22)'),
    }, {
      id: 'm5-right-boundary',
      text: localized('Respect des limites de portée du Guide', 'Respecting Guide scope boundaries', 'احترام حدود نطاق الدليل'),
    }],
    correctPairs: [
      { leftId: 'm5-left-roles', rightId: 'm5-right-collab' },
      { leftId: 'm5-left-act-stage', rightId: 'm5-right-circumstances' },
      { leftId: 'm5-left-training', rightId: 'm5-right-awareness' },
      { leftId: 'm5-left-scope-limit', rightId: 'm5-right-boundary' },
    ],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-system-level-prevention'],
    status: 'draft',
    contentCategory: 'educational',
    review: {
      version: '1.2.1',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-prevention-system-safety-application',
    type: 'mcq',
    prompt: localized(
      'Mise en situation fictive : une note indique quand et pendant quelle activité un événement s’est produit, sans en préciser la cause. Quelle lecture respecte les limites du Guide?',
      'Fictional situation: a note gives when and during which activity an event occurred, but not its cause. Which interpretation respects the Guide’s limits?',
      'موقف افتراضي: يذكر سجل متى وأثناء أي نشاط وقع حدث ما، دون تحديد سببه. أي تفسير يراعي حدود الدليل؟',
    ),
    instructions: localized('Choisissez une seule réponse.', 'Choose one answer.', 'اختر إجابة واحدة.'),
    hint: localized(
      'Cherchez la lecture qui exploite les circonstances et la coordination d’équipe sans inventer ni coupable, ni matériel défaillant, ni règle locale.',
      'Look for the option that uses circumstances and team coordination without inventing personal blame, equipment fault, or local rules.',
      'ابحث عن القراءة التي تستند إلى الظروف والتنسيق الجماعي دون افتراض خطأ شخصي أو خلل معدة أو قاعدة محلية.',
    ),
    feedback: localized(
      'La note peut être examinée à la lumière des circonstances et de la collaboration entre métiers; elle ne prouve ni cause ni procédure locale.',
      'The note can be considered in light of its circumstances and collaboration across roles; it proves neither a cause nor a local procedure.',
      'يمكن النظر في السجل في ضوء الظروف والتعاون بين المهن؛ لكنه لا يثبت سبباً ولا إجراءً محلياً.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Application prudente de l’analyse de circonstances sans sur-interprétation.',
        'Prudent interpretation of event circumstances without overclaiming.',
        'تطبيق متزن لقراءة الظروف دون استنتاجات غير مثبتة.',
      ),
      rationale: localized(
        'Le Guide relie la connaissance des circonstances à la prévention d’une récidive, sans établir la cause de cette mise en situation fictive.',
        'The Guide relates knowledge of circumstances to preventing recurrence, without establishing the cause in this fictional situation.',
        'يربط الدليل معرفة الظروف بمنع تكرار الحوادث، لكنه لا يثبت سبب هذا الموقف الافتراضي.',
      ),
      distractorExplanation: localized(
        'Attribuer l’incident à un manque de vigilance, accuser un équipement précis ou décréter une procédure locale ajoute des éléments absents de la note.',
        'Blaming a worker’s vigilance, blaming specific equipment, or imposing a local SOP adds unsupported assumptions to the note.',
        'اتهام يقظة العامل أو إلقاء اللوم على معدة محددة أو فرض إجراء محلي يضيف عناصر لا يحتويها السجل.',
      ),
      correctiveTakeaway: localized(
        'À retenir : examiner les circonstances décrites et mobiliser les métiers concernés, sans conclure au-delà des faits.',
        'Takeaway: examine described circumstances and involve relevant roles without concluding beyond facts.',
        'الخلاصة: دراسة الظروف الموصوفة وإشراك المهن المعنية دون استنتاج يتجاوز المعطيات.',
      ),
      retryGuidance: localized(
        'Choisissez ce que le texte permet de dire; ne complétez pas la note par une cause ou une règle locale.',
        'Choose what the text supports; do not add a cause or local rule to the note.',
        'اختر ما يسنده النص؛ ولا تضف إلى السجل سبباً أو قاعدة محلية.',
      ),
    },
    options: [{
      id: 'system-application-bounded',
      text: localized(
        'Examiner les circonstances décrites et considérer la collaboration entre métiers, sans déduire une cause ou une règle locale absente.',
        'Examine the described circumstances and consider collaboration across roles; do not infer an unstated cause or local rule.',
        'فحص الظروف الموصوفة والنظر في التعاون بين المهن؛ وعدم استنتاج سبب أو قاعدة محلية غير مذكورة.',
      ),
    }, {
      id: 'system-application-individual',
      text: localized(
        'Conclure que la personne a manqué de vigilance.',
        'Conclude that the person lacked vigilance.',
        'استنتاج أن الشخص لم يكن يقظاً.',
      ),
    }, {
      id: 'system-application-equipment',
      text: localized(
        'Conclure qu’un équipement précis a causé l’événement.',
        'Conclude that a specific piece of equipment caused the event.',
        'استنتاج أن معدة محددة تسببت في الحدث.',
      ),
    }, {
      id: 'system-application-local-rule',
      text: localized(
        'Imposer une nouvelle procédure à l’établissement.',
        'Require the facility to adopt a new procedure.',
        'فرض إجراء جديد على المؤسسة.',
      ),
    }],
    correctOptionId: 'system-application-bounded',
    optionFeedback: [{
      optionId: 'system-application-bounded',
      explanation: localized(
        'Correct. Le Guide soutient l’attention portée aux circonstances et à la collaboration; la vignette n’ajoute aucune preuve de cause.',
        'Correct. The Guide supports attention to circumstances and collaboration; the vignette adds no evidence of cause.',
        'صحيح. يدعم الدليل الاهتمام بالظروف والتعاون؛ ولا يقدم الموقف دليلاً إضافياً على السبب.',
      ),
    }, {
      optionId: 'system-application-individual',
      explanation: localized(
        'La note ne décrit pas le comportement de la personne et ne permet pas cette conclusion.',
        'The note does not describe the person’s behaviour and does not support this conclusion.',
        'لا يصف السجل سلوك الشخص ولا يسند هذا الاستنتاج.',
      ),
    }, {
      optionId: 'system-application-equipment',
      explanation: localized(
        'La note mentionne une activité, mais n’identifie aucun équipement comme cause.',
        'The note mentions an activity but does not identify any equipment as the cause.',
        'يذكر السجل نشاطاً، لكنه لا يحدد أي معدة بوصفها السبب.',
      ),
    }, {
      optionId: 'system-application-local-rule',
      explanation: localized(
        'Le Guide cité ne définit pas la procédure propre à un établissement.',
        'The cited Guide does not define a facility-specific procedure.',
        'لا يحدد الدليل المذكور إجراءً خاصاً بمؤسسة بعينها.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-system-level-prevention'],
    status: 'draft',
    contentCategory: 'educational',
    review: {
      version: '1.2.1',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-prevention-system-safety-scenario',
    type: 'scenario_branch',
    prompt: localized(
      'Sami anime une courte relève fictive après deux incidents rapprochés lors du rangement des plateaux. Comment conduit-il l’échange en deux étapes selon les repères du Guide (pp. 21–22) ?',
      'Sami leads a short fictional ward debrief after two close tray-clearing incidents. How does he guide the two-step team review under Guide boundaries (pp. 21–22)?',
      'يدير سامي نقاشاً قصيراً افتراضياً بعد حادثتين متقاربتين أثناء إزالة الصواني. كيف يوجّه النقاش في مرحلتين وفق حدود الدليل (ص 21–22)؟',
    ),
    instructions: localized(
      'Explorez un choix et poursuivez le raisonnement collectif jusqu’au bilan.',
      'Explore a choice and follow the team reasoning to the final debrief.',
      'استكشف خياراً وتابع التفكير الجماعي حتى الخلاصة الختامية.',
    ),
    hint: localized(
      'Étape 1 : réunir les métiers autour des circonstances ; Étape 2 : distinguer l’étape survenue (§8.4) sans inventer de cause ni de règle imposée.',
      'Step 1: unite relevant roles around circumstances; Step 2: distinguish the work stage (§8.4) without inventing causes or unilateral mandates.',
      'المرحلة 1: إشراك المهن المعنية حول الظروف؛ المرحلة 2: تحديد مرحلة العمل (§8.4) دون اختراع سبب أو قاعدة مفروضة.',
    ),
    feedback: localized(
      'Cette exploration non notée met en scène la prévention organisationnelle en deux temps sans édicter de politique hospitalière locale.',
      'This ungraded two-step scenario illustrates organizational prevention without prescribing a local hospital policy.',
      'يوضح هذا السيناريو غير المقيّم الوقاية التنظيمية في مرحلتين دون سن سياسة مستشفى محلية.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Exploration des postures de prévention collective en deux décisions successives.',
        'Explores collective prevention stances across two linked team decisions.',
        'استكشاف مواقف الوقاية الجماعية عبر قرارين متتابعين في الفريق.',
      ),
      rationale: localized(
        'La collaboration entre métiers (p. 21) et l’analyse factuelle de l’étape survenue (§8.4) préparent les ajustements coordonnés sans blâme ni décret improvisé.',
        'Cross-role collaboration (p. 21) and factual stage review (§8.4) enable coordinated adjustments without personal blame or improvised mandates.',
        'يجمع التعاون بين المهن (ص 21) وفحص مرحلة العمل (§8.4) بين التنسيق وتجنب اللوم أو القواعد المرتجلة.',
      ),
      correctiveTakeaway: localized(
        'Ne confondez pas prévention collective (acteurs + circonstances §8.4) avec sanction individuelle ou procédure inventée.',
        'Do not confuse collective prevention (roles + circumstances §8.4) with individual blame or invented SOPs.',
        'لا تخلط بين الوقاية الجماعية (الأدوار + الظروف §8.4) وبين اللوم الفردي أو القواعد المفروضة.',
      ),
      retryGuidance: localized(
        'Testez les autres branches pour comparer une réaction centrée sur l’individu, une règle improvisée et une démarche étayée par le Guide.',
        'Try other paths to contrast individual blame, improvised rules, and Guide-grounded coordination.',
        'جرّب المسارات الأخرى للمقارنة بين اللوم الفردي والقواعد المرتجلة والتنسيق المسند بالدليل.',
      ),
    },
    scenarioLabel: localized('Briefing collectif fictif (non clinique)', 'Fictional team debrief (non-clinical)', 'نقاش جماعي افتراضي (غير سريري)'),
    branches: [{
      id: 'm5-scenario-branch',
      label: localized('Orientation d’équipe', 'Team debrief path', 'توجه الفريق'),
      outcomeText: localized('Comparer le choix aux repères du Guide pp. 21–22.', 'Compare the path to Guide pp. 21–22.', 'قارن التوجه بمبادئ الدليل ص 21–22.'),
    }],
    initialBranchId: 'm5-scenario-branch',
    terminalBranchIds: ['m5-scenario-branch'],
    fictionalCase: true,
    initialNodeId: 'm5-scenario-start',
    nodes: [{
      id: 'm5-scenario-start',
      text: localized(
        'Étape 1 — Deux notes fictives mentionnent seulement la fin de tournée et le débarrassage des plateaux. Comment Sami ouvre-t-il la discussion ?',
        'Step 1 — Both fictional notes mention only end-of-round timing and tray clearing. How does Sami open the discussion?',
        'المرحلة 1 — تذكر الملاحظتان الافتراضيتان توقيت نهاية الجولة وإزالة الصواني فقط. كيف يفتتح سامي النقاش؟',
      ),
      choices: [{
        id: 'm5-choice-blame',
        text: localized(
          'Rappeler simplement aux deux soignants d’être plus vigilants la prochaine fois.',
          'Simply remind the two workers to stay more vigilant next time.',
          'الاكتفاء بتذكير العاملين بأن يكونا أكثر انتباهاً في المرة القادمة.',
        ),
        feedback: {
          rationale: localized(
            'Limiter le retour à la vigilance individuelle laisse de côté la collaboration entre métiers et l’étude des circonstances.',
            'Limiting feedback to individual vigilance overlooks cross-role collaboration and circumstance review.',
            'الوقوف عند اليقظة الفردية يغفل التعاون بين المهن ودراسة الظروف.',
          ),
          correctiveTakeaway: localized(
            'Le Guide (p. 22) insiste sur l’étape de traitement du matériel et la prévention partagée.',
            'Guide p. 22 emphasizes looking at the equipment-handling stage and shared prevention.',
            'يؤكد الدليل (ص 22) مرحلة معالجة المعدات والوقاية المشتركة.',
          ),
        },
        nextNodeId: 'm5-scenario-blame-end',
      }, {
        id: 'm5-choice-collaborative',
        text: localized(
          'Réunir les infirmiers, le surveillant et les agents d’hygiène pour examiner ensemble les circonstances décrites.',
          'Bring together nurses, supervisor, and cleaning staff to jointly examine the described circumstances.',
          'جمع الممرضين والمشرف وأعوان النظافة لمراجعة الظروف الموصوفة معاً.',
        ),
        feedback: {
          rationale: localized(
            'Cette ouverture mobilise les corps de métiers pertinents cités page 21 au lieu d’isoler une personne.',
            'This opening engages relevant occupational roles cited on page 21 rather than isolating one individual.',
            'تُشرك هذه البداية المهن المعنية المذكورة في ص 21 بدلاً من عزل شخص واحد.',
          ),
          correctiveTakeaway: localized(
            'Bon point de départ : il faut maintenant exploiter §8.4 sans dépasser ce que les notes prouvent.',
            'Strong start — next, apply §8.4 without going beyond what the notes establish.',
            'بداية سليمة — والخطوة التالية هي تطبيق §8.4 دون تجاوز ما تثبته الملاحظات.',
          ),
        },
        nextNodeId: 'm5-scenario-step2-circumstances',
      }, {
        id: 'm5-choice-unverified-decree',
        text: localized(
          'Rédiger une nouvelle règle obligatoire unilatérale valable pour tout l’hôpital.',
          'Issue a new unilateral mandatory rule for the entire hospital.',
          'إصدار قاعدة إلزامية أحادية جديدة تطبق على كامل المستشفى.',
        ),
        feedback: {
          rationale: localized(
            'Un point d’équipe pédagogique ou une note de circonstances n’habilite pas à fixer seul une procédure institutionnelle.',
            'Neither a learning debrief nor an event note grants authority to mandate facility-wide policy alone.',
            'لا يخول نقاش الفريق أو وصف الظروف فرض إجراء مؤسسي عام بشكل منفرد.',
          ),
          correctiveTakeaway: localized(
            'La collaboration décrite p. 21 passe par la concertation entre corps de métiers et responsables habilités.',
            'Collaboration described on p. 21 involves coordinated roles and authorized facility governance.',
            'التعاون الموصوف في ص 21 يقوم على التنسيق بين المهن والمسؤولين المخوّلين.',
          ),
        },
        nextNodeId: 'm5-scenario-decree-end',
      }],
    }, {
      id: 'm5-scenario-step2-circumstances',
      text: localized(
        'Étape 2 — Les métiers présents relèvent que les deux notes concernent le traitement du matériel en fin de tournée, sans désigner de faute ni de défaut prouvé. Quelle suite respecte le Guide ?',
        'Step 2 — The gathered roles note both reports happened during end-of-round equipment handling, with no proven fault or defect. What next step respects the Guide?',
        'المرحلة 2 — لاحظت المهن المشاركة أن الحادثتين وقعتا أثناء معالجة المعدات نهاية الجولة دون ثبوت خطأ أو خلل محدد. ما الخطوة التي تحترم الدليل؟',
      ),
      choices: [{
        id: 'm5-step2-circumstance-log',
        text: localized(
          'Croiser les circonstances (étape de travail, encombrement, besoins d’organisation et formation continue) avec l’encadrement et les services concernés.',
          'Share the work-stage circumstances, workspace setup needs, and continuing-training reminders across supervisors and relevant hospital teams.',
          'مشاركة ظروف مرحلة العمل واحتياجات التنظيم والتكوين المستمر مع المشرفين والمصالح المعنية.',
        ),
        feedback: {
          rationale: localized(
            'Cette décision respecte §8.4 (acte/traitement du matériel) et la coordination pluriprofessionnelle + formation continue (p. 21).',
            'This respects §8.4 (act/equipment stage) alongside cross-role coordination and continuing education (p. 21).',
            'يحترم هذا الخيار §8.4 (مرحلة الفعل/المعدات) والتنسيق بين المهن والتكوين المستمر (ص 21).',
          ),
          correctiveTakeaway: localized(
            'Vous associez circonstances objectives, dialogue entre métiers et prévention durable sans affirmer de cause invérifiée.',
            'This pairs objective circumstances, interprofessional coordination, and continuing education without unproven claims.',
            'يجمع ذلك بين الظروف الموضوعية والحوار بين المهن والوقاية دون ادعاءات غير مثبتة.',
          ),
        },
        nextNodeId: 'm5-scenario-collab-end',
      }, {
        id: 'm5-step2-cause-jump',
        text: localized(
          'Inscrire dans le compte rendu qu’un agent précis a commis une faute par fatigue.',
          'Record in the minutes that a specific worker erred from fatigue.',
          'تدوين أن عوناً محدداً ارتكب خطأ بسبب التعب.',
        ),
        feedback: {
          rationale: localized(
            'Rien dans les notes n’établit ni faute individuelle ni fatigue ; cela déforme le recueil des circonstances.',
            'Nothing in the notes establishes individual fault or fatigue; guessing distorts circumstance tracking.',
            'لا يوجد في الملاحظات ما يثبت خطأً فردياً أو تعباً؛ وهذا يشوّه قراءة الظروف.',
          ),
          correctiveTakeaway: localized(
            'Séparez toujours les circonstances observées (moment, étape) des hypothèses non vérifiées.',
            'Keep observed circumstances (timing, work stage) separate from unproven guesses.',
            'افصل دائماً الظروف الملاحظة (التوقيت ومرحلة العمل) عن الفرضيات غير المثبتة.',
          ),
        },
        nextNodeId: 'm5-scenario-blame-end',
      }, {
        id: 'm5-step2-blanket-ban',
        text: localized(
          'Édicter sur-le-champ une nouvelle directive obligatoire sans validation de l’établissement.',
          'Declare a mandatory hospital-wide directive immediately without institutional validation.',
          'إصدار تعليمة إلزامية شاملة فوراً دون مصادقة المؤسسة.',
        ),
        feedback: {
          rationale: localized(
            'Les procédures officielles dépendent des instances habilitées et de la concertation entre corps de métiers.',
            'Official procedures depend on authorized governance and coordinated roles rather than unilateral decrees.',
            'تعود الإجراءات الرسمية للجهات المخولة والتنسيق بين المهن لا للقرارات الفردية.',
          ),
          correctiveTakeaway: localized(
            'Les repères du Guide orientent l’analyse collective sans remplacer les circuits décisionnels approuvés.',
            'Guide points inform collective analysis without replacing approved governance pathways.',
            'توجّه مبادئ الدليل التحليل الجماعي دون الحلول محل مسارات القرار المعتمدة.',
          ),
        },
        nextNodeId: 'm5-scenario-decree-end',
      }],
    }, {
      id: 'm5-scenario-blame-end',
      text: localized('Orientation centrée uniquement sur l’individu.', 'Individual-only focus.', 'توجه يقتصر على الفرد.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Pensez à élargir le regard aux métiers impliqués et aux conditions concrètes du traitement du matériel.',
          'Remember to widen the lens to involved roles and concrete conditions during equipment handling.',
          'تذكّر توسيع النظر ليشمل المهن المعنية وظروف معالجة المعدات الفعلية.',
        ),
      },
    }, {
      id: 'm5-scenario-collab-end',
      text: localized('Orientation collaborative fidèle aux repères du Guide.', 'Collaborative focus aligned with the Guide.', 'توجه تعاوني مطابق لإرشادات الدليل.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Cette posture relie connaissance des circonstances (§8.4), coordination pluriprofessionnelle et formation continue sans inventer de règle locale.',
          'This stance links knowledge of circumstances (§8.4), cross-role coordination, and continuing education without inventing local rules.',
          'يجمع هذا الموقف معرفة الظروف (§8.4) والتنسيق بين المهن والتكوين المستمر دون اختراع قواعد محلية.',
        ),
      },
    }, {
      id: 'm5-scenario-decree-end',
      text: localized('Orientation dépassant le mandat de la leçon.', 'Decision exceeding scope boundaries.', 'توجه يتجاوز حدود صلاحيات الدرس.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'La prévention collective repose sur la coordination entre métiers habilités, pas sur une règle improvisée.',
          'Collective prevention relies on coordination across authorized roles, not improvised rules.',
          'تعتمد الوقاية الجماعية على التنسيق بين المهن المخوّلة لا على قواعد مرتجلة.',
        ),
      },
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-system-level-prevention'],
    status: 'draft',
    contentCategory: 'educational',
    review: {
      version: '1.2.1',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-professional-consultation-boundary',
    type: 'mcq',
    prompt: localized(
      'Après un prélèvement avec contact accidentel, une infirmière note les « 5 repères + 1 vérité ». Pourquoi ces faits ne suffisent-ils pas à se passer d’une consultation auprès du médecin référent ?',
      'After an unintended blood contact, a nurse writes down the “5 cues + 1 truth.” Why can these factual notes not replace clinical evaluation by the referring physician?',
      'بعد تلامس غير مقصود أثناء عينة دم، سجّلت ممرضة «5 معطيات + ما هو مجهول». لماذا لا تغني هذه المعطيات الواقعية عن الاستشارة لدى الطبيب المرجعي؟',
    ),
    instructions: localized('Choisissez une seule réponse.', 'Choose one answer.', 'اختر إجابة واحدة.'),
    hint: localized(
      'Séparez la préparation factuelle par le soignant de l’évaluation autorisée du risque source/victime et des prescriptions (§7.3).',
      'Separate exposed-nurse factual prep from authorized source/victim inquiry, risk evaluation, and prescriptions (§7.3).',
      'افصل بين التحضير الواقعي للممرض وبين جمع معطيات المصدر وتقييم الخطر والوصفات الحصرية للطبيب المرجعي (§7.3).',
    ),
    feedback: localized(
      'Préparer les faits accélère l’anamnèse, tandis que l’évaluation du risque infectieux, l’information source autorisée et toute prescription relèvent du médecin référent.',
      'Factual handover notes speed the consultation, whereas infection-risk evaluation, authorized source inquiry, and prescriptions belong solely to the referring physician.',
      'يسرّع تحضير الوقائع الاستشارة، بينما يعود تقييم خطر العدوى ومعطيات المصدر والوصفات حصراً للطبيب المرجعي.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Distinction claire entre préparation factuelle (« 5 repères + 1 vérité ») et évaluation médicale référente (§7.3).',
        'Separates nurse factual prep (“5 cues + 1 truth”) from referring-physician clinical decisions (§7.3).',
        'فصل واضح بين التحضير الواقعي للمعطيات وتقييم الطبيب المرجعي (§7.3).',
      ),
      clinicalBoundary: localized(
        'Cette activité ne pose aucune urgence chiffrée universelle, aucun circuit local ni aucun traitement ; ces éléments relèvent de la validation clinique et des procédures approuvées.',
        'This activity sets no universal timing threshold, local phone directory, or treatment regimen; those belong to validated clinical procedures.',
        'لا يحدد هذا النشاط مهلة رقمية موحدة ولا مساراً محلياً ولا علاجاً؛ فهذه العناصر تخضع للبروتوكولات والاعتماد السريري.',
      ),
      rationale: localized(
        'Les faits (« 5 repères + 1 vérité ») éclairent le clinicien ; l’analyse du risque source/victime et les prescriptions relèvent du médecin référent (§7.3).',
        'Factual cues inform the consultation, while authorized source/victim assessment and prescriptions belong to the referring physician (§7.3).',
        'توفر المعطيات الواقعية خلفية للاستشارة، بينما التقييم السريري ووصف الفحوصات والوقاية من اختصاص الطبيب المرجعي (§7.3).',
      ),
      distractorExplanation: localized(
        'Croire qu’un récit bien rédigé établit seul l’état clinique, ouvrir soi-même le dossier source ou reporter la consultation sans évaluation contrevient au §7.3 et à la confidentialité.',
        'Assuming written cues diagnose status alone, browsing source charts directly, or delaying consultation unchecked violates §7.3 and confidentiality.',
        'الاعتقاد بأن الوصف يغني عن الاستشارة، أو فتح ملف المصدر ذاتياً، أو تأجيل الاستشارة يخالف §7.3 والسرية.',
      ),
      correctiveTakeaway: localized(
        'À retenir : préparer les 5 repères + inconnues aide la consultation — sans auto-diagnostic ni lecture autonome du dossier source.',
        'Takeaway: preparing 5 cues + explicit unknowns supports consultation—never self-assessment or unapproved chart review.',
        'الخلاصة: إعداد 5 معطيات + ما هو مجهول يخدم الاستشارة دون تشخيص ذاتي أو فتح ملف المريض المصدر.',
      ),
      retryGuidance: localized(
        'Comparez les responsabilités décrites au §7.3 dans le tableau comparatif de la leçon.',
        'Compare §7.3 referring-physician duties against nurse prep in the lesson table.',
        'قارن مهام الطبيب المرجعي (§7.3) بتحضير الممرض في جدول الدرس.',
      ),
    },
    options: [{
      id: 'consult-notes-sufficient',
      text: localized(
        'Parce qu’un récit précis suffit déjà à déterminer seul s’il existe un risque infectieux.',
        'Because accurate notes already determine infection risk independently without a physician.',
        'لأن الملاحظات الدقيقة تكفي وحدها لتحديد خطر العدوى دون طبيب.',
      ),
    }, {
      id: 'consult-physician-exclusive-role',
      text: localized(
        'Parce que seul le médecin référent évalue le risque, recueille les données autorisées et prescrit.',
        'Because only the referring physician assesses risk, accesses authorized data, and prescribes.',
        'لأن الطبيب المرجعي وحده يقيّم الخطر ويجمع معطيات المصدر المخوّلة ويصف.',
      ),
    }, {
      id: 'consult-open-source-chart',
      text: localized(
        'Parce qu’il suffit de consulter soi-même le dossier source au poste de soins pour conclure.',
        'Because reviewing the source patient chart yourself at the nursing station settles the risk.',
        'لأنه يكفي فتح ملف المريض المصدر ذاتياً في المكتب للحسم دون استشارة.',
      ),
    }, {
      id: 'consult-wait-for-symptoms',
      text: localized(
        'Parce qu’une consultation médicale ne devient utile qu’à l’apparition de symptômes cliniques.',
        'Because a medical consultation is only useful after clinical symptoms actually appear.',
        'لأن الاستشارة الطبية تصبح مفيدة فقط عند ظهور أعراض سريرية واضحة.',
      ),
    }],
    correctOptionId: 'consult-physician-exclusive-role',
    optionFeedback: [{
      optionId: 'consult-notes-sufficient',
      explanation: localized(
        'Décrire les circonstances structure le relais mais ne pose أبدًا d’évaluation clinique ni d’indication de bilan.',
        'Factual handover prepares assessment—it never performs risk evaluation or prescribes initial testing.',
        'وصف الظروف يهيئ الإحالة ولا يقوم بتقييم سريري أو وصف فحوصات.',
      ),
    }, {
      optionId: 'consult-physician-exclusive-role',
      explanation: localized(
        'Exact. Le Guide §7.3 distingue l’information factuelle préparée par l’agent et la prérogative médicale exclusive d’évaluation et de prescription.',
        'Correct. Guide §7.3 separates nurse factual prep from exclusive referring-physician evaluation and prescribing.',
        'صحيح. يفصل الدليل §7.3 بين المعطيات الواقعية وصلاحية الطبيب المرجعي الحصرية في التقييم والوصف.',
      ),
    }, {
      optionId: 'consult-open-source-chart',
      explanation: localized(
        'L’accès aux résultats du patient source passe exclusivement par le recueil autorisé du médecin référent, dans le respect du secret médical.',
        'Source-patient data inquiry belongs strictly to authorized physician channels under confidentiality rules.',
        'الاطلاع على نتائج المصدر يتم حصراً عبر القنوات المخولة للطبيب المرجعي احتراماً للسرية الطبية.',
      ),
    }, {
      optionId: 'consult-wait-for-symptoms',
      explanation: localized(
        'Attendre d’éventuels symptômes ferait manquer l’évaluation précoce post-exposition.',
        'Waiting for symptoms compromises timely post-exposure evaluation.',
        'انتظار الأعراض يفوّت فرصة التقييم المبكر بعد التعرض.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-professional-consultation-boundary'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-m301-role-separation-matching',
    type: 'matching',
    prompt: localized(
      'Reliez chaque action après AES à son cadre exact selon le Guide national (§§7.2–7.3) et la confidentialité.',
      'Match each post-exposure action to its proper role boundary under the national Guide (§§7.2–7.3) and confidentiality rules.',
      'اربط كل إجراء بعد التعرض بإطاره الصحيح وفق الدليل الوطني (§§7.2–7.3) وقواعد السرية.',
    ),
    instructions: localized(
      'Associez chaque action à gauche à sa responsabilité à droite.',
      'Pair each left action with its corresponding responsibility on the right.',
      'طابق كل إجراء على اليمين بالمسؤولية الموافقة له.',
    ),
    hint: localized(
      'Distinguez ce que prépare le soignant (« 5 repères + 1 vérité »), ce que décide le médecin référent (§7.3), ce qui vient des affichages de l’établissement et ce qui est interdit.',
      'Separate exposed-nurse prep (“5 cues + 1 truth”), physician-only §7.3 duties, facility-posted pathways, and unauthorized actions.',
      'ميّز بين تحضير الممرض الواقعي ومهام الطبيب المرجعي (§7.3) ومسارات المؤسسة المعتمدة وما لا يُسمح به.',
    ),
    feedback: localized(
      'Clarifier la frontière des rôles évite à la fois les retards de consultation et le dépassement du secret médical du patient source.',
      'Clear role separation prevents both delayed medical consultation and unauthorized access to source-patient records.',
      'يساعد وضوح توزيع الأدوار في تجنب تأخير الاستشارة وتجنب تجاوز سرية ملف المريض المصدر.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Séparation précise des rôles soignant, médecin référent (§7.3), circuit local et vie privée.',
        'Accurate allocation across nurse prep, referring physician (§7.3), facility SOP, and privacy boundaries.',
        'توزيع دقيق للأدوار بين تحضير الممرض والطبيب المرجعي والإجراء المعتمد والسرية.',
      ),
      rationale: localized(
        'Guide §7.3 confie le recueil source/victime, l’évaluation du risque et les prescriptions initiales au médecin référent, tandis que le soignant prépare les faits observables.',
        'Guide §7.3 assigns authorized source/victim data inquiry, risk grading, and initial labs/PEP prescription to the referring physician while the nurse supplies observable facts.',
        'يسند الدليل §7.3 جمع المعطيات وتقييم الخطر والوصفات للطبيب المرجعي، بينما يقدّم الممرض الوقائع الملحوظة.',
      ),
      correctiveTakeaway: localized(
        'Soignant : « 5 repères + 1 vérité » · Médecin référent : source + évaluation + bilan/TPE · Dossier source : accès autorisé uniquement.',
        'Nurse: “5 cues + 1 truth” · Referring physician: source inquiry + risk + labs/PEP · Source chart: authorized channel only.',
        'الممرض: «5 معطيات + المجهول» · الطبيب المرجعي: المعطيات والتقييم والوصفة · ملف المصدر: عبر القنوات المخولة فقط.',
      ),
      clinicalBoundary: localized(
        'Préserve les réserves sur les délais chiffrés et la terminologie des rôles en cours de validation, sans inventer de circuit local ni de critère de TPE.',
        'Preserves timing-cutoff and role-terminology boundaries awaiting review without inventing local directories or PEP criteria.',
        'يحفظ قيود المهل الزمنية ومصطلحات الأدوار قيد المراجعة دون اختراع مسارات محلية أو معايير علاجية.',
      ),
      retryGuidance: localized(
        'Relisez la liste des trois missions du médecin référent (§7.3) et les « 5 repères + 1 vérité ».',
        'Review the three §7.3 referring-physician tasks alongside the “5 cues + 1 truth” model.',
        'راجع مهام الطبيب المرجعي الثلاث (§7.3) مقابل نموذج المعطيات الواقعية.',
      ),
    },
    pairingPolicy: 'one_to_one',
    leftItems: [{
      id: 'm301-left-prep',
      text: localized('Noter heure, voie, fluide, gestes faits, statut VHB connu et ce qui reste inconnu.', 'Note approximate time, route, fluid, actions done, known HBV history, and explicit unknowns.', 'تسجيل التوقيت والمسار والسائل والتصرف الأولي والمعطيات الشخصية وما هو مجهول.'),
    }, {
      id: 'm301-left-physician',
      text: localized('Recueillir de façon autorisée les données source/victime et prescrire bilan ou TPE si indiqué.', 'Perform authorized source/victim data inquiry and prescribe indicated tests or PEP.', 'الجمع المخوّل لمعطيات المصدر والمصاب ووصف الفحوصات والوقاية عند اللزوم.'),
    }, {
      id: 'm301-left-local-circuit',
      text: localized('Suivre les coordonnées d’astreinte et le circuit validés dans son établissement.', 'Follow the official consultation contacts and call schedule posted in one’s facility.', 'اتباع أرقام ومسارات الاستشارة الطبية المعتمدة داخل المؤسسة.'),
    }, {
      id: 'm301-left-chart-snooping',
      text: localized('Consulter soi-même les résultats VIH/hépatite du patient source ou s’auto-évaluer.', 'Open the source patient’s serology file independently or clear oneself clinically.', 'الاطلاع الذاتي على ملف التحاليل المصلية للمريض المصدر أو التقييم الذاتي.'),
    }],
    rightItems: [{
      id: 'm301-right-prep',
      text: localized('Apport factuel du soignant (« 5 repères + 1 vérité »)', 'Nurse factual handover prep (“5 cues + 1 truth”)', 'التحضير الواقعي للممرض («5 معطيات + المجهول»)'),
    }, {
      id: 'm301-right-physician',
      text: localized('Prérogative exclusive du médecin référent (Guide §7.3)', 'Exclusive referring-physician role (Guide §7.3)', 'اختصاص حصري للطبيب المرجعي (الدليل §7.3)'),
    }, {
      id: 'm301-right-local-circuit',
      text: localized('Procédure locale approuvée (hors leçon générique)', 'Approved facility procedure (outside generic lesson)', 'إجراء محلي معتمد (خارج الدرس العام)'),
    }, {
      id: 'm301-right-prohibited',
      text: localized('Hors périmètre et non conforme à la confidentialité', 'Out of scope and non-compliant with confidentiality', 'خارج الصلاحية ومخالف للسرية المهنية'),
    }],
    correctPairs: [
      { leftId: 'm301-left-prep', rightId: 'm301-right-prep' },
      { leftId: 'm301-left-physician', rightId: 'm301-right-physician' },
      { leftId: 'm301-left-local-circuit', rightId: 'm301-right-local-circuit' },
      { leftId: 'm301-left-chart-snooping', rightId: 'm301-right-prohibited' },
    ],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-professional-consultation-boundary'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63'],
    },
  }, {
    id: 'activity-m301-consultation-prep-scenario',
    type: 'scenario_branch',
    prompt: localized(
      'Cas fictif de fin d’après-midi : Youssef, jeune infirmier, vient de laver une piqûre percutanée au pouce. Il ignore les résultats viraux du patient. Que fait-il avant de joindre l’évaluation médicale ?',
      'Fictional late-afternoon case: Youssef, a junior nurse, just washed a thumb needlestick. He does not know the patient’s viral serostatus. What step aligns with clinical and confidentiality boundaries before seeing the physician?',
      'موقف افتراضي في آخر المساء: غسل الممرض يوسف للتو وخزاً بالإبهام، ولا يعرف الحالة الفيروسية للمريض. أي خطوة تحترم حدود الدور والسرية قبل مقابلة الطبيب؟',
    ),
    instructions: localized(
      'Explorez un choix puis lisez le bilan clinique et juridique.',
      'Explore a decision and read the clinical and confidentiality debrief.',
      'استكشف قراراً واقرأ خلاصة الحدود السريرية والقانونية.',
    ),
    hint: localized(
      'Préparer les faits sans consulter soi-même le dossier source et engager sans délai la consultation via le circuit approuvé.',
      'Assemble factual cues without opening source charts directly, and activate prompt consultation via the facility-approved circuit.',
      'حضّر المعطيات دون فتح ملف المصدر ذاتياً وتوجّه فوراً عبر مسار الاستشارة المعتمد.',
    ),
    feedback: localized(
      'Ce scénario non noté relie préparation structurée, confidentialité source/victime et recours rapide au médecin référent.',
      'This ungraded scenario integrates factual prep, source confidentiality, and prompt physician handover.',
      'يربط هذا السيناريو غير المقيّم بين تحضير المعطيات والسرية والرجوع السريع للطبيب المرجعي.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Préparation factuelle respectueuse de la confidentialité et déclenchement du circuit médical validé.',
        'Privacy-respecting factual preparation paired with prompt medical escalation.',
        'تحضير واقعي يحترم السرية ويطلق الاستشارة الطبية المعتمدة سريعاً.',
      ),
      rationale: localized(
        'Ne pas ouvrir soi-même le dossier source ni remettre la visite au lendemain protège la confidentialité (Art. 23) et la réactivité médicale.',
        'Avoiding direct source-chart lookup and delaying until morning respects confidentiality and preserves urgent medical evaluation.',
        'تجنب فتح ملف المريض المصدر أو تأجيل الفحص يحمي السرية والنجاعة الطبية.',
      ),
      correctiveTakeaway: localized(
        'En garde réelle : « 5 repères + 1 vérité » + circuit médical approuvé sans retard + zéro consultation sauvage du dossier source.',
        'In real handover: “5 cues + 1 truth” + approved prompt clinical route + zero direct source-chart browsing.',
        'عملياً: «5 معطيات + المجهول» + مسار الاستشارة المعتمد دون تأخير + عدم فتح ملف المريض المصدر ذاتياً.',
      ),
      clinicalBoundary: localized(
        'Ne fixe ni horaire chiffré, ni protocole local spécifique, ni choix de TPE.',
        'Sets no numerical clock cutoff, specific hospital contact, or PEP prescription.',
        'لا يحدد مهلة رقمية محددة ولا جهة مستشفى بعينها ولا قرار علاج وقائي.',
      ),
      retryGuidance: localized(
        'Comparez les effets d’une vérification directe du dossier source avec la préparation factuelle transmise au médecin référent.',
        'Contrast independent chart lookup against factual preparation handed off to the referring physician.',
        'قارن مخاطر فتح ملف المصدر ذاتياً بتسليم المعطيات الواقعية للطبيب المرجعي.',
      ),
    },
    scenarioLabel: localized('Relais pré-consultation fictif (encadré)', 'Fictional pre-consultation handover', 'تهيئة افتراضية للاستشارة'),
    branches: [{
      id: 'm301-scenario-branch',
      label: localized('Préparer la consultation', 'Consultation prep', 'التحضير للاستشارة'),
      outcomeText: localized('Comparer préparation factuelle et dérive de rôle.', 'Compare factual prep vs role overreach.', 'قارن التحضير الواقعي بتجاوز الدور.'),
    }],
    initialBranchId: 'm301-scenario-branch',
    terminalBranchIds: ['m301-scenario-branch'],
    fictionalCase: true,
    initialNodeId: 'm301-scenario-start',
    nodes: [{
      id: 'm301-scenario-start',
      text: localized(
        'Youssef vient de réaliser les premiers soins cutanés. Son collègue propose de regarder le dossier informatique du patient pendant que le service est calme, puis de voir le médecin demain matin. Que choisit Youssef ?',
        'Youssef has just washed the puncture site. A colleague suggests opening the patient’s electronic record first and waiting until morning rounds to consult. How does Youssef act?',
        'أنهى يوسف التنظيف الأولي لموضع الوخز. يقترح زميل فتح الملف الإلكتروني للمريض والانتظار إلى صباح الغد للاستشارة. كيف يتصرف يوسف؟',
      ),
      choices: [{
        id: 'm301-choice-check-chart-wait',
        text: localized(
          'Ouvrir lui-même le dossier du patient source et reporter la consultation à demain.',
          'Open the source patient’s medical file himself and postpone medical consultation until tomorrow.',
          'فتح ملف المريض المصدر بنفسه وتأجيل الاستشارة إلى الغد.',
        ),
        feedback: {
          rationale: localized(
            'Le Guide §7.3 confie au médecin référent le recueil autorisé des informations source/victime ; de plus, reporter l’évaluation clinique nuit à la réactivité.',
            'Guide §7.3 reserves authorized source/victim data inquiry for the referring physician, and postponing medical contact risks missing timely evaluation.',
            'يخص الدليل §7.3 الطبيب المرجعي بجمع معطيات المصدر والمصاب، كما أن تأجيل الاستشارة يضعف التقييم المبكر.',
          ),
          correctiveTakeaway: localized(
            'Ne أبدًا ouvrir le dossier source soi-même ni reporter passivement une évaluation post-AES.',
            'Never browse source charts directly or passively postpone post-exposure medical review.',
            'لا تفتح ملف المصدر بنفسك ولا تؤجل التقييم الطبي بعد التعرض.',
          ),
          clinicalBoundary: localized(
            'Conformité Loi 2004-63 Art. 23 et limites Guide §7.3 (délais en attente de validation).',
            'Honors Law 2004-63 Art. 23 privacy bounds and Guide §7.3 boundaries (timing thresholds pending review).',
            'التزام بسرية القانون 2004-63 وحدود §7.3 مع إبقاء المهل الدقيقة قيد المراجعة.',
          ),
        },
        nextNodeId: 'm301-scenario-error-end',
      }, {
        id: 'm301-choice-prep-and-refer',
        text: localized(
          'Rassembler les « 5 repères + 1 vérité » (en gardant le statut source inconnu) et activer sans délai le circuit de consultation médicale approuvé.',
          'Prepare the “5 cues + 1 truth” (leaving unknown source serostatus explicit) and contact the facility-approved urgent medical pathway promptly.',
          'إعداد «5 معطيات + ما هو مجهول» مع إبقاء حالة المصدر غير معروفة، والتواصل فوراً عبر مسار الاستشارة الطبية المعتمد.',
        ),
        feedback: {
          rationale: localized(
            'Youssef fournit au médecin référent exactement les données utiles à l’anamnèse tout en protégeant la confidentialité et la rapidité d’évaluation.',
            'Youssef supplies clinically useful context immediately while respecting privacy boundaries and authorized physician evaluation.',
            'يقدّم يوسف للطبيب المرجعي المعطيات الدقيقة اللازمة مع حفظ السرية وسرعة التقييم.',
          ),
          correctiveTakeaway: localized(
            'Apport factuel rapide + respect strict du secret source = relais sûr vers le médecin référent.',
            'Prompt factual prep + strict source confidentiality = safe handover to the referring physician.',
            'تحضير واقعي سريع + حفظ سرية المصدر = إحالة سليمة للطبيب المرجعي.',
          ),
          clinicalBoundary: localized(
            'Aucun délai chiffré universel ni protocole TPE autonome n’est déduit ici ; la répartition officielle des rôles reste encadrée.',
            'No universal countdown or autonomous PEP choice is inferred; formal role terminology remains bounded to clinical validation.',
            'لا يحدد مهلة زمنية رقمية موحدة أو وصفة ذاتية للوقاية.',
          ),
        },
        nextNodeId: 'm301-scenario-safe-end',
      }],
    }, {
      id: 'm301-scenario-error-end',
      text: localized('Dépassement de confidentialité et retard de recours.', 'Confidentiality breach risk and delayed consultation.', 'مخاطرة بخرق السرية وتأخير الاستشارة.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'L’accès aux données du patient source et la décision médicale appartiennent au circuit autorisé du médecin référent (§7.3) ; préparez simplement les faits connus et consultez sans retard.',
          'Authorized source inquiry and clinical evaluation belong to the referring-physician circuit (§7.3); prepare observed cues and consult promptly.',
          'الاطلاع على بيانات المصدر والقرار الطبي يعودان لمسار الطبيب المرجعي (§7.3)؛ حضّر المعطيات الواقعية واستشر دون تأخير.',
        ),
      },
    }, {
      id: 'm301-scenario-safe-end',
      text: localized('Préparation structurée et consultation engagée.', 'Structured prep and prompt referral started.', 'تحضير منظم وتوجيه طبي فوري.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Vos « 5 repères + 1 vérité » éclairent efficacement la consultation tout en préservant le secret médical et les prérogatives du §7.3.',
          'Your “5 cues + 1 truth” support the consultation while respecting medical privacy and §7.3 physician scope.',
          'تيسّر «المعطيات الخمسة + المجهول» الاستشارة مع صيانة السرية الطبية وصلاحيات الطبيب المرجعي في §7.3.',
        ),
      },
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-professional-consultation-boundary'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63'],
    },
  }, {
    id: 'activity-professional-follow-up-boundary',
    type: 'mcq',
    prompt: localized(
      'Trois semaines après une consultation initiale post-AES, une infirmière se sent parfaitement en forme sans aucun symptôme. Que montre le modèle des cinq dimensions ?',
      'Three weeks after an initial post-AES consultation, a nurse feels completely well with zero symptoms. What does the five-dimension follow-up model show?',
      'بعد ثلاثة أسابيع من الاستشارة الأولى بعد التعرض، تشعر ممرضة بأنها بخير تماماً دون أعراض. ماذا يوضح نموذج الأبعاد الخمسة للمتابعة؟',
    ),
    instructions: localized('Choisissez une seule réponse.', 'Choose one answer.', 'اختر إجابة واحدة.'),
    hint: localized(
      'Vérifiez trois points : l’absence de symptôme suffit-elle ? Le suivi couvre-t-il plusieurs dimensions après la visite initiale ? Qui décide de son évolution ?',
      'Check three questions: do symptoms alone tell the full story? Does care continue across multiple aspects after visit one? Who decides whether a plan changes?',
      'تحقق من ثلاثة أسئلة: هل تكفي الأعراض وحدها؟ هل تستمر الرعاية عبر عدة جوانب بعد الزيارة الأولى؟ ومن يقرر تعديل الخطة؟',
    ),
    feedback: localized(
      'L’absence de symptôme ne clôture أبدًا un suivi post-AES : seul le professionnel autorisé fixe, adapte et termine le plan clinique et biologique.',
      'Symptom absence never closes post-AES follow-up: only authorized clinicians set, adapt, or conclude the clinical and biological plan.',
      'غياب الأعراض لا ينهي متابعة ما بعد التعرض أبداً؛ إذ يحدد الطبيب المخوّل الخطة السريرية والمخبرية أو ينهيها.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Reconnaissance du caractère médicalement encadré du suivi post-AES au-delà de l’absence de symptômes.',
        'Recognizes clinician governance over multi-dimensional post-AES follow-up despite symptom absence.',
        'إدراك خضوع خطة المتابعة بعد التعرض للقرار الطبي المخوّل رغم غياب الأعراض.',
      ),
      clinicalBoundary: localized(
        'Cette activité ne fixe aucun rendez-vous chiffré, aucun dosage sérologique ni aucun résultat ; ces échéances restent en attente de validation clinique.',
        'This activity sets no lab dates, serology cutoffs, or self-interpretation; detailed lab schedules await clinical adjudication.',
        'لا يحدد هذا النشاط مواعيد فحوصات رقمية أو عتبات مخبرية أو تفسيراً ذاتياً؛ فالجداول قيد التحقق السريري.',
      ),
      rationale: localized(
        'Une consultation initiale enclenche un parcours évolutif dépendant du risque d’exposition et du statut source (Guide pp. 17, 19), أبدًا un plan clos par simple ressenti ou par l’application.',
        'An initial visit starts a multi-dimensional trajectory shaped by risk and source status (Guide pp. 17, 19), never an app- or self-concluded schedule.',
        'تبدأ الاستشارة مسار متابعة يراعي الخطر وحالة المصدر (الدليل ص 17 و19)، ولا يحدده التطبيق أو الفرد منفرداً.',
      ),
      distractorExplanation: localized(
        'Penser que l’absence de symptôme, un premier bilan rassurant ou l’enregistrement dans une application clôturent le suivi expose à manquer les réévaluations prévues.',
        'Assuming zero symptoms, an initial reassuring visit, or logging an event ends follow-up risks skipping planned reassessments.',
        'الاعتقاد بأن غياب الأعراض أو طمأنينة البداية أو توثيق الحدث ينهي المتابعة قد يفوّت المراجعات المقررة.',
      ),
      correctiveTakeaway: localized(
        'À retenir : le soignant participe à l’observance et aux 5 dimensions du suivi ; seul le médecin habilité fixe ou clôt le calendrier clinique.',
        'Takeaway: nurses engage in continuity across the 5 dimensions; authorized clinicians set, adapt, or conclude the medical follow-up plan.',
        'الخلاصة: يشارك الممرض في الالتزام والاستمرارية؛ والطبيب المخول وحده يقرّ الخطة السريرية أو ينهيها.',
      ),
      retryGuidance: localized(
        'Distinguez le document de l’événement et l’absence de symptôme du plan clinique continu dans la comparaison de la leçon.',
        'Distinguish feeling well or logging the first visit from ongoing clinical follow-up in the lesson comparison.',
        'ميّز الشعور بالعافية أو توثيق الزيارة الأولى عن التخطيط السريري المستمر في جدول الدرس.',
      ),
    },
    options: [{
      id: 'followup-no-symptoms-done',
      text: localized(
        'L’absence de symptômes après la visite initiale permet d’arrêter seul le suivi médical prévu.',
        'Having no symptoms after the initial visit allows stopping the planned follow-up on your own.',
        'غياب الأعراض بعد الزيارة الأولى يتيح إيقاف مواعيد المتابعة المقررة بصورة ذاتية.',
      ),
    }, {
      id: 'followup-clinician-defined-plan',
      text: localized(
        'Se sentir bien ne clôt pas le suivi : seul le professionnel autorisé l’adapte ou le termine.',
        'Feeling well never closes care: only an authorized clinician adapts or concludes the follow-up.',
        'التحسن لا ينهي المتابعة: وحده الطبيب المخوّل يعدّل خطة المتابعة أو ينهيها.',
      ),
    }, {
      id: 'followup-app-sets-calendar',
      text: localized(
        'Enregistrer la visite dans l’application génère automatiquement le calendrier sérologique final.',
        'Logging the first visit in the app automatically creates a final serology testing calendar.',
        'توثيق الزيارة الأولى في التطبيق ينشئ تلقائياً كل مواعيد التحاليل المصلية.',
      ),
    }, {
      id: 'followup-only-if-pep',
      text: localized(
        'Le suivi post-AES ne s’applique qu’aux soignants ayant débuté un traitement antirétroviral.',
        'Post-exposure follow-up applies only to workers who started an antiretroviral PEP regimen.',
        'تقتصر المتابعة بعد التعرض فقط على من بدؤوا علاجاً وقائياً مضاداً للفيروسات.',
      ),
    }],
    correctOptionId: 'followup-clinician-defined-plan',
    optionFeedback: [{
      optionId: 'followup-no-symptoms-done',
      explanation: localized(
        'L’absence de symptôme ne renseigne pas à elle seule sur la suite biologique ou clinique prévue ; l’avis du référent reste requis.',
        'Feeling symptom-free does not establish biological clearance or replace clinical reassessment.',
        'غياب الأعراض وحده لا يحسم المسار المخبري أو السريري ولا يغني عن تقييم الطبيب المرجعي.',
      ),
    }, {
      optionId: 'followup-clinician-defined-plan',
      explanation: localized(
        'Exact. Les dimensions clinique, biologique, thérapeutique, psychologique et de continuité demeurent encadrées par le médecin habilité.',
        'Correct. Clinical, biological, therapeutic, psychological, and continuity dimensions remain clinician-led.',
        'صحيح. تبقى الأبعاد السريرية والمخبرية والعلاجية والنفسية والتنظيمية خاضعة لإشراف الطبيب المخوّل.',
      ),
    }, {
      optionId: 'followup-app-sets-calendar',
      explanation: localized(
        'L’application n’établit أبدًا de calendrier clinique personnalisé ; celui-ci relève uniquement du clinicien et des protocoles validés.',
        'The app never establishes personalized lab schedules; clinicians define follow-up under validated protocols.',
        'لا يحدد التطبيق جداول سريرية شخصية؛ بل يقررها الطبيب ضمن البروتوكولات المعتمدة.',
      ),
    }, {
      optionId: 'followup-only-if-pep',
      explanation: localized(
        'D’après le Guide (§7.4), le suivi s’adapte au niveau de risque et au statut source, qu’une prophylaxie soit prescrite ou non.',
        'Guide §7.4 scales follow-up to initial risk and source status whether PEP is prescribed or not.',
        'وفق الدليل (§7.4)، تكيّف المتابعة تبعاً للخطر وحالة المصدر سواء وُصف علاج وقائي أم لا.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-professional-follow-up-boundary'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.3.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-m401-dimensions-matching',
    type: 'matching',
    prompt: localized(
      'Reliez chaque situation de suivi post-AES à sa dimension éducative ou à l’idée reçue à écarter.',
      'Match each post-exposure follow-up situation to its educational dimension or misconception boundary.',
      'اربط كل حالة في متابعة ما بعد التعرض ببعدها التربوي أو بالفكرة الخاطئة الواجب تجنبها.',
    ),
    instructions: localized(
      'Associez chaque situation à sa catégorie.',
      'Pair each item with its matching category.',
      'طابق كل عنصر بالفئة الموافقة له.',
    ),
    hint: localized(
      'Pour chaque situation, demandez-vous quel type de besoin elle illustre ou s’il s’agit d’une décision autonome non fondée.',
      'For each situation, ask what kind of support or supervision it illustrates—or whether it represents an unsupported self-decision.',
      'لكل حالة، تساءل عن نوع الدعم أو الإشراف الذي تمثّله، أو عمّا إذا كانت تمثّل قراراً ذاتياً غير مبرر.',
    ),
    feedback: localized(
      'Visualiser les 5 dimensions du suivi aide à comprendre pourquoi l’absence de symptôme ne remplace أبدًا une réévaluation professionnelle.',
      'Understanding all 5 follow-up dimensions explains why symptom absence never closes medical follow-up independently.',
      'يساعد استيعاب الأبعاد الخمسة على فهم سبب عدم كفاية غياب الأعراض لإنهاء المتابعة.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Identification des dimensions complémentaires du suivi post-AES sans calendrier non validé.',
        'Identifies coordinated post-AES follow-up dimensions without unvalidated schedules.',
        'تحديد أبعاد المتابعة المتكاملة بعد التعرض دون فرض جداول غير معتمدة.',
      ),
      rationale: localized(
        'Le suivi comprend l’évaluation clinique et thérapeutique éventuelle, les bilans biologiques prescrits, le soutien psychologique et la continuité d’accompagnement (Guide §§7.4, 7.6).',
        'Follow-up integrates clinical/therapy review, physician-prescribed labs, psychological support, and coordinated continuity (Guide §§7.4, 7.6).',
        'تشمل المتابعة المراجعة السريرية والعلاجية والفحوصات الموصوفة والدعم النفسي واستمرارية التنسيق (الدليل §§7.4، 7.6).',
      ),
      correctiveTakeaway: localized(
        'Suivi complet = clinique + biologique + thérapeutique + psychologique + continuité — toujours sous validation médicale.',
        'Comprehensive follow-up = clinical + lab + therapeutic + psychological + continuity—always clinician-guided.',
        'المتابعة الشاملة = سريرية + مخبرية + علاجية + نفسية + استمرارية، وتظل بقيادة طبية.',
      ),
      clinicalBoundary: localized(
        'Ne fixe aucune échéance sérologique ni seuil de protection ; ces paramètres attendent la validation clinique et bibliographique complète.',
        'Sets no serology intervals or titer thresholds; timing and full source verification remain pending clinical and editorial review.',
        'لا يحدد مواعيد مصلية أو عتبات أضداد؛ وتظل المواعيد والتحقق المرجعي الكامل رهن المراجعة.',
      ),
      retryGuidance: localized(
        'Revoir les cartes explicatives des cinq dimensions du suivi avant de reclasser chaque situation.',
        'Revisit the lesson’s five follow-up dimensions explanation and comparison table.',
        'راجع شرح الأبعاد الخمسة وجدول المقارنة في الدرس قبل إعادة التصنيف.',
      ),
    },
    pairingPolicy: 'one_to_one',
    leftItems: [{
      id: 'm401-left-clin-ther',
      text: localized('Surveillance médicale générale et tolérance éventuelle d’un traitement prescrit.', 'Medical check-in covering symptoms and possible tolerance of any prescribed regimen.', 'متابعة الحالة العامة وتحمّل العلاج الوقائي عند وصفه.'),
    }, {
      id: 'm401-left-bio',
      text: localized('Prescriptions d’analyses biologiques planifiées selon le risque et le protocole.', 'Biological follow-up tests prescribed according to exposure risk and approved protocol.', 'فحوصات مخبرية تُبرمج وتُفسَّر وفق الخطر والبروتوكول المعتمد.'),
    }, {
      id: 'm401-left-psy-cont',
      text: localized('Soutien psychologique, confidentialité des échanges et continuité informationnelle avec l’équipe référente.', 'Psychological support, confidential communication, and informational continuity with the referring team.', 'دعم نفسي وسرية التواصل واستمرارية المعلومات مع الفريق المرجعي.'),
    }, {
      id: 'm401-left-myth',
      text: localized('Décider seul d’arrêter les rendez-vous parce que l’on se sent en pleine forme.', 'Stopping scheduled visits independently simply because one feels completely symptom-free.', 'وقف المواعيد ذاتياً لمجرد الشعور الجيد وغياب الأعراض.'),
    }],
    rightItems: [{
      id: 'm401-right-clin-ther',
      text: localized('Dimensions clinique et thérapeutique encadrées', 'Supervised clinical and therapeutic dimensions', 'البعدان السريري والعلاجي بإشراف طبي'),
    }, {
      id: 'm401-right-bio',
      text: localized('Dimension biologique prescrite (calendrier médical)', 'Physician-led biological follow-up (clinician timetable)', 'البعد المخبري الموصوف (خطة طبية معتمدة)'),
    }, {
      id: 'm401-right-psy-cont',
      text: localized('Soutien psychologique et continuité informationnelle confidentielle', 'Psychological support and confidential informational continuity', 'الدعم النفسي واستمرارية المعلومات والسرية'),
    }, {
      id: 'm401-right-myth',
      text: localized('Idée reçue à écarter (« aucun symptôme ≠ suivi terminé »)', 'Misconception to reject (“no symptoms ≠ follow-up finished”)', 'تصور خاطئ يُرفض («غياب الأعراض ≠ انتهاء المتابعة»)'),
    }],
    correctPairs: [
      { leftId: 'm401-left-clin-ther', rightId: 'm401-right-clin-ther' },
      { leftId: 'm401-left-bio', rightId: 'm401-right-bio' },
      { leftId: 'm401-left-psy-cont', rightId: 'm401-right-psy-cont' },
      { leftId: 'm401-left-myth', rightId: 'm401-right-myth' },
    ],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-professional-follow-up-boundary'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.3.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-baraketi-2026', 'source-tunisia-privacy-law-2004-63'],
    },
  }, {
    id: 'activity-m401-followup-discontinuation-scenario',
    type: 'scenario_branch',
    prompt: localized(
      'Cas fictif trois semaines après un AES : Nadia, élève infirmière, n’a aucun symptôme et trouve difficile de quitter son stage pour le rendez-vous de suivi prévu. Que devrait-elle faire ?',
      'Fictional case three weeks post-exposure: Nadia, a nursing student, has zero symptoms and finds stepping away from clinical placement for her next check-in inconvenient. What honors follow-up continuity?',
      'موقف افتراضي بعد ثلاثة أسابيع من التعرض: نادية طالبة تمريض لا تشعر بأي أعراض وتجد صعوبة في ترك تدريبها لحضور موعد المتابعة. كيف تحافظ على استمرارية المتابعة؟',
    ),
    instructions: localized(
      'Explorez un choix puis examinez le bilan fondé sur les repères de continuité.',
      'Explore an option and review the continuity debrief.',
      'استكشف خياراً وراجع خلاصة استمرارية المتابعة.',
    ),
    hint: localized(
      'Ne pas abandonner seule le suivi (la littérature tunisienne signale des freins d’horaire et de ressenti) : contacter l’équipe référente pour réorganiser ou réévaluer médicalement.',
      'Never discontinue follow-up silently (research highlights scheduling and false-reassurance drop-offs): coordinate with the referring team rather than skipping unchecked.',
      'لا تنقطع عن المتابعة تلقائياً؛ تواصل مع الفريق المرجعي لتنظيم الموعد أو التقييم الطبي.',
    ),
    feedback: localized(
      'Ce scénario non noté aide à surmonter l’illusion rassurante d’absence de symptômes sans imposer de date ou de résultat.',
      'This ungraded scenario challenges the reassuring illusion of symptom absence without prescribing fixed lab timelines.',
      'يدرب هذا السيناريو غير المقيّم على تجاوز وهم غياب الأعراض دون فرض مواعيد أو نتائج.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Maintien du lien avec l’équipe référente face aux contraintes de terrain.',
        'Preserves clinician-guided follow-up continuity despite busy unit barriers.',
        'الحفاظ على التواصل مع الفريق المرجعي رغم ضغط التدريب والعمل.',
      ),
      rationale: localized(
        'L’absence de symptômes ou un emploi du temps chargé contribuent souvent à l’arrêt prématuré du suivi ; seule l’équipe médicale référente évalue si le parcours peut s’alléger ou s’achever.',
        'Feeling well and scheduling friction frequently drive early drop-off; only the referring medical team can assess or conclude follow-up safely.',
        'الشعور بالتحسن وضغط الجدول يسببان غالباً الانقطاع المبكر، والطبيب المرجعي وحده يقيّم المتابعة أو ينهيها.',
      ),
      correctiveTakeaway: localized(
        'Se sentir bien ≠ suivi clos : en cas d’empêchement d’horaire, replanifiez avec le médecin référent au lieu d’interrompre.',
        'Feeling fine ≠ follow-up finished: if shifts clash, reschedule through the referring team rather than dropping out.',
        'الشعور بالتحسن ≠ انتهاء المتابعة: عند تعارض الوقت نسّق لإعادة الجدولة ولا تنقطع.',
      ),
      clinicalBoundary: localized(
        'Aucun intervalle chiffré ni conclusion d’étude complète n’est tenu pour tranché ici ; les calendriers précis restent réservés aux protocoles cliniques.',
        'Preserves pending lab-schedule and bibliographic boundaries without inventing test intervals.',
        'يحترم تعليق الجداول الزمنية وحدود التحقق المرجعي دون اختراع مواعيد فحص.',
      ),
      retryGuidance: localized(
        'Comparez l’interruption silencieuse à une coordination explicite avec le service référent.',
        'Contrast silent discontinuation against explicit rescheduling with the referring clinic.',
        'قارن الانقطاع الصامت بالتنسيق المسبق مع الجهة الطبية المرجعية.',
      ),
    },
    scenarioLabel: localized('Continuité de suivi fictive (encadrée)', 'Fictional follow-up continuity check', 'استمرارية متابعة افتراضية'),
    branches: [{
      id: 'm401-scenario-branch',
      label: localized('Gestion du rendez-vous', 'Check-in decision', 'التعامل مع الموعد'),
      outcomeText: localized('Comparer abandon autonome et coordination référente.', 'Compare unilateral stop vs team coordination.', 'قارن التوقف الفردي بالتنسيق المرجعي.'),
    }],
    initialBranchId: 'm401-scenario-branch',
    terminalBranchIds: ['m401-scenario-branch'],
    fictionalCase: true,
    initialNodeId: 'm401-scenario-start',
    nodes: [{
      id: 'm401-scenario-start',
      text: localized(
        'Nadia se dit « le premier bilan initial était rassurant et je me sens très bien, pourquoi déranger mon stage ? ». Quelle attitude respecte la continuité du suivi ?',
        'Nadia thinks “initial reassurance was good and I feel completely fine—why pause my shift for follow-up?” What choice respects follow-up continuity?',
        'تفكر نادية «التقييم الأولي مطمئن وأنا بخير تماماً، فلماذا أترك التدريب من أجل الموعد؟». أي تصرف يحترم استمرارية المتابعة؟',
      ),
      choices: [{
        id: 'm401-choice-stop-alone',
        text: localized(
          'Annuler de fait le suivi puisqu’aucun symptôme n’est apparu.',
          'Simply skip further follow-up since zero symptoms appeared.',
          'ترك المتابعة تلقائياً ما دام لم يظهر أي عرض.',
        ),
        feedback: {
          rationale: localized(
            'Le Guide (§7.4) rappelle que le suivi dépend du risque initial et des informations source ; l’absence de symptôme ne clôture pas la surveillance.',
            'Guide §7.4 links follow-up to initial risk and source status; absent symptoms never validate self-discontinuation.',
            'يربط الدليل §7.4 المتابعة بمستوى الخطر وحالة المصدر؛ ولا يكفي غياب الأعراض للانقطاع.',
          ),
          correctiveTakeaway: localized(
            'Ne أبدًا interrompre un suivi post-AES de sa propre initiative.',
            'Never discontinue post-AES follow-up unilaterally.',
            'لا توقف المتابعة بعد التعرض بقرار فردي.',
          ),
          clinicalBoundary: localized(
            'Les intervalles précis restent soumis à validation clinique ; l’abandon sans réévaluation constitue un écueil documenté à prévenir.',
            'Exact test timings remain under clinical review; unverified drop-off remains an identified pitfall to prevent.',
            'تبقى المواعيد الدقيقة قيد التحقق السريري، والانقطاع عن المتابعة سلوك يُنصح بتفاديه.',
          ),
        },
        nextNodeId: 'm401-scenario-drop-end',
      }, {
        id: 'm401-choice-coordinate-team',
        text: localized(
          'Contacter l’équipe médicale référente pour maintenir le suivi ou adapter l’horaire dans le cadre du plan validé.',
          'Contact the referring medical team to maintain the appointment or arrange an approved schedule adjustment under clinical supervision.',
          'التواصل مع الفريق الطبي المرجعي للحفاظ على المتابعة أو تعديل التوقيت ضمن الخطة المعتمدة.',
        ),
        feedback: {
          rationale: localized(
            'Maintenir le lien avec l’équipe autorisée préserve l’ensemble des dimensions (clinique, biologique, psychologique et continuité).',
            'Keeping open communication with the authorized team preserves clinical, lab, therapeutic, and psychological continuity.',
            'يحافظ التواصل مع الفريق المخول على جميع الأبعاد السريرية والمخبرية والنفسية والتنظيمية.',
          ),
          correctiveTakeaway: localized(
            'En cas de contrainte de stage ou de garde, ajuster avec le référent plutôt que disparaître du suivi.',
            'When shifts create friction, coordinate timing with clinicians rather than disappearing from care.',
            'عند صعوبة التوقيت يُنسق مع الطبيب المرجعي بدلاً من التغيب.',
          ),
          clinicalBoundary: localized(
            'Aucune échéance clinique chiffrée ni règle autonome n’est introduite ici.',
            'No self-chosen schedule or test interpretation is introduced here.',
            'لا يحدد جدولاً زمنياً رقمياً أو تفسيراً ذاتياً.',
          ),
        },
        nextNodeId: 'm401-scenario-safe-end',
      }],
    }, {
      id: 'm401-scenario-drop-end',
      text: localized('Risque d’abandon prématuré sans réévaluation.', 'Risk of premature discontinuation without clinical sign-off.', 'خطر الانقطاع المبكر دون تقييم طبي.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Le sentiment de bien-être et la surcharge de travail expliquent de nombreux abandons ; le suivi ne prend fin que sur avis du professionnel autorisé.',
          'Symptom absence and busy placements often drive early drop-off; only authorized clinical reassessment ends follow-up safely.',
          'الشعور بالعافية وضغط العمل سببان شائعان للانقطاع، غير أن انتهاء المتابعة لا يُقرّه إلا الطبيب المختص.',
        ),
      },
    }, {
      id: 'm401-scenario-safe-end',
      text: localized('Continuité préservée sous conduite médicale.', 'Follow-up continuity maintained with medical oversight.', 'استمرارية محفوظة بإشراف طبي.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Vous reliez organisation de stage, soutien et suivi professionnel sans décider seul la fin de prise en charge.',
          'You aligned shift coordination with clinician-led continuity across all follow-up dimensions without self-clearance.',
          'نسّقت ظروف العمل مع استمرارية المتابعة الطبية دون إنهاء المسار ذاتياً.',
        ),
      },
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-professional-follow-up-boundary'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-baraketi-2026'],
    },
  }, {
    id: 'activity-aes-fluids',
    type: 'mcq',
    prompt: localized(
      'Selon les repères étudiés (Guide pp. 10–11 ; DSSB p. 35), quel fluide non hématique demeure hors du critère hématique tant qu’il ne contient pas de sang visible ?',
      'Under the referenced national criteria (Guide pp. 10–11; DSSB p. 35), which non-bloody fluid stays outside the blood threshold when NO visible blood is present?',
      'وفق المراجع الوطنية المدروسة (الدليل ص 10–11؛ ودليل مضادات الفيروسات ص 35)، أي سائل غير دموي يظل خارج المعيار الدموي ما دام خالياً من الدم المرئي؟',
    ),
    instructions: localized('Choisissez une seule réponse.', 'Choose one answer.', 'اختر إجابة واحدة.'),
    hint: localized(
      'Vérifiez d’abord s’il s’agit d’un fluide exclu par nature (urine, salive, larmes, sueur, sécrétions nasales) ET s’il y a absence totale de sang visible.',
      'Check both parts: one of the listed non-hematic fluids (urine, saliva, tears, sweat, nasal secretions) AND completely free of visible blood.',
      'تحقق من الشرطين معاً: أن يكون من السوائل غير الدموية المذكورة وأن يكون خالياً تماماً من أي دم مرئي.',
    ),
    feedback: localized(
      'La distinction porte sur la nature du fluide et la présence visible de sang, sans transformer l’exemple en calcul de risque personnel.',
      'The distinction turns on fluid type and visible blood without turning the example into an individual risk calculation.',
      'يقوم التمييز على نوع السائل ووجود الدم المرئي دون تحويل المثال إلى حساب مخاطر فردية.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Identification du seuil « sang visible » appliqué aux fluides non hématiques.',
        'Identifies how the visible-blood gate separates non-hematic fluids.',
        'تحديد دور معيار الدم المرئي في التمييز بين السوائل غير الدموية.',
      ),
      rationale: localized(
        'L’urine, les larmes, la sueur ou la salive sans sang visible ne sont pas retenues au titre du sang ; dès que du sang visible s’y mêle, le contexte change immédiatement.',
        'Urine, tears, sweat, or saliva without visible blood stay outside the blood category; visible blood changes the classification immediately.',
        'البول والدموع والعرق واللعاب دون دم ظاهر لا تدخل ضمن السياق الدموي؛ أما اختلاطها بدم مرئي فيغير التصنيف فوراً.',
      ),
      distractorExplanation: localized(
        'Tout fluide contenant du sang visible (même s’il s’agit de sueur ou de salive) bascule dans les situations à évaluer cliniquement ; et inversement, ne pas confondre la règle avec un calcul de pourcentage.',
        'Any fluid visibly mixed with blood (even sweat or saliva) requires clinical attention; nor does this rule calculate personal transmission percentages.',
        'أي سائل مختلط بدم ظاهر (حتى العرق أو اللعاب) ينتقل إلى السياق الموجب للتقييم؛ ولا يمثل هذا التمييز حساب نسبة خطر.',
      ),
      correctiveTakeaway: localized(
        'À retenir : fluide non hématique SANS sang visible ≠ fluide teinté de sang visible.',
        'Takeaway: non-bloody fluid WITHOUT visible blood ≠ fluid visibly mixed with blood.',
        'الخلاصة: سائل غير دموي بلا دم مرئي ≠ سائل ملوث بدم ظاهر.',
      ),
      clinicalBoundary: localized(
        'Cette activité pédagogique n’effectue aucun calcul de risque individuel et ne remplace pas l’indication médicale ou l’évaluation TPE par un clinicien.',
        'This educational activity computes no individual risk and does not replace physician PEP or clinical evaluation.',
        'لا يحسب هذا النشاط التعليمي مخاطر فردية ولا يحل محل تقييم الطبيب أو قراره الوقائي.',
      ),
      retryGuidance: localized(
        'Examinez attentivement chaque option : cherchez l’absence explicite de sang visible.',
        'Check each choice carefully for explicit absence of visible blood.',
        'دقق في كل خيار بحثاً عن غياب الدم المرئي صراحة.',
      ),
    },
    options: [{
      id: 'fluid-visible-blood',
      text: localized('De la sueur visiblement mêlée à du sang.', 'Sweat visibly mixed with blood.', 'عرق مختلط بدم ظاهر.'),
    }, {
      id: 'fluid-no-visible-blood',
      text: localized('De l’urine claire ne contenant aucun sang visible.', 'Clear urine containing no visible blood.', 'بول صافٍ خالٍ من أي دم مرئي.'),
    }, {
      id: 'fluid-blood-saliva',
      text: localized('De la salive rosée contenant des filets de sang visible.', 'Pink-tinged saliva containing visible blood streaks.', 'لعاب مدمّى يحتوي على خيوط دم مرئي.'),
    }, {
      id: 'fluid-whole-blood',
      text: localized('Du sang pur recueilli lors d’un prélèvement veineux.', 'Whole blood from a venous specimen.', 'دم كامل مأخوذ أثناء بزل وريدي.'),
    }],
    correctOptionId: 'fluid-no-visible-blood',
    optionFeedback: [{
      optionId: 'fluid-visible-blood',
      explanation: localized(
        'La présence visible de sang modifie explicitement le classement : même la sueur n’est plus traitée comme un fluide sans sang.',
        'Visible blood explicitly shifts classification: sweat stained with visible blood is not excluded.',
        'وجود الدم المرئي يغير التصنيف بوضوح؛ فلا يستبعد العرق المختلط بدم ظاهر.',
      ),
    }, {
      optionId: 'fluid-no-visible-blood',
      explanation: localized(
        'Exact. L’urine sans sang visible illustre un fluide non hématique hors critère hématique, sans calcul de risque individuel.',
        'Correct. Urine without visible blood exemplifies a non-bloody fluid outside the blood criterion, without computing personal risk.',
        'صحيح. يمثل البول دون دم ظاهر مثالاً لسائل غير دموي خارج المعيار الدموي دون حساب مخاطر فردية.',
      ),
    }, {
      optionId: 'fluid-blood-saliva',
      explanation: localized(
        'Dès qu’il existe des filets de sang visible dans la salive, le critère du sang visible est rempli.',
        'Visible blood streaks turn saliva into a visibly blood-stained context.',
        'بمجرد وجود خيوط دم مرئي في اللعاب يتغير السياق إلى وجود دم ظاهر.',
      ),
    }, {
      optionId: 'fluid-whole-blood',
      explanation: localized(
        'Le sang est la référence biologique hématique principale.',
        'Blood itself is the primary hematic fluid in AES exposure context.',
        'الدم هو السائل البيولوجي الأساسي في سياق التعرض.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-aes-fluids'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    },
  }, {
    id: 'activity-aes-fluids-matching',
    type: 'matching',
    prompt: localized(
      'Classez ces situations selon la présence ou l’absence de sang visible ou un aspect spécial à évaluer (Guide pp. 10–11 ; DSSB p. 35).',
      'Classify these fluid encounters by visible blood presence or unclear/specialized nature requiring review (Guide pp. 10–11; DSSB p. 35).',
      'صنّف هذه المواقف حسب وجود الدم المرئي أو عدمه أو حالة السائل الخاص الذي يستوجب تقييماً طبياً (الدليل ص 10–11؛ دليل مضادات الفيروسات ص 35).',
    ),
    instructions: localized(
      'Associez chaque liquide au classement pédagogique correspondant (une catégorie peut s’appliquer plus d’une fois).',
      'Pair each fluid with its matching educational context (categories may repeat).',
      'اربط كل سائل بالتصنيف التعليمي الموافق (يمكن تكرار الفئة).',
    ),
    hint: localized(
      'Passez chaque fluide par la porte « sang visible présent ? » et réservez tout liquide spécial ou aspect incertain à la description clinique.',
      'Test each item through “is visible blood present?” and assign specialized or uncertain fluids to clinical description and review.',
      'اختبر كل حالة بمعيار «هل يوجد دم مرئي؟» وأسند السوائل الخاصة أو الملتبسة للوصف والتقييم الطبي.',
    ),
    feedback: localized(
      'Ce tri ancre la règle du sang visible et la prudence face aux liquides spéciaux ou d’aspect incertain sans calcul de risque personnel.',
      'This sorting anchors the visible-blood criterion and caution around specialized or unclear fluids without personal risk scoring.',
      'يرسخ هذا التصنيف معيار الدم المرئي والحذر أمام السوائل الخاصة أو ذات المظهر الملتبس دون حساب مخاطر فردية.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Tri fiable entre fluides hématiques/sanglants, fluides clairs sans sang visible et cas incertains à évaluer.',
        'Accurate sorting across blood/blood-stained fluids, clear fluids lacking visible blood, and specialized/unclear cases.',
        'تصنيف دقيق بين السوائل الدموية، والسوائل الصافية دون دم، والحالات الخاصة أو الملتبسة.',
      ),
      rationale: localized(
        'Le sang et les liquides biologiques contenant du sang visible entrent dans le cadre à évaluer cliniquement ; l’urine ou les larmes exemptes de sang visible sont citées hors critère hématique, tandis qu’un liquide spécial ou un aspect incertain se décrit objectivement pour avis médical.',
        'Blood and visibly blood-stained fluids stay in clinical scope; clear tears or urine without visible blood stay outside the hematic indication; specialized cavity fluids or unclear bedside appearance are documented for medical evaluation.',
        'يدخل الدم والسوائل المختلطة بدم مرئي في الإطار السريري، وتخرج الدموع أو البول الصافي بلا دم، بينما يُوصف السائل الخاص أو الملتبس بموضوعية للتقييم الطبي.',
      ),
      correctiveTakeaway: localized(
        'Ne retenez pas des listes figées sans vérifier l’aspect visuel ; devant un liquide spécial ou un doute, décrivez sans conclure seul.',
        'Never rely on fluid names alone—check visible blood and document specialized or unclear fluids for clinical review.',
        'لا تحفظ الأسماء آلياً دون فحص الدم المرئي، وعند السائل الخاص أو الشك صف الواقع دون استنتاج ذاتي.',
      ),
      clinicalBoundary: localized(
        'Les indications thérapeutiques et l’appréciation des autres liquides organiques appartiennent au médecin.',
        'Clinical appreciation of specialized body fluids and PEP decisions belong exclusively to the physician.',
        'تقدير السوائل العضوية الخاصة والقرار العلاجي يعودان حصراً للطبيب.',
      ),
      retryGuidance: localized(
        'Vérifiez sur chaque ligne s’il y a sang visible, fluide clair sans sang, ou liquide spécial / douteux.',
        'Inspect each line for visible blood, clear non-bloody fluid, or specialized/uncertain fluid appearance.',
        'افحص كل سطر للتثبت من وجود دم ظاهر، أو سائل صافٍ بلا دم، أو سائل خاص/ملتبس.',
      ),
    },
    pairingPolicy: 'right_reuse_allowed',
    leftItems: [{
      id: 'm103-left-blood',
      text: localized('Sang pur issu d’une tubulure de perfusion.', 'Whole blood escaping from an IV line.', 'دم كامل متسرب من أنبوب تقطير.'),
    }, {
      id: 'm103-left-tears',
      text: localized('Larmes claires essuyées sans aucune trace de sang visible.', 'Clear tears wiped away with no visible blood.', 'دموع صافية من دون أي أثر دم مرئي.'),
    }, {
      id: 'm103-left-saliva-blood',
      text: localized('Salive mêlée de sang visible après soin buccal.', 'Saliva visibly mixed with blood after oral care.', 'لعاب مختلط بدم مرئي بعد عناية فموية.'),
    }, {
      id: 'm103-left-nasal-clear',
      text: localized('Sécrétions nasales claires dépourvues de sang visible.', 'Clear nasal secretions with no visible blood.', 'إفرازات أنفية صافية خالية من الدم المرئي.'),
    }, {
      id: 'm103-left-unclear',
      text: localized('Liquide spécial (ponction profonde) ou teinte douteuse au lit du malade.', 'Specialized cavity fluid or equivocal tint difficult to judge at the bedside.', 'سائل خاص (بزل عميق) أو لون ملتبس يصعب حسمه بجانب المريض.'),
    }],
    rightItems: [{
      id: 'm103-right-included',
      text: localized('Contexte hématique ou sang visible présent', 'Hematic or visibly blood-stained context', 'سياق دموي أو وجود دم مرئي'),
    }, {
      id: 'm103-right-excluded',
      text: localized('Fluide non hématique sans sang visible', 'Non-bloody fluid without visible blood', 'سائل غير دموي دون دم مرئي'),
    }, {
      id: 'm103-right-uncertain',
      text: localized('Liquide spécial ou doute -> description et avis médical', 'Specialized or unclear fluid -> document and seek review', 'سائل خاص أو ملتبس ← وصف وطلب رأي طبي'),
    }],
    correctPairs: [
      { leftId: 'm103-left-blood', rightId: 'm103-right-included' },
      { leftId: 'm103-left-tears', rightId: 'm103-right-excluded' },
      { leftId: 'm103-left-saliva-blood', rightId: 'm103-right-included' },
      { leftId: 'm103-left-nasal-clear', rightId: 'm103-right-excluded' },
      { leftId: 'm103-left-unclear', rightId: 'm103-right-uncertain' },
    ],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-aes-fluids'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    },
  }, {
    id: 'activity-aes-factual-reporting',
    type: 'mcq',
    prompt: localized(
      'Transfert sur une situation nouvelle : à 14 h 10, lors du transport d’un plateau de ponction, une éclaboussure atteint le revers de la blouse. Quel énoncé reste strictement factuel ?',
      'New-context transfer: at 14:10, while carrying a venipuncture tray, a splash lands on the gown lapel. Which statement remains strictly factual?',
      'تطبيق في سياق جديد: عند الساعة 14:10 أثناء نقل صينية بزل، وصل رشاش إلى طية المئزر. أي عبارة تلتزم بالوقائع بدقة؟',
    ),
    instructions: localized('Choisissez une seule réponse.', 'Choose one answer.', 'اختر إجابة واحدة.'),
    hint: localized(
      'Gardez uniquement l’heure, l’action, le point atteint et ce qui reste inconnu — sans blâme ni procédure ajoutée.',
      'Keep only the time, activity, contact area, and explicit unknown — with no blame or added filing claim.',
      'احتفظ فقط بالوقت والنشاط وموضع التلامس وما لم يُحدد، دون لوم أو إجراء مضاف.',
    ),
    feedback: localized(
      'Comparez chaque énoncé avec le récit : gardez les faits observés et laissez visibles les inconnues.',
      'Compare each statement with the account: keep observed facts and leave unknowns explicit.',
      'قارن كل عبارة بالوصف: احتفظ بالوقائع الملحوظة وأبقِ ما هو مجهول واضحاً.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Sélection d’une note factuelle sans cause supposée ni blâme.',
        'Selects a factual account without assumed cause or blame.',
        'اختيار وصف واقعي من دون سبب مفترض أو لوم.',
      ),
      rationale: localized(
        'La situation neuve donne l’heure, le transport et la projection sur la blouse; elle ne précise pas si le tissu a été traversé et n’établit aucune cause.',
        'The fresh vignette gives time, tray transport, and splash on the gown lapel; it leaves fabric soak-through unspecified and establishes no cause.',
        'يذكر الموقف الجديد التوقيت والنقل وتناثر السائل على المئزر؛ ولا يحدد ما إذا كان البلل قد نفذ تحته ولا يثبت سبباً.',
      ),
      distractorExplanation: localized(
        'Parler de négligence, d’une cause prouvée ou d’une demande d’indemnisation ajoute des éléments absents du récit.',
        'Claiming carelessness, a proven cause, or a compensation filing adds claims absent from the account.',
        'إضافة الإهمال أو السبب المثبت أو المطالبة بالتعويض تزيد عناصر غير موجودة في الوصف.',
      ),
      correctiveTakeaway: localized(
        'À retenir : transposer le réflexe factuel (quoi/quand/inconnues) à tout nouveau cas évite de copier un modèle figé.',
        'Takeaway: applying what/when/unknowns across fresh events builds real reporting skill rather than template copying.',
        'الخلاصة: تطبيق منهجية (الحدث/التوقيت/المجهول) على مواقف جديدة يبني مهارة وصف حقيقية.',
      ),
      retryGuidance: localized(
        'Séparez ce que cette situation précise indique de toute interprétation ou conclusion ajoutée.',
        'Separate what this specific vignette states from any added interpretation or conclusion.',
        'افصل ما يذكره هذا الموقف عن أي تفسير أو استنتاج مضاف.',
      ),
    },
    options: [{
      id: 'reporting-observed-facts',
      text: localized(
        'À 14 h 10, lors du transport d’un plateau de ponction, une éclaboussure a atteint le revers de la blouse; une traversée sous-jacente n’est pas précisée.',
        'At 14:10, while carrying a venipuncture tray, a splash landed on the gown lapel; underlying soak-through is unspecified.',
        'عند الساعة 14:10 أثناء نقل صينية بزل، وصل رشاش إلى طية المئزر؛ ولم يُحدد ما إذا كان البلل قد نفذ تحته.',
      ),
    }, {
      id: 'reporting-assign-blame',
      text: localized('L’agent a transporté le plateau avec négligence.', 'The worker carried the tray carelessly.', 'نقل العامل الصينية بإهمال.'),
    }, {
      id: 'reporting-infer-cause',
      text: localized(
        'Ce seul constat prouve que le couvercle du plateau était défectueux.',
        'This note alone proves the tray cover was defective.',
        'يثبت هذا الوصف وحده أن غطاء الصينية كان معطوباً.',
      ),
    }, {
      id: 'reporting-infer-claim',
      text: localized(
        'Cette description ouvre automatiquement un dossier d’indemnisation.',
        'This description automatically opens a compensation claim.',
        'يفتح هذا الوصف تلقائياً ملف تعويض.',
      ),
    }],
    correctOptionId: 'reporting-observed-facts',
    optionFeedback: [{
      optionId: 'reporting-observed-facts',
      explanation: localized(
        'Correct. L’énoncé reprend uniquement les informations de la situation et signale ce qui reste à vérifier.',
        'Correct. This statement preserves only the vignette’s observed details and marks what remains unverified.',
        'صحيح. تنقل العبارة معطيات الموقف بدقة وتوضح ما لم يُتحقق منه بعد.',
      ),
    }, {
      optionId: 'reporting-assign-blame',
      explanation: localized(
        'Le récit ne décrit aucun comportement négligent; il ne permet donc pas cette attribution.',
        'The account describes no careless behaviour and does not support blame.',
        'لا يصف النص أي إهمال، ولذلك لا يسند هذا الحكم.',
      ),
    }, {
      optionId: 'reporting-infer-cause',
      explanation: localized(
        'Observer une éclaboussure ne prouve pas à lui seul un défaut matériel.',
        'Noting a splash does not establish an equipment defect by itself.',
        'ملاحظة الرشاش لا تثبت وحدها وجود خلل في المعدات.',
      ),
    }, {
      optionId: 'reporting-infer-claim',
      explanation: localized(
        'Un compte rendu factuel dans cet exercice n’est pas une démarche d’indemnisation.',
        'A factual account in this exercise is not a compensation filing.',
        'الوصف الواقعي في هذا التمرين ليس مطالبة بالتعويض.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-aes-factual-reporting'],
    status: 'draft',
    contentCategory: 'educational',
    review: {
      version: '1.2.3',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-aes-reporting-register-matching',
    type: 'matching',
    prompt: localized(
      'Classez chaque fragment de note de service dans son registre exact (fait observable, interprétation non prouvée ou démarche distincte).',
      'Classify each ward-note fragment into its exact register (observable fact, unsupported interpretation, or separate administrative step).',
      'صنّف كل مقطع من مذكرة القسم في مجاله الدقيق (واقعة ملحوظة، أو تفسير غير مثبت، أو إجراء إداري مستقل).',
    ),
    instructions: localized(
      'Associez chaque fragment à sa catégorie (une catégorie peut s’appliquer plus d’une fois).',
      'Match each fragment to its category (a category may be reused).',
      'اربط كل مقطع بفئته المناسبة (يمكن استخدام الفئة أكثر من مرة).',
    ),
    hint: localized(
      'Demandez-vous : est-ce vérifiable par observation directe, une étiquette de jugement ajoutée, ou une démarche externe ?',
      'Ask whether the line is directly observable, an added judgement/guess, or an external filing procedure.',
      'اسأل نفسك: هل هو قابل للملاحظة المباشرة، أم حكم/تخمين مضاف، أم إجراء إداري خارجي؟',
    ),
    feedback: localized(
      'Distinguer ces trois registres évite d’inscrire des jugements ou des effets juridiques infondés dans une note factuelle.',
      'Separating these three registers prevents writing unfounded judgements or legal effects into a factual account.',
      'يفصل التمييز بين هذه المجالات الثلاثة الحقائق عن الأحكام غير المثبتة والآثار الإدارية.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Tri correct entre faits observables, interprétations et démarches administratives.',
        'Accurate sorting across observable facts, interpretations, and administrative procedures.',
        'تصنيف دقيق بين الوقائع الملحوظة والتفسيرات والإجراءات الإدارية.',
      ),
      rationale: localized(
        'L’heure et la limite factuelle décrite sur la visière relèvent des faits observables, tandis que l’accusation d’inexpérience ou la mention AT/CNAM appartiennent à des registres séparés.',
        'The timestamped splash event and explicit skin-status uncertainty belong to observable facts, whereas claiming inexperience or invoking CNAM/AT filing belong elsewhere.',
        'ينتمي التوقيت وما لم يُحدد حول ملامسة الجلد للوقائع، بينما ينتمي اتهام قلة الخبرة أو فتح ملف الصندوق إلى مجالات أخرى.',
      ),
      correctiveTakeaway: localized(
        'Une note factuelle garde les faits + les inconnues explicites, sans y mêler blâme ni procédure administrative.',
        'A factual account preserves observed facts + explicit unknowns without mixing blame or administrative claims.',
        'يحفظ الوصف الواقعي الوقائع وما هو غير معلوم دون خلطه باللوم أو المساطر الإدارية.',
      ),
      retryGuidance: localized(
        'Vérifiez si l’énoncé ajoute une cause supposée (« inexpérience ») ou une procédure externe (« CNAM / AT »).',
        'Check whether a line adds an assumed cause (“inexperience”) or external procedure (“CNAM / AT”).',
        'تحقق هل تضيف العبارة سبباً مفترضاً («قلة الخبرة») أم إجراءً خارجياً («التصريح / التعويض»).',
      ),
    },
    pairingPolicy: 'right_reuse_allowed',
    leftItems: [{
      id: 'm104-left-time-contact',
      text: localized(
        '« À 11 h 05, lors d’une aspiration, projection visible sur la visière. »',
        '“At 11:05, during suctioning, visible splash struck the face shield.”',
        '«عند 11:05 أثناء الشفط، وقع تناثر ظاهر على الواقي الوجهي.»',
      ),
    }, {
      id: 'm104-left-blame',
      text: localized(
        '« L’incident est dû au manque d’expérience du soignant. »',
        '“The incident happened because of the worker’s inexperience.”',
        '«وقع الحادث بسبب قلة خبرة العون.»',
      ),
    }, {
      id: 'm104-left-unknown',
      text: localized(
        '« L’atteinte éventuelle du bord de la joue reste à vérifier. »',
        '“Possible contact along the cheek margin remains unspecified.”',
        '«احتمال ملامسة حافة الخد لا يزال بحاجة إلى تثبت.»',
      ),
    }, {
      id: 'm104-left-cnam',
      text: localized(
        '« Cette note ouvre automatiquement l’indemnisation AT / CNAM. »',
        '“This note automatically initiates a workers’-compensation / CNAM filing.”',
        '«تفتح هذه الملاحظة تلقائياً ملف التعويض عن حادث الشغل.»',
      ),
    }],
    rightItems: [{
      id: 'm104-right-factual',
      text: localized('Fait observable ou inconnue explicite', 'Observable fact or explicit unknown', 'واقعة ملحوظة أو عنصر مجهول صريح'),
    }, {
      id: 'm104-right-interpretation',
      text: localized('Interprétation ou cause non prouvée', 'Unproven interpretation or cause', 'تفسير أو سبب غير مثبت'),
    }, {
      id: 'm104-right-admin',
      text: localized('Démarche administrative distincte', 'Separate administrative process', 'إجراء إداري مستقل'),
    }],
    correctPairs: [
      { leftId: 'm104-left-time-contact', rightId: 'm104-right-factual' },
      { leftId: 'm104-left-blame', rightId: 'm104-right-interpretation' },
      { leftId: 'm104-left-unknown', rightId: 'm104-right-factual' },
      { leftId: 'm104-left-cnam', rightId: 'm104-right-admin' },
    ],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-aes-factual-reporting'],
    status: 'draft',
    contentCategory: 'educational',
    review: {
      version: '1.2.3',
      sourceReferences: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63'],
    },
  }, {
    id: 'activity-aes-reporting-filing-boundary',
    type: 'mcq',
    prompt: localized(
      'Que distingue correctement la description factuelle d’une démarche administrative ou d’indemnisation ?',
      'Which statement correctly distinguishes a factual account from an administrative or compensation claim?',
      'أي عبارة تميز على نحو صحيح بين الوصف الواقعي والإجراء الإداري أو مطالبة التعويض؟',
    ),
    instructions: localized('Choisissez une seule réponse.', 'Choose one answer.', 'اختر إجابة واحدة.'),
    hint: localized(
      'Rappelez-vous la portée exacte de l’article 23 (confidentialité) et du Guide : décrire les circonstances ne déclenche pas une démarche légale.',
      'Recall the exact scope of Article 23 (confidentiality) and the Guide: describing circumstances does not file an administrative claim.',
      'تذكّر النطاق الدقيق للمادة 23 (السرية) وللدليل: وصف الظروف لا ينوب عن إجراء إداري.',
    ),
    feedback: localized(
      'La leçon porte sur la description des circonstances; elle ne dépose ni déclaration ni demande et ne définit aucun circuit.',
      'The lesson concerns describing circumstances; it files no declaration or claim and defines no route.',
      'يتناول الدرس وصف الظروف؛ ولا يقدم تصريحاً أو مطالبة ولا يحدد مساراً.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Distinction claire entre compte rendu factuel, confidentialité (Art. 23) et procédure externe.',
        'Clear boundary between factual description, confidentiality (Art. 23), and external filing.',
        'فصل واضح بين الوصف الواقعي والسرية (المادة 23) والإجراءات الخارجية.',
      ),
      rationale: localized(
        'Le Guide étaye le recueil de circonstances factuelles; ni ce cours ni l’article 23 ne définissent un circuit de déclaration ou d’indemnisation.',
        'The Guide supports recording factual circumstances; neither this lesson nor Article 23 defines a reporting or compensation route.',
        'يدعم الدليل تسجيل الظروف الواقعية؛ ولا يحدد هذا الدرس ولا المادة 23 مساراً للتصريح أو التعويض.',
      ),
      distractorExplanation: localized(
        'Prétendre qu’une note dépose un dossier ou que l’article 23 fixe des délais dénature à la fois la leçon et la loi.',
        'Claiming that a factual account submits a claim or that Article 23 sets statutory deadlines misstates both sources.',
        'الادعاء بأن الوصف يفتح ملفاً تلقائياً أو أن المادة 23 تحدد مهلاً يسيء فهم المصدرين.',
      ),
      correctiveTakeaway: localized(
        'À retenir : décrire un fait ≠ déposer une déclaration ; l’article 23 protège la confidentialité sans créer de circuit AES.',
        'Takeaway: describing a fact ≠ filing an administrative claim; Article 23 addresses confidentiality without creating an AES route.',
        'الخلاصة: وصف الواقعة ≠ تقديم تصريح إداري؛ والمادة 23 تتعلق بالسرية دون أن تنشئ مساراً للحوادث.',
      ),
      retryGuidance: localized(
        'Demandez-vous si l’énoncé décrit un fait ou prétend effectuer une démarche administrative.',
        'Ask whether the statement describes a fact or claims to perform an administrative process.',
        'اسأل نفسك هل تصف العبارة واقعة أم تدعي تنفيذ إجراء إداري.',
      ),
    },
    options: [{
      id: 'reporting-account-not-claim',
      text: localized(
        'Le récit décrit les circonstances; il ne constitue pas à lui seul une déclaration administrative ou une demande d’indemnisation.',
        'The account describes circumstances; by itself, it is not an administrative declaration or compensation claim.',
        'يصف السرد الظروف؛ ولا يشكل بمفرده تصريحاً إدارياً أو مطالبة بالتعويض.',
      ),
    }, {
      id: 'reporting-account-files-claim',
      text: localized(
        'Tout récit factuel déclenche automatiquement une déclaration et une indemnisation.',
        'Every factual account automatically files a declaration and compensation claim.',
        'يؤدي كل وصف واقعي تلقائياً إلى تقديم تصريح ومطالبة بالتعويض.',
      ),
    }, {
      id: 'reporting-law-sets-route',
      text: localized(
        'L’article 23 fixe le circuit et le délai de déclaration d’une AES.',
        'Article 23 sets the route and deadline for reporting an AES.',
        'تحدد المادة 23 مسار وموعد التصريح بحادثة التعرض للدم.',
      ),
    }, {
      id: 'reporting-no-facts-no-record',
      text: localized(
        'Sans connaître la cause, aucune circonstance ne peut être décrite.',
        'Without knowing the cause, no circumstances can be described.',
        'من دون معرفة السبب، لا يمكن وصف أي ظروف.',
      ),
    }],
    correctOptionId: 'reporting-account-not-claim',
    optionFeedback: [{
      optionId: 'reporting-account-not-claim',
      explanation: localized(
        'Correct. La description factuelle et le dépôt d’une déclaration ou d’une demande sont des démarches distinctes.',
        'Correct. Factual description and filing a declaration or claim are distinct actions.',
        'صحيح. وصف الوقائع وتقديم تصريح أو مطالبة إجراءان مختلفان.',
      ),
    }, {
      optionId: 'reporting-account-files-claim',
      explanation: localized(
        'Le contenu de cet exercice n’effectue aucune démarche administrative ou financière.',
        'This exercise’s content performs no administrative or financial process.',
        'لا ينفذ محتوى هذا التمرين أي إجراء إداري أو مالي.',
      ),
    }, {
      optionId: 'reporting-law-sets-route',
      explanation: localized(
        'L’article 23 porte sur la confidentialité des données traitées; il ne fixe pas de circuit AES.',
        'Article 23 concerns confidentiality of processed data; it does not set an AES reporting route.',
        'تتعلق المادة 23 بسرية البيانات المعالجة؛ ولا تحدد مساراً للتصريح بحوادث التعرض للدم.',
      ),
    }, {
      optionId: 'reporting-no-facts-no-record',
      explanation: localized(
        'Des circonstances observées peuvent être décrites sans connaître la cause.',
        'Observed circumstances can be described without knowing the cause.',
        'يمكن وصف الظروف الملحوظة دون معرفة السبب.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-aes-factual-reporting'],
    status: 'draft',
    contentCategory: 'educational',
    review: {
      version: '1.2.3',
      sourceReferences: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63'],
    },
  }, {
    id: 'activity-aes-reporting-constructed-recall',
    type: 'constructed_recall',
    prompt: localized(
      'Exercice pratique (non enregistré) : reformulez ce brouillon à anonymiser en note purement factuelle sans donnée identifiante : « [Nom du patient] ([Numéro de chambre], statut [Information médicale confidentielle]) ; à 22 h 15 en débarrassant un plateau, l’intervenant s’est écorché le doigt par maladresse et réclame son indemnisation CNAM. »',
      'Practice prompt (unrecorded): rewrite this draft note into a purely factual, de-identified account: “[Patient name] ([Room number], status [Confidential medical status]); at 22:15 while clearing a tray, the staff member scratched their finger clumsily and claims CNAM compensation.”',
      'تدريب عملي (غير مسجل): أعد صياغة هذه المسودة إلى ملاحظة واقعية خالية من المعرّفات الشخصية: «[اسم المريض] ([رقم الغرفة]، [معلومة طبية سرية])؛ عند 22:15 أثناء جمع صينية، خدش العون إصبعه بسبب التسرع ويطالب بتعويض الصندوق.»',
    ),
    instructions: localized(
      'Rédigez votre réécriture avec vos mots (strictement locale, aucune sauvegarde), puis affichez le modèle pour vérifier.',
      'Draft your rewrite in your own words (strictly local, never saved), then reveal the model answer to check.',
      'اكتب صياغتك بكلماتك (محلية تماماً ولا تُحفظ)، ثم اعرض الإجابة النموذجية للمقارنة.',
    ),
    hint: localized(
      'Retirez les marqueurs identifiants ou sensibles ([Nom du patient], [Numéro de chambre], [Information médicale confidentielle]), le blâme (« par maladresse ») et la démarche (« CNAM ») ; gardez 22 h 15, le rangement du plateau, l’atteinte rapportée et ce qui reste à préciser.',
      'Strip all identifying/sensitive placeholders ([Patient name], [Room number], [Confidential medical status]), blame (“clumsily”), and claim (“CNAM”); keep 22:15, tray clearing, described skin contact, and what remains unspecified.',
      'احذف المعرّفات والمعلومات الحساسة ([اسم المريض]، [رقم الغرفة]، [معلومة طبية سرية]) واللوم («بسبب التسرع») والمطالبة («الصندوق»)، وأبقِ 22:15 وجمع الصينية وما لم يُحدد.',
    ),
    feedback: localized(
      'Comparez votre réécriture au modèle ci-dessous ; aucune notation automatique n’est effectuée.',
      'Compare your rewrite with the model below; no automated grading is applied.',
      'قارن صياغتك بالنموذج أدناه؛ لا يوجد تقييم آلي بالدرجات.',
    ),
    feedbackSpec: {
      rationale: localized(
        'Réécrire activement une note contenant des marqueurs [Nom du patient], [Numéro de chambre] et [Information médicale confidentielle] entraîne à écarter simultanément données personnelles, blâmes et démarches externes.',
        'Rewriting a draft containing [Patient name], [Room number], and [Confidential medical status] placeholders trains removing sensitive identifiers alongside blame and administrative claims.',
        'تدرب إعادة صياغة مسودة تحتوي على رموز بديلة ([اسم المريض]، [رقم الغرفة]، [معلومة طبية سرية]) على استبعاد المعرفات الشخصية والتفسيرات والمطالبات الإدارية معاً.',
      ),
      correctiveTakeaway: localized(
        'Vérifiez quatre points : aucun nom ni chambre ni statut privé, faits horaires/contexte conservés, aucune cause présumée, aucune démarche inventée.',
        'Check four criteria: no name/room/medical status, observed time/context kept, no presumed cause, no invented filing claim.',
        'تحقق من أربعة عناصر: دون اسم أو غرفة أو حالة سرية، حفظ الوقت والسياق، دون سبب مفترض، دون ادعاء إداري.',
      ),
      retryGuidance: localized(
        'Si un marqueur identifiant ([Nom du patient], [Numéro de chambre], [Information médicale confidentielle]) ou un jugement est resté dans votre essai, retirez-le mentalement.',
        'If any personal/clinical placeholder ([Patient name], [Room number], [Confidential medical status]) or blame remained, review how to strip it.',
        'إذا بقي أي معرّف شخصي أو طبي أو حكم في مسودتك، حدد ذهنياً كيف تحذفه لصالح الوقائع المجردة.',
      ),
    },
    modelAnswer: localized(
      'À 22 h 15, lors du rangement d’un plateau après soin, une éraflure superficielle au doigt a été rapportée ; la présence de sang et les suites administratives ou cliniques ne sont pas précisées ici.',
      'At 22:15, while clearing a procedure tray, a superficial finger abrasion was reported; presence of blood and any clinical or administrative follow-up are unspecified here.',
      'عند الساعة 22:15 أثناء جمع صينية رعاية، سُجّل خدش سطحي بالإصبع؛ ولم يُحدد هنا وجود دم أو المسارات اللاحقة.',
    ),
    comparisonGuidance: localized(
      'Les formulations exactes peuvent varier. L’essentiel est d’avoir retiré les champs [Nom du patient], [Numéro de chambre], [Information médicale confidentielle], le blâme et la démarche administrative.',
      'Exact wording varies. What matters is stripping [Patient name], [Room number], [Confidential medical status], blame, and the administrative-filing claim while stating what remains unknown.',
      'تتنوع الصياغات الممكنة؛ والمهم إزالة الحقول البديلة ([اسم المريض]، [رقم الغرفة]، [معلومة طبية سرية]) واللوم والإجراء الإداري مع توضيح ما لم يُحدد.',
    ),
    reflectionPrompt: localized(
      'Vérifiez en silence si le destinataire d’une telle note verrait uniquement les faits utiles sans donnée confidentielle superflue ni interprétation.',
      'Quietly check whether a colleague reading your sentence sees only useful facts without sensitive identifiers or distracting interpretation.',
      'تحقق في نفسك مما إذا كان زميلك يقرأ من جملتك الوقائع المفيدة فقط دون بيانات حساسة أو تأويل زائد.',
    ),
    objectiveIds: ['objective-aes-factual-reporting'],
    status: 'draft',
    contentCategory: 'educational',
    review: {
      version: '1.2.3',
      sourceReferences: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63'],
    },
  }, {
    id: 'activity-prevention-standard-precautions',
    type: 'mcq',
    prompt: localized(
      'Quel énoncé résume le mieux les précautions standard présentées dans le guide national (p. 22, §8.3) ?',
      'Which statement best summarizes the standard precautions in the national guide (p. 22, §8.3)?',
      'أي عبارة تلخّص على أفضل وجه الاحتياطات القياسية الواردة في الدليل الوطني (ص 22، §8.3)؟',
    ),
    instructions: localized('Choisissez une réponse.', 'Choose one answer.', 'اختر إجابة واحدة.'),
    hint: localized(
      'Le principe d’hygiène et de protection est constant, mais les barrières choisies s’adaptent au risque réel de contact ou de projection de l’activité.',
      'Hygiene and barrier principles remain universal, while specific barriers match the task’s contact or splash risk.',
      'المبدأ ثابت دائماً، لكن الحواجز المختارة تتكيّف مع خطر التلامس أو التناثر الفعلي في كل نشاط.',
    ),
    feedback: localized(
      'Les précautions standard associent des pratiques générales (hygiène des mains, barrières) à une protection adaptée à l’activité ; les procédures approuvées précisent leur mise en œuvre.',
      'Standard precautions combine general practices (hand hygiene, barriers) with activity-matched protection; approved procedures specify exact local application.',
      'تجمع الاحتياطات القياسية بين الممارسات العامة ووسائل الحماية الملائمة للنشاط، وتحدد الإجراءات المعتمدة تفاصيل التطبيق.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Compréhension des précautions standard comme cadre général proportionné à l’activité.',
        'Recognizes standard precautions as a consistent framework scaled to task exposure risk.',
        'فهم الاحتياطات القياسية كإطار عام متدرج بحسب خطر النشاط.',
      ),
      rationale: localized(
        'À la page 22 (§8.3), le Guide relie hygiène des mains, gants et protection contre les projections à la nature du soin ou du risque d’exposition, sans imposer un équipement figé pour tout geste.',
        'On page 22 (§8.3), the Guide connects hand hygiene, gloves, and splash barriers to exposure risk in each task rather than prescribing one rigid uniform kit.',
        'يربط الدليل (ص 22 §8.3) نظافة اليدين والقفازات ووسائل الوقاية من التناثر بطبيعة النشاط لا بزي موحد ثابت لكل إجراء.',
      ),
      distractorExplanation: localized(
        'Imposer exactement le même kit pour tout soin ignore le risque spécifique de projection ; la vaccination ou le suivi post-AES relèvent d’un autre volet que les précautions standard.',
        'Wearing one fixed kit for every task overlooks splash risk distinctions; vaccination and post-exposure follow-up belong to a separate domain.',
        'فرض المعدات نفسها لكل إجراء يغفل خطر التناثر، كما أن التطعيم أو المتابعة بعد التعرض يقعان في باب آخر.',
      ),
      correctiveTakeaway: localized(
        'À retenir : socle universel (hygiène des mains + gestes sûrs) + barrières ajustées au risque de contact ou de projection.',
        'Takeaway: universal baseline (hand hygiene + safe handling) + barriers adjusted to blood or splash exposure risk.',
        'الخلاصة: أساس شامل (نظافة اليدين) + حواجز متكيفة مع خطر التلامس أو التناثر.',
      ),
      clinicalBoundary: localized(
        'Cette vérification de connaissance ne prescrit pas d’équipement pour un geste donné et ne remplace pas les protocoles locaux approuvés ni la validation linguistique officielle.',
        'This knowledge check prescribes no procedure-specific PPE and does not replace approved local protocols or formal bilingual terminology review.',
        'لا يصف هذا التمرين معدات لإجراء بعينه ولا يغني عن البروتوكولات المعتمدة والمراجعة اللغوية الرسمية.',
      ),
      retryGuidance: localized(
        'Distinguez le principe général proportionné au risque des fausses idées d’un kit figé ou d’un suivi post-exposition.',
        'Contrast activity-matched prevention with either a rigid kit myth or post-exposure vaccination/follow-up.',
        'ميّز الإطار المتكيف مع النشاط عن فكرة المجموعة الثابتة أو متابعة ما بعد التعرض.',
      ),
    },
    options: [{
      id: 'standard-precautions-contextual',
      text: localized(
        'Un cadre général, dont l’application concrète tient compte de l’activité et du risque d’exposition.',
        'A general framework whose practical application accounts for the activity and exposure risk.',
        'إطار عام يراعي النشاط وخطر التعرض عند تطبيقه عملياً.',
      ),
    }, {
      id: 'standard-precautions-fixed-kit',
      text: localized(
        'Un équipement identique à porter pour chaque activité, sans distinction.',
        'The same equipment to wear for every activity, without distinction.',
        'المعدات نفسها التي تُرتدى في كل نشاط دون تمييز.',
      ),
    }, {
      id: 'standard-precautions-vaccination',
      text: localized(
        'Un calendrier de vaccination et de suivi après exposition.',
        'A vaccination and post-exposure follow-up schedule.',
        'جدول للتطعيم والمتابعة بعد التعرض.',
      ),
    }, {
      id: 'standard-precautions-only-known-infection',
      text: localized(
        'Des mesures réservées uniquement aux patients ayant déjà un diagnostic positif connu.',
        'Measures restricted solely to patients already known to carry a positive diagnosis.',
        'تدابير تقتصر فقط على المرضى المعروف إصابتهم مسبقاً.',
      ),
    }],
    correctOptionId: 'standard-precautions-contextual',
    optionFeedback: [{
      optionId: 'standard-precautions-contextual',
      explanation: localized(
        'Exact. Le guide donne des repères universels, notamment l’hygiène des mains et une protection adaptée à l’exposition.',
        'Correct. The guide gives general principles including hand hygiene and protection matched to exposure risk.',
        'صحيح. يورد الدليل مبادئ عامة تشمل نظافة اليدين ووسائل الحماية الملائمة للتعرض.',
      ),
    }, {
      optionId: 'standard-precautions-fixed-kit',
      explanation: localized(
        'La source relie certaines protections au risque de projection ou à l’activité; elle ne prescrit pas un kit identique pour tout geste.',
        'The source links barrier choices to splash risk or activity; it does not prescribe an identical kit for every task.',
        'يربط المصدر بعض وسائل الحماية بخطر التناثر أو بالنشاط؛ ولا يصف مجموعة معدات واحدة لكل إجراء.',
      ),
    }, {
      optionId: 'standard-precautions-vaccination',
      explanation: localized(
        'La vaccination et le suivi après exposition sont hors de l’objectif de cette activité.',
        'Vaccination and post-exposure follow-up are outside this activity’s objective.',
        'التطعيم والمتابعة بعد التعرض خارج هدف هذا النشاط.',
      ),
    }, {
      optionId: 'standard-precautions-only-known-infection',
      explanation: localized(
        'Le titre même « précautions standards universelles » (p. 22) rappelle qu’elles ne dépendent pas d’un statut connu à l’avance.',
        'Universal standard precautions apply broadly regardless of a pre-established infectious diagnosis.',
        'الاحتياطات القياسية الشاملة لا تُقيد بوجود تشخيص إيجابي معروف مسبقاً.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-standard-precautions'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-prevention-standard-precautions-matching',
    type: 'matching',
    prompt: localized(
      'Reliez chaque contexte de soins fictif au repère des précautions standard cité dans le Guide (p. 22, §8.3) sans inventer de procédure locale.',
      'Match each fictional care situation to its corresponding Guide p. 22 (§8.3) standard-precautions principle without inventing local SOPs.',
      'اربط كل موقف رعاية افتراضي بمبدأ الاحتياطات القياسية الموافق له في الدليل (ص 22، §8.3) دون اختراع إجراء محلي.',
    ),
    instructions: localized(
      'Associez chaque situation à gauche au principe adapté à droite.',
      'Pair each situation on the left with its matching principle on the right.',
      'طابق كل موقف على اليمين بالمبدأ الموافق له.',
    ),
    hint: localized(
      'Identifiez ce qui est en jeu : hygiène des mains de base, risque de projection, contact sanguin potentiel ou limites hors périmètre (vaccination/procédure locale).',
      'Identify the cue: baseline hand hygiene, facial splash hazard, blood contact handling, or out-of-scope protocol/vaccination distinction.',
      'حدد العنصر الأساسي: نظافة اليدين، خطر التناثر، ملامسة محتملة للدم، أو حدود خارج النطاق كالتطعيم والإجراءات المحلية.',
    ),
    feedback: localized(
      'Cette mise en correspondance montre pourquoi les précautions standard s’adaptent au risque réel plutôt qu’à une liste aveugle.',
      'This matching reinforces how standard precautions scale to realistic exposure cues rather than blind checklist copying.',
      'يعزز هذا الربط فهم تكييف الاحتياطات القياسية مع الخطر الفعلي بدلاً من التطبيق الآلي.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Application raisonnée des composantes des précautions standard (§8.3).',
        'Reasoned alignment between care context and §8.3 standard-precaution pillars.',
        'مواءمة سليمة بين سياق الرعاية وعناصر الاحتياطات القياسية (§8.3).',
      ),
      rationale: localized(
        'Le Guide p. 22 §8.3 inclut l’hygiène systématique des mains, les protections proportionnées au risque de projection ou de contact, tout en renvoyant l’équipement précis aux protocoles approuvés.',
        'Guide p. 22 §8.3 covers consistent hand hygiene and barriers proportioned to contact/splash risk while leaving exact product rules to approved local protocols.',
        'يشمل الدليل (ص 22 §8.3) نظافة اليدين المستمرة ووسائل الحماية المتناسبة مع التلامس أو التناثر مع إحالة التفاصيل الدقيقة للبروتوكولات المعتمدة.',
      ),
      correctiveTakeaway: localized(
        'Adapter la protection à la nature du risque (contact vs projection) tout en respectant les protocoles approuvés de la structure.',
        'Scale barrier protection to contact vs splash hazard under approved facility guidance.',
        'ملاءمة الحماية لنوع الخطر (تلامس مقابل تناثر) وفق البروتوكولات المعتمدة.',
      ),
      clinicalBoundary: localized(
        'Ne prescrit aucune référence commerciale d’EPI ni de séquence locale ; en attente de validation clinique tunisienne et terminologique.',
        'Prescribes no brand-specific PPE or local sequence; awaiting Tunisian clinical and bilingual terminology review.',
        'لا يصف معدات بعينها أو تسلسلًا محلياً؛ بانتظار المراجعة السريرية واللغوية التونسية.',
      ),
      retryGuidance: localized(
        'Revoir la section comparative distinguant socle commun, adaptation au risque et suivi hors périmètre.',
        'Revisit the lesson comparison contrasting shared baseline, risk-matched protection, and post-AES follow-up.',
        'راجع جدول المقارنة بين الأساس المشترك والحماية المتناسبة وما يقع خارج النطاق.',
      ),
    },
    pairingPolicy: 'one_to_one',
    leftItems: [{
      id: 'm502-left-hands-base',
      text: localized('Avant et après tout soin, quel que soit le profil connu du patient.', 'Before and after care tasks regardless of known patient serostatus.', 'قبل كل رعاية وبعدها بغض النظر عن الحالة المعروفة للمريض.'),
    }, {
      id: 'm502-left-splash-risk',
      text: localized('Acte exposant à un risque de projection de liquide biologique au visage.', 'Care act involving potential biological fluid splash toward the face.', 'إجراء ينطوي على خطر تناثر سائل بيولوجي نحو الوجه.'),
    }, {
      id: 'm502-left-blood-contact',
      text: localized('Geste comportant un contact possible avec du sang ou un liquide biologique.', 'Task carrying likely contact with blood or biological fluids.', 'فعل يحتمل فيه التلامس مع الدم أو سائل بيولوجي.'),
    }, {
      id: 'm502-left-followup-boundary',
      text: localized('Choix de marque d’équipement local ou calendrier sérologique post-AES.', 'Local facility PPE brand rules or post-exposure serology timetable.', 'اختيار نوع معدة محلي أو جدول الفحوصات المصلية بعد التعرض.'),
    }],
    rightItems: [{
      id: 'm502-right-hygiene',
      text: localized('Socle systématique d’hygiène des mains (§8.3)', 'Consistent hand-hygiene baseline (§8.3)', 'الأساس المستمر لنظافة اليدين (§8.3)'),
    }, {
      id: 'm502-right-facial',
      text: localized('Protection oculaire / faciale adaptée au risque de projection', 'Eye/face protection matched to splash risk', 'حماية للعينين/الوجه متناسبة مع خطر التناثر'),
    }, {
      id: 'm502-right-gloves',
      text: localized('Barrière de protection cutanée adaptée au geste', 'Skin-barrier protection matched to task exposure', 'وسيلة حماية جلدية ملائمة للنشاط'),
    }, {
      id: 'm502-right-external',
      text: localized('Hors du périmètre générique : protocole approuvé ou suivi post-AES', 'Outside generic principles: approved local SOP or post-AES follow-up', 'خارج المبادئ العامة: البروتوكول المعتمد أو متابعة ما بعد التعرض'),
    }],
    correctPairs: [
      { leftId: 'm502-left-hands-base', rightId: 'm502-right-hygiene' },
      { leftId: 'm502-left-splash-risk', rightId: 'm502-right-facial' },
      { leftId: 'm502-left-blood-contact', rightId: 'm502-right-gloves' },
      { leftId: 'm502-left-followup-boundary', rightId: 'm502-right-external' },
    ],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-standard-precautions'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-prevention-standard-precautions-scenario',
    type: 'scenario_branch',
    prompt: localized(
      'Cas fictif de tournée du matin : Amine s’apprête à vérifier un pansement sec propre, puis à vider un bocal de drainage teinté de sang comportant un risque d’éclaboussure. Quel raisonnement suit les précautions standard (§8.3) ?',
      'Fictional morning-round case: Amine will first inspect a clean dry intact-skin dressing, then empty a drainage canister visibly tinged with blood and splash risk. Which reasoning honors standard precautions (§8.3)?',
      'موقف افتراضي في جولة الصباح: يستعد أمين لتفقد ضماد جاف على جلد سليم، ثم لتفريغ وعاء تصريف مدمّى يحمل خطر التناثر. أي تفكير يلتزم بالاحتياطات القياسية (§8.3)؟',
    ),
    instructions: localized(
      'Explorez un choix puis lisez le retour pédagogique.',
      'Explore a choice and review the learning debrief.',
      'استكشف خياراً وراجع الخلاصة التربوية.',
    ),
    hint: localized(
      'Combinez le socle commun (hygiène des mains avant et après chaque soin) avec des barrières ajustées à l’éclaboussure prévue, sans kit rigide unique.',
      'Combine universal hand hygiene with barrier protection scaled to expected contact and splash risk rather than a fixed kit.',
      'اجمع بين نظافة اليدين الدائمة وحواجز الحماية المتكيفة مع خطر التلامس والتناثر بدلاً من الاعتماد على مجموعة واحدة جامدة.',
    ),
    feedback: localized(
      'Ce scénario non noté exerce la modulation des barrières selon le risque d’exposition réel du soin, dans le respect des protocoles approuvés.',
      'This ungraded scenario exercises adjusting barrier protection to real exposure risk within approved institutional guidelines.',
      'يدرب هذا السيناريو غير المقيّم على ملاءمة الحماية حسب خطر التعرض الفعلي ضمن البروتوكولات المعتمدة.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Distinction entre socle universel (hygiène des mains) et barrières proportionnées au risque (§8.3).',
        'Applies universal baseline hand hygiene alongside exposure-proportional barriers (§8.3).',
        'تطبيق الأساس الشامل لنظافة اليدين مع حواجز متناسبة مع الخطر (§8.3).',
      ),
      rationale: localized(
        'Un soin sec sans contact biologique n’exige pas les mêmes barrières qu’une vidange comportant un risque de projection ; l’hygiène des mains demeure constante et l’équipement exact relève du protocole local.',
        'Inspecting a clean dry dressing differs in exposure potential from draining blood-tinged fluid with splash risk; hand hygiene stays universal while exact PPE selection follows facility rules.',
        'يختلف تفقد ضماد جاف عن تفريغ سائل مدمّى معرض للتناثر؛ وتبقى نظافة اليدين ثابتة مع اتباع البروتوكول المحلي.',
      ),
      correctiveTakeaway: localized(
        'À retenir : adapter la protection au risque réel de chaque geste évite autant la sous-protection devant une projection que le port machinal sans discernement.',
        'Takeaway: scaling protection to each task avoids both under-protecting against splashes and blind one-size-fits-all habits.',
        'الخلاصة: ملاءمة الحماية لكل فعل تمنع ضعف الوقاية أمام التناثر وتمنع العادات الآلية غير المميزة.',
      ),
      clinicalBoundary: localized(
        'Scénario pédagogique général (§8.3) : ne prescrit aucune marque d’équipement, ni séquence locale obligatoire, ni calendrier de suivi.',
        'General learning scenario (§8.3): specifies no PPE brands, local facility sequence, or follow-up timetable.',
        'سيناريو تعليمي عام (§8.3): لا يصف علامة تجارية أو تسلسلًا محلياً ملزماً أو جدول متابعة.',
      ),
      retryGuidance: localized(
        'Comparez l’adaptation proportionnée au risque de chaque soin avec l’erreur du kit uniforme insuffisant devant une projection.',
        'Contrast risk-matched barrier planning against under-protecting during splash tasks.',
        'قارن التكييف المتناسب مع خطر كل رعاية بخطأ الاكتفاء بوسيلة غير كافية أمام التناثر.',
      ),
    },
    scenarioLabel: localized('Adaptation des barrières (fictive)', 'Activity-matched precaution reasoning', 'تكييف الحواجز (افتراضي)'),
    branches: [{
      id: 'm502-scenario-branch',
      label: localized('Choix avant deux soins successifs', 'Preparation across two sequential tasks', 'التحضير قبل رعايتين متتاليتين'),
      outcomeText: localized('Comparer kit figé/insuffisant et protection proportionnée.', 'Compare rigid/insufficient kit vs risk-matched barriers.', 'قارن المجموعة الثابتة/الناقصة بالحماية المتناسبة.'),
    }],
    initialBranchId: 'm502-scenario-branch',
    terminalBranchIds: ['m502-scenario-branch'],
    fictionalCase: true,
    initialNodeId: 'm502-scenario-start',
    nodes: [{
      id: 'm502-scenario-start',
      text: localized(
        'Un collègue conseille : « Garde une simple paire de gants pour tout le tour sans t’encombrer de protection oculaire au vidage du bocal. » Que choisit Amine ?',
        'A teammate suggests: “Just keep one glove routine for both rooms—don’t bother adding splash barriers when emptying the drain.” How does Amine plan his approach?',
        'يقترح زميل: «اكتفِ بقفاز واحد في الجولتين ولا تزد واقياً للوجه عند تفريغ الوعاء.» أي خيار يختاره أمين؟',
      ),
      choices: [{
        id: 'm502-choice-uniform-shortcut',
        text: localized(
          'Appliquer exactement la même routine minimale pour les deux actes sans anticiper le risque de projection.',
          'Use the exact same minimal gear across both tasks without anticipating splash risk.',
          'تطبيق الروتين البسيط نفسه في الفعليْن دون مراعاة خطر التناثر.',
        ),
        feedback: {
          rationale: localized(
            'Le Guide p. 22 (§8.3) précise que le port d’une protection oculaire, faciale ou d’une tenue adaptée dépend justement du risque de projection ou de contact.',
            'Guide p. 22 (§8.3) explicitly links eye/face shields and protective garments to exposure and splash likelihood.',
            'يربط الدليل (ص 22 §8.3) حماية العين والوجه والمئزر باحتمال التلامس والتناثر.',
          ),
          correctiveTakeaway: localized(
            'Ne أبدًا figer le même niveau minimal de protection devant un risque d’éclaboussure.',
            'Never apply a static minimal kit when draining fluid creates splash risk.',
            'لا تثبّت الحد الأدنى من الحماية أمام فعل ينطوي على خطر التناثر.',
          ),
          clinicalBoundary: localized(
            'Le matériel précis disponible relève des procédures approuvées de chaque structure.',
            'Exact equipment choice follows approved facility procedures.',
            'يخضع اختيار المعدات الدقيقة لإجراءات المؤسسة المعتمدة.',
          ),
        },
        nextNodeId: 'm502-scenario-recovery',
      }, {
        id: 'm502-choice-matched-barriers',
        text: localized(
          'Maintenir l’hygiène des mains entre les soins et prévoir, pour la vidange exposant aux projections, les barrières adaptées selon le protocole du service.',
          'Keep strict hand hygiene between tasks and select activity-matched splash and contact barriers for draining blood-tinged fluid per approved protocols.',
          'الحفاظ على نظافة اليدين بين الفعليْن وتجهيز وسائل الحماية المناسبة لخطر التلامس والتناثر عند التفريغ وفق بروتوكول القسم.',
        ),
        feedback: {
          rationale: localized(
            'Amine respecte le socle commun (hygiène des mains) tout en ajustant les barrières au risque de projection biologique (§8.3), sans inventer de marque ni de règle locale.',
            'Amine upholds universal hand hygiene while scaling barrier modules to biological splash risk (§8.3) within approved facility rules.',
            'يحفظ أمين الأساس المشترك لنظافة اليدين ويكيّف الحواجز مع خطر التناثر البيولوجي (§8.3) وفق القواعد المعتمدة.',
          ),
          correctiveTakeaway: localized(
            'Socle constant + barrières adaptées à l’acte = cœur des précautions standard.',
            'Universal baseline + task-matched protection = core principle of standard precautions.',
            'أساس دائم + حماية متناسبة مع النشاط = جوهر الاحتياطات القياسية.',
          ),
          clinicalBoundary: localized(
            'N’impose aucune marque commerciale ni ordre non validé (les détails locaux restent du ressort institutionnel).',
            'Specifies no commercial brands or unapproved sequences; facility SOPs govern local choices.',
            'لا يفرض علامة تجارية أو ترتيباً غير معتمد؛ إذ تعود التفاصيل لإجراءات المؤسسة.',
          ),
        },
        nextNodeId: 'm502-scenario-second-step',
      }],
    }, {
      id: 'm502-scenario-recovery',
      text: localized(
        'Arrivé devant le bocal plein et agité, Amine hésite un instant avant d’ouvrir le raccord. Quelle décision corrige la situation avant le geste ?',
        'At the bedside facing the sloshing blood-tinged canister, Amine pauses before opening the valve. How does he adjust safely before acting?',
        'أمام وعاء التصريف المدمّى قبل فتح الصمام، يتوقف أمين لحظةً. أي قرار يصحح المسار قبل البدء؟',
      ),
      choices: [{
        id: 'm502-choice-pause-and-equip',
        text: localized(
          'Mettre la vidange en pause pour pratiquer l’hygiène des mains et ajuster les barrières de protection adaptées avant d’ouvrir le raccord.',
          'Pause before opening the drain, perform hand hygiene, and put on the activity-matched splash and contact barriers per unit policy.',
          'التريث قبل فتح الصمام لإجراء نظافة اليدين وارتداء وسائل الحماية المتناسبة مع خطر التناثر والتلامس وفق إجراء القسم.',
        ),
        feedback: {
          rationale: localized(
            'Corriger son niveau de protection avant l’exposition potentielle évite d’ouvrir un circuit à risque sans barrière oculaire ou faciale (§8.3).',
            'Scaling protection upward before opening a splash-prone drain restores safe alignment with Guide §8.3.',
            'تعديل الحماية قبل فتح مصدر التناثر يتيح تطبيق الاحتياطات القياسية (§8.3) وتفادي التعرض المباشر.',
          ),
          correctiveTakeaway: localized(
            'Il est toujours temps de s’ajuster AVANT le geste à risque.',
            'It is never too late to scale barriers upward BEFORE starting the splash-prone step.',
            'يمكن دائماً تعديل الحماية نحو المستوى المناسب قبل بدء الفعل المعرّض للتناثر.',
          ),
          clinicalBoundary: localized(
            'Le matériel précis choisi suit les protocoles approuvés de l’établissement.',
            'Exact protective items follow approved facility procedures.',
            'يخضع اختيار المستلزمات الدقيقة لإجراءات المؤسسة المعتمدة.',
          ),
        },
        nextNodeId: 'm502-scenario-safe-end',
      }, {
        id: 'm502-choice-rush-anyway',
        text: localized(
          'Ouvrir rapidement le robinet en retenant sa respiration avec la seule paire de gants déjà portée.',
          'Open the valve quickly with just the same gloves and lean back instead of adding splash protection.',
          'فتح الصمام بسرعة والاكتفاء بالقفاز نفسه دون إضافة حماية للوجه أو العين.',
        ),
        feedback: {
          rationale: localized(
            'Se pencher en arrière ou compter sur la vitesse ne protège pas les muqueuses contre une éclaboussure (§8.3 p. 22).',
            'Speed and leaning back do not shield mucous membranes against fluid splash (§8.3 p. 22).',
            'السرعة أو الابتعاد بالرأس لا يحميان الأغشية المخاطية من التناثر البيولوجي (§8.3 ص 22).',
          ),
          correctiveTakeaway: localized(
            'Ne أبدًا compter sur l’adresse ou la rapidité pour remplacer une barrière de projection.',
            'Never substitute rushing or posture for facial/eye splash barriers when needed.',
            'لا تعتمد أبداً على السرعة بديلاً عن حواجز حماية العين والوجه عند وجود خطر التناثر.',
          ),
          clinicalBoundary: localized(
            'Aucune marque ni séquence locale non validée n’est prescrite ici.',
            'Specifies no product brand or unapproved sequence.',
            'لا يحدد أي علامة تجارية أو تسلسل غير معتمد.',
          ),
        },
        nextNodeId: 'm502-scenario-unsafe-end',
      }],
    }, {
      id: 'm502-scenario-second-step',
      text: localized(
        'Entre le pansement sec propre et la chambre voisine du drainage, Amine est interrompu brièvement dans le couloir. Que fait-il avant de préparer le soin exposant aux projections ?',
        'Between checking the clean dry dressing and heading to the drain task, Amine answers a brief hallway question. What stays mandatory between patients/tasks?',
        'بين تفقد الضماد الجاف والانتقال لتفريغ الوعاء، يتلقى أمين استفساراً سريعاً في الرواق. ما الخطوة الثابتة بين الرعايتين؟',
      ),
      choices: [{
        id: 'm502-choice-hygiene-between-tasks',
        text: localized(
          'Réaliser l’hygiène des mains avant d’équiper les barrières adaptées à la vidange, même si le soin précédent était sec.',
          'Perform hand hygiene before putting on splash-matched barriers for the drain task, even though the first task was clean and dry.',
          'إجراء نظافة اليدين قبل تجهيز حواجز الحماية للتفريغ حتى لو كان النشاط السابق جافاً ونظيفاً.',
        ),
        feedback: {
          rationale: localized(
            'L’hygiène des mains constitue le socle constant avant et après chaque soin (§8.3), indépendamment du port préalable de gants ou d’un pansement propre.',
            'Hand hygiene remains universal before and after every patient care interaction (§8.3), regardless of how clean the prior task looked.',
            'تبقى نظافة اليدين ركيزةً ثابتة قبل كل رعاية وبعدها (§8.3) بصرف النظر عن بساطة النشاط السابق.',
          ),
          correctiveTakeaway: localized(
            'Le socle commun (hygiène des mains) ne saute أبدًا entre deux tâches, même non sanglantes.',
            'Universal hand hygiene is never skipped between care tasks, even when the first task is dry.',
            'لا تُختصر نظافة اليدين أبداً بين رعايتين حتى لو كانت الأولى جافة وخالية من الدم.',
          ),
          clinicalBoundary: localized(
            'Rappel de principe général ; les modalités d’application suivent le protocole de service.',
            'General principle aligned with §8.3; exact product choices follow facility policy.',
            'مبدأ عام متوافق مع §8.3 وتخضع تفاصيل التطبيق لبروتوكول المؤسسة.',
          ),
        },
        nextNodeId: 'm502-scenario-safe-end',
      }, {
        id: 'm502-choice-skip-hygiene-same-gloves',
        text: localized(
          'Enchaîner directement sans hygiène des mains intermédiaire puisque le pansement précédent ne saignait pas.',
          'Proceed directly to empty the canister without intermediate hand hygiene since the prior dressing was dry.',
          'الانتقال مباشرة للتفريغ دون نظافة اليدين ما دام الضماد السابق جافاً ولم يلامس دماً.',
        ),
        feedback: {
          rationale: localized(
            'Sauter l’hygiène des mains entre deux soins rompt le socle même des précautions standard (§8.3).',
            'Skipping hand hygiene between tasks breaks the foundational layer of standard precautions (§8.3).',
            'إغفال نظافة اليدين بين الرعايتين يكسر الأساس المشترك للاحتياطات القياسية (§8.3).',
          ),
          correctiveTakeaway: localized(
            'Un soin sec ne dispense أبدًا de l’hygiène des mains avant la prise en charge suivante.',
            'A dry initial task never removes the requirement for hand hygiene before the next care step.',
            'الرعاية الجافة الأولى لا تعفي أبداً من نظافة اليدين قبل الإجراء التالي.',
          ),
          clinicalBoundary: localized(
            'Aucun produit ni technique particulière n’est imposé hors protocole validé.',
            'Specifies no product or unapproved sequence.',
            'لا يفرض مستحضراً معيناً خارج البروتوكول المعتمد.',
          ),
        },
        nextNodeId: 'm502-scenario-unsafe-end',
      }],
    }, {
      id: 'm502-scenario-unsafe-end',
      text: localized('Sous-estimation du risque de projection.', 'Under-protection against splash risk.', 'تقدير ناقص لخطر التناثر.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Les précautions standard ne se réduisent pas à un réflexe identique sans examen du risque de projection : évaluez chaque geste avant d’agir.',
          'Standard precautions are never a blind single-kit habit—assess contact and splash potential before each task.',
          'لا تقتصر الاحتياطات القياسية على عادة واحدة جامدة؛ بل يُقدَّر خطر التلامس والتناثر قبل كل إجراء.',
        ),
      },
    }, {
      id: 'm502-scenario-safe-end',
      text: localized('Précautions proportionnées et raisonnement sûr.', 'Proportional protection and sound precaution reasoning.', 'وقاية متناسبة وتفكير سليم في الاحتياطات.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Vous articulez hygiène des mains constante, analyse du risque d’éclaboussure et respect des protocoles approuvés.',
          'You aligned consistent hand hygiene, splash-risk awareness, and respect for facility-approved PPE procedures.',
          'ربطت نظافة اليدين المستمرة بتقدير خطر التناثر واحترام البروتوكولات المعتمدة.',
        ),
      },
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-standard-precautions'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-prevention-sharps-workspace',
    type: 'mcq',
    prompt: localized(
      'Pourquoi le Guide (p. 22, §8.3) relie-t-il l’absence de recapuchonnage au placement préalable d’un collecteur adapté à proximité ?',
      'Why does the Guide (p. 22, §8.3) pair avoiding recapping with positioning a suitable sharps collector nearby beforehand?',
      'لماذا يربط الدليل (ص 22، §8.3) بين تجنب إعادة التغطية وتوفير حاوية مناسبة قريبة مسبقاً؟',
    ),
    instructions: localized('Choisissez une réponse.', 'Choose one answer.', 'اختر إجابة واحدة.'),
    hint: localized(
      'Reliez l’aménagement du poste avant le soin (collecteur proche non surchargé) à la suppression des manipulations à risque après le soin.',
      'Connect advance workspace setup (close un-overfilled collector) to eliminating risky post-act sharp handling.',
      'اربط تجهيز مكان العمل قبل الإجراء (حاوية قريبة غير مملوءة بإفراط) بتفادي مناولة الأداة الحادة بعد الإجراء.',
    ),
    feedback: localized(
      'Le guide relie l’organisation matérielle du poste (collecteur adéquat proche non surchargé) à la suppression du recapuchonnage et du désassemblage manuel ; l’application suit les protocoles approuvés.',
      'The guide connects workstation setup (close un-overfilled collector) with removing pressure to recap or manually disconnect; local rollout follows approved procedures.',
      'يربط الدليل تجهيز مكان العمل (حاوية قريبة غير ممتلئة بإفراط) بإلغاء الحاجة لإعادة التغطية أو الفصل اليدوي؛ ويخضع التطبيق للإجراءات المعتمدة.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Compréhension du lien système entre ergonomie du poste et non-manipulation (§8.3).',
        'Understands how workstation readiness supports non-manipulation safety habits (§8.3).',
        'فهم العلاقة التنظيمية بين تجهيز مكان العمل وتجنب المناولة اليدوية (§8.3).',
      ),
      rationale: localized(
        'Disposer d’un collecteur adapté à portée de main et non surchargé permet l’élimination directe sans transport risqué, sans recapuchonnage ni désassemblage manuel (p. 22 §8.3).',
        'Keeping an un-overfilled collector within arm’s reach enables direct disposal without risky carrying, recapping, or two-handed disconnection (p. 22 §8.3).',
        'إبقاء حاوية مناسبة قريبة وغير مملوءة بإفراط يمكّن من التخلص الفوري دون تنقل خطر أو إعادة تغطية أو فصل يدوي (ص 22 §8.3).',
      ),
      distractorExplanation: localized(
        'Recapuchonner systématiquement ou désadapter manuellement expose les mains à l’aiguille, tandis que l’apprenant ne définit pas seul les circuits de déchets institutionnels.',
        'Routine recapping or manual disconnection risks hand injury, and learners never invent facility waste routes alone.',
        'إعادة التغطية الدائمة أو الفصل اليدوي يعرضان اليد للوخز، ولا يحدد المتعلم مسار النفايات المؤسسي بمفرده.',
      ),
      correctiveTakeaway: localized(
        'À retenir : anticiper le collecteur proche avant l’acte évite d’avoir à recapuchonner ou désadapter à la main.',
        'Takeaway: having the sharps container within reach before the act removes pressure to recap or carry bare sharps.',
        'الخلاصة: توفير الحاوية القريبة قبل الإجراء يغني عن إعادة التغطية أو حمل الأداة الحادة.',
      ),
      clinicalBoundary: localized(
        'Cette activité ne définit aucun équipement, geste de manipulation ou circuit local de déchets ; les éventuelles exceptions de politique restent soumises à validation clinique officielle.',
        'This activity defines no equipment, handling sequence, or local waste route; any policy exceptions stay pending official clinical adjudication.',
        'لا يحدد هذا النشاط معدات أو خطوة مناولة أو مساراً محلياً للنفايات، وتبقى الاستثناءات رهن البت السريري الرسمي.',
      ),
      retryGuidance: localized(
        'Cherchez l’option qui relie directement proximité du collecteur et suppression du recapuchonnage sans inventer de circuit.',
        'Select the option linking close container readiness directly with eliminating recapping without inventing waste rules.',
        'اختر العبارة التي تربط بين قرب الحاوية قبل البدء وتفادي إعادة التغطية دون اختراع مسارات.',
      ),
    },
    options: [{
      id: 'sharps-prevention-principles',
      text: localized(
        'Parce qu’un collecteur adapté à portée de main (non surchargé) permet d’éliminer l’objet sans contact et supprime la tentation de recapuchonner.',
        'Because having a suitable, un-overfilled collector within arm’s reach enables direct no-touch disposal and removes pressure to recap.',
        'لأن توفير حاوية مناسبة قريبة وغير مملوءة بإفراط يتيح التخلص الفوري دون لمس ويمنع الحاجة لإعادة التغطية.',
      ),
    }, {
      id: 'sharps-recap-by-default',
      text: localized(
        'Pour obliger le soignant à recapuchonner systématiquement avant de sortir de la chambre.',
        'To require recapping every needle before leaving a patient room.',
        'لإلزام الممرض بإعادة تغطية كل إبرة قبل مغادرة الغرفة.',
      ),
    }, {
      id: 'sharps-disposal-by-learner',
      text: localized(
        'Afin que chaque stagiaire conçoive lui-même un circuit de tri des déchets propre au service.',
        'So every trainee independently invents a ward waste-sorting circuit.',
        'لكي يبتكر كل متدرب مسار فرز نفايات خاصاً بالقسم بنفسه.',
      ),
    }, {
      id: 'sharps-manual-disassembly',
      text: localized(
        'Pour permettre de désadapter manuellement chaque aiguille à deux mains avant élimination.',
        'To allow manually disconnecting every needle with both hands before disposal.',
        'لإتاحة فصل كل إبرة يدوياً باليدين قبل التخلص من المحقنة.',
      ),
    }],
    correctOptionId: 'sharps-prevention-principles',
    optionFeedback: [{
      optionId: 'sharps-prevention-principles',
      explanation: localized(
        'Exact. La sécurité matérielle du poste (collecteur adéquat proche) conditionne le respect réel des pratiques sans contact ni recapuchonnage (§8.3).',
        'Correct. Workstation readiness (nearby suitable collector) directly supports avoiding recapping and using no-touch habits (§8.3).',
        'صحيح. تجهيز مكان العمل بحاوية مناسبة قريبة يدعم عملياً تجنب إعادة التغطية واستخدام تقنيات عدم اللمس (§8.3).',
      ),
    }, {
      optionId: 'sharps-recap-by-default',
      explanation: localized(
        'Le guide indique de ne pas recapuchonner les aiguilles.',
        'The guide says not to recap needles.',
        'ينص الدليل على عدم إعادة تغطية الإبر.',
      ),
    }, {
      optionId: 'sharps-disposal-by-learner',
      explanation: localized(
        'La leçon ne délègue pas la définition d’un circuit local à l’apprenant.',
        'The lesson does not ask learners to define a local disposal route.',
        'لا يطلب الدرس من المتعلم تحديد مسار محلي للتخلص من النفايات.',
      ),
    }, {
      optionId: 'sharps-manual-disassembly',
      explanation: localized(
        'La page 22 (§8.3) demande explicitement d’éviter de désadapter manuellement les aiguilles.',
        'Page 22 (§8.3) explicitly advises against manual needle disconnection.',
        'تنص ص 22 (§8.3) صراحة على تجنب فصل الإبر يدوياً.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-sharps-workspace'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-prevention-sharps-classification',
    type: 'multi_select',
    prompt: localized(
      'Sur le poste de soins fictif, cochez les trois repères de sécurité conformes à la page 22 (§8.3) du Guide national (sans inventer de politique locale).',
      'At the fictional bedside workstation, select the three safety principles aligned with Guide page 22 (§8.3) without inventing local facility policies.',
      'في محطة العلاج الافتراضية، اختر المبادئ الثلاثة الموافقة للدليل (ص 22، §8.3) دون اختراع سياسات محلية.',
    ),
    instructions: localized(
      'Sélectionnez exactement les trois repères validés par le §8.3.',
      'Select all three principles cited in §8.3.',
      'اختر العناصر الثلاثة الواردة في §8.3.',
    ),
    hint: localized(
      'Retenez : sans contact / non-désassemblage manuel, collecteur adéquat à portée de main, et vigilance sur le non-débordement — écartez le recapuchonnage.',
      'Keep: no-touch / avoid manual disconnection, suitable container within reach, and do not overfill—exclude routine recapping.',
      'احتفظ بتقنية عدم اللمس وتجنب الفصل اليدوي، وتوفير حاوية قريبة، وعدم ملئها بإفراط — واستبعد إعادة التغطية.',
    ),
    feedback: localized(
      'Ces trois conditions associent gestes sans contact et aménagement immédiat du poste pour éviter toute manipulation inutile d’objet piquant.',
      'These three conditions combine no-touch handling with immediate workstation setup to reduce unnecessary sharps contact.',
      'تجمع هذه العناصر الثلاثة بين عدم اللمس وتجهيز مكان العمل مسبقاً لتقليل ملامسة الأدوات الحادة.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Sélection complète des repères organisationnels et sans contact du §8.3.',
        'Selects all three organizational and no-touch sharps-safety points from §8.3.',
        'اختيار المبادئ الثلاثة لتنظيم العمل وتجنب اللمس من §8.3.',
      ),
      rationale: localized(
        'Guide p. 22 §8.3 regroupe : éviter de recapuchonner/désadapter à la main, favoriser les techniques sans contact, placer un collecteur adapté à proximité et ne pas le surcharger.',
        'Guide p. 22 §8.3 groups avoiding manual disconnection/recapping, preferring no-touch technique, keeping a container close by, and preventing overfill.',
        'يجمع الدليل ص 22 §8.3 بين تجنب إعادة التغطية والفصل اليدوي وتفضيل عدم اللمس وإبقاء حاوية قريبة دون ملء مفرط.',
      ),
      distractorExplanation: localized(
        'Recapuchonner l’aiguille dès qu’un collecteur est éloigné reste contraire au principe général du §8.3.',
        'Recapping needles whenever a bin is out of reach conflicts with the §8.3 principle; adjust container placement beforehand instead.',
        'إعادة تغطية الإبرة عند بُعد الحاوية يخالف مبدأ §8.3، والحل هو تجهيز الحاوية قريباً قبل البدء.',
      ),
      correctiveTakeaway: localized(
        'Anticiper le collecteur avant l’acte rend inutiles le transport à nu et le recapuchonnage.',
        'Preparing the sharps collector before care prevents walking with exposed sharps or recapping.',
        'تجهيز الحاوية قبل البدء يمنع التنقل بأداة مكشوفة أو محاولة إعادة تغطيتها.',
      ),
      clinicalBoundary: localized(
        'Ne valide aucun dispositif de sécurité particulier ni exception éventuelle de politique locale ; toute dérogation reste en attente de revue clinique.',
        'Endorses no specific commercial device or potential local policy exception; any exception remains pending clinical adjudication.',
        'لا يقرّ جهازاً محدداً أو استثناءً محلياً؛ وتبقى أي استثناءات قيد البت السريري الرسمي.',
      ),
      retryGuidance: localized(
        'Relisez la liste comparative de la leçon : éliminez le choix qui propose de recapuchonner.',
        'Check the lesson comparison table and exclude the choice that suggests recapping.',
        'راجع جدول المقارنة في الدرس واستبعد الخيار الذي يقترح إعادة التغطية.',
      ),
    },
    options: [{
      id: 'm503-no-touch-no-disconnect',
      text: localized(
        'Privilégier les techniques sans contact et éviter de désadapter manuellement l’aiguille.',
        'Prefer no-touch techniques and avoid manual needle disconnection.',
        'تفضيل تقنيات عدم اللمس وتجنب فصل الإبرة يدوياً.',
      ),
    }, {
      id: 'm503-nearby-container',
      text: localized(
        'Disposer d’un collecteur adéquat à portée de main au poste de travail.',
        'Keep a suitable sharps collector within arm’s reach at the workspace.',
        'توفير حاوية مناسبة للأدوات الحادة في متناول اليد في مكان العمل.',
      ),
    }, {
      id: 'm503-no-overfill',
      text: localized(
        'Éviter de surcharger le collecteur au-delà de sa limite prévue.',
        'Avoid overfilling the sharps collector past its intended limit.',
        'تجنب ملء حاوية الأدوات الحادة أكثر من حدها المخصص.',
      ),
    }, {
      id: 'm503-recap-if-far',
      text: localized(
        'Recapuchonner l’aiguille à la main si le collecteur est dans une autre pièce.',
        'Manually recap the needle whenever the sharps bin sits in another room.',
        'إعادة تغطية الإبرة باليد إذا كانت الحاوية في قاعة أخرى.',
      ),
    }],
    correctOptionIds: [
      'm503-no-touch-no-disconnect',
      'm503-nearby-container',
      'm503-no-overfill',
    ],
    minimumSelections: 3,
    maximumSelections: 3,
    optionFeedback: [{
      optionId: 'm503-no-touch-no-disconnect',
      explanation: localized(
        'Conforme au §8.3 p. 22 : les techniques sans contact et l’absence de désassemblage manuel limitent la manipulation à risque.',
        'Matches §8.3 p. 22: no-touch technique and avoiding manual disconnection reduce hand-near-sharp hazard.',
        'يوافق §8.3 ص 22: تقنيات عدم اللمس وتجنب الفصل اليدوي تقلل مخاطر اليد قرب الأداة.',
      ),
    }, {
      optionId: 'm503-nearby-container',
      explanation: localized(
        'Exact : un collecteur adéquat à proximité évite le transport risqué d’objets piquants.',
        'Correct: a nearby suitable container prevents risky walking or delays with exposed sharps.',
        'صحيح: توفر حاوية قريبة يمنع التنقل الخطر بالأداة المكشوفة.',
      ),
    }, {
      optionId: 'm503-no-overfill',
      explanation: localized(
        'Exact : le Guide (§8.3) demande explicitement d’éviter de trop remplir le collecteur.',
        'Correct: Guide §8.3 explicitly cautions against overfilling sharps containers.',
        'صحيح: ينبه الدليل (§8.3) صراحة إلى عدم ملء الحاوية أكثر من اللازم.',
      ),
    }, {
      optionId: 'm503-recap-if-far',
      explanation: localized(
        'Le Guide demande de ne pas recapuchonner ; il convient d’organiser la présence du collecteur près du soin avant de commencer.',
        'The Guide prohibits recapping; bring an appropriate container close before beginning care rather than recapping.',
        'ينص الدليل على عدم إعادة التغطية؛ بل ينبغي توفير الحاوية قريباً قبل بدء الرعاية.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-sharps-workspace'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-prevention-sharps-workspace-scenario',
    type: 'scenario_branch',
    prompt: localized(
      'Cas fictif en chambre : Leila entre avec un plateau pour un prélèvement, mais remarque que le collecteur de la chambre est presque plein et que le chariot propre se trouve dans le couloir. Que fait-elle avant de piquer ?',
      'Fictional bedside scenario: Leila brings a tray for a venipuncture but sees the room collector is nearly at its fill line while the spare container sits down the corridor. What does she do before uncapping?',
      'موقف افتراضي بغرفة المريض: تدخل ليلى بصينية لسحب عينة دم فتلاحظ أن حاوية الغرفة تكاد تمتلئ وأن الحاوية الاحتياطية في الرواق. ماذا تفعل قبل بدء السحب؟',
    ),
    instructions: localized(
      'Explorez un choix puis lisez l’analyse de prévention en amont.',
      'Explore a choice and review the upstream-prevention debrief.',
      'استكشف خياراً وراجع خلاصة الوقاية الاستباقية.',
    ),
    hint: localized(
      'Réglez la disponibilité d’un collecteur adapté non surchargé à portée de main AVANT d’utiliser l’aiguille — pour n’avoir ni à marcher aiguille à la main ni à recapuchonner.',
      'Set up an un-overfilled suitable sharps collector within arm’s reach BEFORE handling the needle so recapping or hallway carry never arise.',
      'وفر حاوية مناسبة غير ممتلئة بإفراط في متناول اليد قبل استخدام الإبرة لتفادي التنقل بأداة مكشوفة أو محاولة التغطية.',
    ),
    feedback: localized(
      'Ce scénario non noté montre que l’aménagement préalable du poste rend naturellement évitables les manipulations à risque après le soin.',
      'This ungraded scenario shows how preparing the workstation beforehand prevents post-care sharps hazards.',
      'يوضح هذا السيناريو غير المقيّم كيف يقي التجهيز المسبق لمكان العمل من مخاطر المناولة بعد الإجراء.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Anticipation ergonomique du collecteur avant le geste plutôt que correction improvisée après usage.',
        'Prepares sharps container placement prior to puncture instead of improvising afterward.',
        'تجهيز مسبق لمكان الحاوية قبل الوخز بدلاً من التصرف المرتجل بعد الاستعمال.',
      ),
      rationale: localized(
        'Commencer un soin piquant près d’un collecteur plein ou éloigné crée précisément la pression menant au recapuchonnage ou au forçage du couvercle — deux risques cités au §8.3 p. 22.',
        'Starting a sharps procedure next to an overfilled or distant collector drives recapping or forced insertion—hazards addressed by §8.3 p. 22.',
        'البدء بالإجراء مع حاوية ممتلئة أو بعيدة يدفع لاحقاً لإعادة التغطية أو الضغط داخل الحاوية، وهما خطران ينبّه لهما §8.3 ص 22.',
      ),
      correctiveTakeaway: localized(
        'À retenir : vérifiez le collecteur adéquat à portée de main et sous le repère de remplissage AVANT d’ouvrir l’aiguille.',
        'Takeaway: confirm a close, un-overfilled sharps collector is at arm’s reach BEFORE opening the needle.',
        'الخلاصة: تأكد من وجود حاوية مناسبة قريبة وغير مملوءة بإفراط قبل فتح الإبرة.',
      ),
      clinicalBoundary: localized(
        'Scénario limité aux principes §8.3 : ne fixe ni circuit local de déchets, ni marque de boîte, ni dérogation exceptionnelle en attente d’arbitrage clinique.',
        'Stays within §8.3 principles: sets no local waste route, box brand, or exceptional recapping policy awaiting clinical review.',
        'يلتزم بمبادئ §8.3 فقط دون تحديد مسار محلي للنفايات أو نوع حاوية أو استثناءات قيد المراجعة السريرية.',
      ),
      retryGuidance: localized(
        'Comparez l’anticipation du poste avant le soin avec la situation bloquée aiguille usagée en main.',
        'Contrast arranging the container before the draw against being stuck holding an exposed used needle.',
        'قارن تجهيز الحاوية قبل البدء بالوقوع لاحقاً في حرج حمل إبرة مستعملة مكشوفة.',
      ),
    },
    scenarioLabel: localized('Anticipation du poste de soins (fictive)', 'Pre-procedure sharps setup', 'تجهيز مسبق لمكان العمل (افتراضي)'),
    branches: [{
      id: 'm503-scenario-branch',
      label: localized('Vérification avant l’acte', 'Pre-draw check', 'التحقق قبل الإجراء'),
      outcomeText: localized('Comparer aménagement préalable et risque après prélèvement.', 'Compare advance setup vs post-draw hazard.', 'قارن التجهيز المسبق بخطر ما بعد السحب.'),
    }],
    initialBranchId: 'm503-scenario-branch',
    terminalBranchIds: ['m503-scenario-branch'],
    fictionalCase: true,
    initialNodeId: 'm503-scenario-start',
    nodes: [{
      id: 'm503-scenario-start',
      text: localized(
        'Avant même d’ouvrir l’aiguille, Leila voit le collecteur déjà plein au seuil et l’autre trop loin. Que décide-t-elle ?',
        'Before opening the needle, Leila notices the room sharps collector is full at its threshold and the spare sits too far away. What does she decide?',
        'قبل فتح الإبرة، ترى ليلى الحاوية بالحد الأقصى للامتلاء والأخرى بعيدة. ماذا تقرر؟',
      ),
      choices: [{
        id: 'm503-choice-proceed-anyway',
        text: localized(
          'Piquer d’abord et prévoir de recapuchonner à la main ou de marcher jusqu’au couloir ensuite.',
          'Draw blood first and plan to hand-recap or carry the bare needle into the corridor afterward.',
          'سحب العينة أولاً ثم محاولة إعادة التغطية باليد أو المشي بالإبرة نحو الرواق.',
        ),
        feedback: {
          rationale: localized(
            'Le Guide (§8.3 p. 22) proscrit le recapuchonnage et demande un collecteur adapté à proximité et non surchargé ; agir à la hâte déplace le danger après le geste.',
            'Guide §8.3 p. 22 rejects recapping and requires a nearby, un-overfilled collector; rushing pushes risk to post-draw handling.',
            'يرفض الدليل (§8.3 ص 22) إعادة التغطية ويوصي بحاوية قريبة غير مملوءة بإفراط؛ والتسرع ينقل الخطر لما بعد السحب.',
          ),
          correctiveTakeaway: localized(
            'Ne أبدًا démarrer un soin piquant avec un point d’élimination indisponible ou déjà plein.',
            'Never start a sharps procedure without a safe, close, un-overfilled collector ready.',
            'لا تبدأ إجراءً بأداة حادة قبل جاهزية حاوية قريبة آمنة غير ممتلئة.',
          ),
          clinicalBoundary: localized(
            'Respecte les limites du §8.3 sans introduire ni politique locale ni exception non arbitrée.',
            'Preserves §8.3 bounds without introducing local disposal policy or unreviewed exceptions.',
            'يحفظ حدود §8.3 دون إدخال مسار محلي أو استثناء غير محكّم.',
          ),
        },
        nextNodeId: 'm503-scenario-recovery',
      }, {
        id: 'm503-choice-position-collector',
        text: localized(
          'Prendre deux minutes avant de commencer pour positionner un collecteur adapté et non surchargé à portée de main (selon la procédure du service).',
          'Take a moment before starting to position an appropriate, un-overfilled sharps collector within arm’s reach per approved ward setup.',
          'أخذ لحظة قبل البدء لتجهيز حاوية مناسبة غير ممتلئة بإفراط في متناول اليد وفق تنظيم القسم المعتمد.',
        ),
        feedback: {
          rationale: localized(
            'En plaçant le collecteur proche avant l’acte, Leila rend immédiate l’élimination sans contact, sans désassemblage manuel et sans pression de recapuchonnage (§8.3).',
            'Positioning a non-overfilled collector close beforehand allows immediate no-touch disposal with zero manual disconnection or recapping (§8.3).',
            'توفير حاوية قريبة غير مملوءة بإفراط قبل الإجراء يتيح التخلص الفوري دون لمس أو فصل يدوي أو إعادة تغطية (§8.3).',
          ),
          correctiveTakeaway: localized(
            'La prévention des AES par piquants commence AVANT l’ouverture du matériel.',
            'Sharps injury prevention begins BEFORE uncapping the device.',
            'الوقاية من إصابات الأدوات الحادة تبدأ قبل فتح الأداة.',
          ),
          clinicalBoundary: localized(
            'Le circuit de remplacement des collecteurs et le choix exact du matériel suivent la procédure locale approuvée.',
            'Container replacement logistics and specific hardware choices follow approved facility procedures.',
            'يخضع تبديل الحاويات واختيار نوعها لإجراءات المؤسسة المعتمدة.',
          ),
        },
        nextNodeId: 'm503-scenario-post-draw',
      }],
    }, {
      id: 'm503-scenario-recovery',
      text: localized(
        'Leila tient encore le matériel fermé : elle voit le repère de remplissage atteint dans la boîte de la chambre. Quelle décision évite l’accident avant de piquer ?',
        'The needle is still sealed when Leila sees the room collector has reached its fill threshold. What prevents a post-draw hazard before she begins?',
        'ما تزال الإبرة مغلفة حين تتأكد ليلى من امتلاء حاوية الغرفة. أي قرار يمنع المخاطرة قبل الوخز؟',
      ),
      choices: [{
        id: 'm503-choice-fetch-ready-bin',
        text: localized(
          'Installer d’abord un collecteur conforme et non plein à portée de main (selon l’organisation du service) avant d’ouvrir l’aiguille.',
          'Bring an available, un-overfilled collector within arm’s reach per unit organization BEFORE opening the needle.',
          'تجهيز حاوية متاحة غير مملوءة في متناول اليد وفق تنظيم القسم قبل فتح الإبرة.',
        ),
        feedback: {
          rationale: localized(
            'Régler la disponibilité du collecteur tant que l’aiguille reste protégée évite de forcer un couvercle plein ou de marcher aiguille nue (§8.3).',
            'Arranging a safe collector while the needle is still sterile eliminates rushing, forcing an overfilled bin, or corridor carry (§8.3).',
            'تهيئة الحاوية قبل فتح الإبرة تلغي الضغط نحو الحشو القسري أو حمل الإبرة المكشوفة في الرواق (§8.3).',
          ),
          correctiveTakeaway: localized(
            'Pause pré-geste = zéro aiguille usagée en main sans point d’élimination sûr.',
            'Pre-act setup eliminates ending a draw with nowhere safe to drop the sharp.',
            'التحضير المسبق يمنع انتهاء السحب دون مكان آمن للتخلص الفوري.',
          ),
          clinicalBoundary: localized(
            'Le remplacement et l’évacuation des conteneurs pleins suivent le circuit validé du service.',
            'Full-container replacement follows validated unit workflows.',
            'يخضع تبديل الحاويات الممتلئة لإجراءات القسم المعتمدة.',
          ),
        },
        nextNodeId: 'm503-scenario-safe-end',
      }, {
        id: 'm503-choice-force-overfilled-bin',
        text: localized(
          'Réaliser le prélèvement quand même et compter tasser légèrement le haut du collecteur plein ensuite.',
          'Draw the sample anyway and plan to push the used needle gently into the full collector afterward.',
          'تنفيذ السحب رغم الامتلاء ومحاولة إدخال الإبرة المستعملة بالضغط لاحقاً.',
        ),
        feedback: {
          rationale: localized(
            'Le Guide p. 22 (§8.3) souligne de ne pas trop remplir les collecteurs : forcer une boîte pleine expose à la piqûre en retour ou au dépassement d’aiguille.',
            'Guide p. 22 (§8.3) warns against overfilling collectors; pushing sharps into a full box creates direct puncture risk.',
            'ينبه الدليل ص 22 (§8.3) إلى عدم ملء الحاويات بإفراط؛ فإدخال أداة في حاوية ممتلئة يعرض للوخز المباشر.',
          ),
          correctiveTakeaway: localized(
            'Un collecteur plein au seuil n’est plus utilisable : ne أبدًا tasser ni forcer l’ouverture.',
            'An overfilled bin must never be forced or tapped down.',
            'الحاوية الممتلئة لا تُستعمل ولا يُضغط محتواها أبداً.',
          ),
          clinicalBoundary: localized(
            'Reste dans les principes §8.3 sans inventer de circuit local.',
            'Bounded strictly to §8.3 principles.',
            'يلتزم بمبادئ §8.3 دون وصف مسار محلي.',
          ),
        },
        nextNodeId: 'm503-scenario-risk-end',
      }],
    }, {
      id: 'm503-scenario-post-draw',
      text: localized(
        'Le collecteur adapté est à portée de main et le prélèvement vient de se terminer. Un bip retentit dans le poste : que fait Leila avec l’aiguille usagée ?',
        'With a safe collector within arm’s reach, Leila finishes the draw just as a call bell chimes in the corridor. What does she do immediately with the used needle?',
        'أنهت ليلى السحب والحاوية الآمنة بمتناول يدها بينما رنّ الجرس في الرواق. ماذا تفعل فوراً بالإبرة المستعملة؟',
      ),
      choices: [{
        id: 'm503-choice-direct-disposal',
        text: localized(
          'Éliminer immédiatement l’ensemble dans le collecteur proche sans contact, sans recapuchonner ni désadapter à la main avant de répondre au poste.',
          'Drop it directly no-touch into the nearby collector without recapping or manual disconnection before stepping out.',
          'التخلص الفوري منها في الحاوية القريبة دون لمس أو إعادة تغطية أو فصل يدوي قبل مغادرة الغرفة.',
        ),
        feedback: {
          rationale: localized(
            'L’élimination immédiate sans contact, sans recapuchonnage et sans désassemblage manuel au point d’utilisation concrétise directement le §8.3 p. 22.',
            'Immediate no-touch disposal without recapping or manual disconnection at point of use fulfills Guide §8.3 p. 22 even under interruption.',
            'التخلص الفوري دون لمس أو إعادة تغطية أو فصل يدوي يطبق الدليل §8.3 ص 22 حتى مع وجود مقاطعة.',
          ),
          correctiveTakeaway: localized(
            'Même pressée par une alerte, l’élimination directe sans contact passe avant de quitter le lit.',
            'Even when interrupted, direct point-of-use disposal comes before stepping away.',
            'حتى مع الاستعجال، التخلص المباشر في نقطة الاستعمال يسبق مغادرة المريض.',
          ),
          clinicalBoundary: localized(
            'Aucune marque d’aiguille sécurisée ni politique exceptionnelle non arbitrée n’est prescrite.',
            'Prescribes no commercial device brand or unreviewed policy.',
            'لا يحدد علامة تجارية أو استثناءً غير معتمد.',
          ),
        },
        nextNodeId: 'm503-scenario-safe-end',
      }, {
        id: 'm503-choice-leave-on-tray',
        text: localized(
          'Poser l’aiguille découverte sur le plateau pour la trier après avoir répondu au poste, ou remettre vite le capuchon.',
          'Set the bare needle down on the tray to handle after answering the bell, or slip the cap on quickly.',
          'ترك الإبرة مكشوفة على الصينية لفرزها لاحقاً بعد الرد أو إعادة الغطاء سريعاً.',
        ),
        feedback: {
          rationale: localized(
            'Laisser un piquant usagé posé ou tenter un recapuchonnage rapide expose autant le soignant que ses collègues et agents d’entretien (§8.3).',
            'Leaving a bare used sharp on a tray or quick-recapping exposes the nurse, coworkers, and housekeeping teams alike (§8.3).',
            'ترك أداة حادة مستعملة أو إعادة تغطيتها بسرعة يعرض الممرض والزملاء وفريق النظافة للوخز (§8.3).',
          ),
          correctiveTakeaway: localized(
            'Ne أبدًا abandonner une aiguille souillée sur un plateau ni la recapuchonner dans l’urgence.',
            'Never leave a contaminated sharp unattended or recap under time pressure.',
            'لا تترك أبداً إبرة مستعملة على الصينية ولا تعد تغطيتها تحت ضغط الوقت.',
          ),
          clinicalBoundary: localized(
            'Conforme aux principes §8.3 sans inventer de circuit local.',
            'Follows §8.3 principles without local workflow invention.',
            'متوافق مع مبادئ §8.3 دون اختراع مسارات محلية.',
          ),
        },
        nextNodeId: 'm503-scenario-risk-end',
      }],
    }, {
      id: 'm503-scenario-risk-end',
      text: localized('Exposition inutile créée après le soin.', 'Avoidable post-draw sharps hazard.', 'مخاطرة كان يمكن تفاديها بعد السحب.'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Chercher une solution une fois l’aiguille souillée en main favorise recapuchonnage et précipitation ; organisez toujours le collecteur en amont.',
          'Improvising disposal while holding a contaminated needle invites recapping and rushing; verify container placement beforehand.',
          'الارتجال أثناء حمل إبرة مستعملة يغري بإعادة التغطية والتسرع؛ جهّز الحاوية دائماً قبل البدء.',
        ),
      },
    }, {
      id: 'm503-scenario-safe-end',
      text: localized('Poste sécurisé avant le soin (§8.3).', 'Workspace secured prior to sharps use (§8.3).', 'مكان عمل مؤمّن قبل استخدام الأداة (§8.3).'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Anticiper un collecteur proche et sous le seuil d’alerte protège autant l’équipe soignante que les agents de nettoyage.',
          'Confirming a close, un-overfilled collector beforehand protects nurses and cleaning teams alike.',
          'تجهيز حاوية قريبة قبل الإجراء يحمي الممرض وفريق التنظيف على حد سواء.',
        ),
      },
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-sharps-workspace'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-m402-dimensions-matching',
    type: 'matching',
    prompt: localized(
      'Associez chaque dimension du suivi post-AES à sa description.',
      'Match each post-AES follow-up dimension to its description.',
      'اربط كل بُعد من أبعاد المتابعة بعد التعرض للدم بوصفه.',
    ),
    instructions: localized(
      'Appairez chaque dimension avec ce qu’elle couvre concrètement.',
      'Pair each dimension with what it concretely covers.',
      'طابق كل بُعد مع ما يغطيه بشكل ملموس.',
    ),
    hint: localized(
      'Le suivi biologique concerne les examens de laboratoire quand ils sont indiqués ; le soutien psychologique concerne les réactions émotionnelles à l’exposition.',
      'Biological follow-up concerns laboratory tests when indicated; psychological support concerns emotional reactions to exposure.',
      'المتابعة المخبرية تتعلق بالفحوصات المخبرية عند الحاجة؛ والدعم النفسي يتصل بالتفاعلات العاطفية تجاه التعرض.',
    ),
    feedback: localized(
      'Les cinq dimensions se complètent sans être cinq étapes obligatoires pour chacun.',
      'The five dimensions complete each other without being five mandatory steps for everyone.',
        'تكمل الأبعاد الخمسة بعضها البعض دون أن تكون خمس خطوات إلزامية لكل أحد.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Association correcte des cinq dimensions aux descriptions.',
        'Correct association of the five dimensions with their descriptions.',
        'ربط صحيح للأبعاد الخمسة بالأوصاف.',
      ),
      rationale: localized(
        'Chaque dimension couvre un domaine distinct du suivi professionnel, et l’adaptation individuelle traverse les cinq.',
        'Each dimension covers a distinct domain of professional follow-up, and individual adaptation crosses all five.',
        'يغطي كل بُعد مجالاً مختلفاً من المتابعة المهنية، ويمتد التكيّف الفردي عبر الأبعاد الخمسة.',
      ),
      correctiveTakeaway: localized(
        'Ne confondez pas le suivi biologique avec un test automatique pour tous les cas exposés.',
        'Do not confuse biological follow-up with an automatic test for every exposed case.',
        'لا تخلط بين المتابعة المخبرية واختبار تلقائي لكل الحالات المعرّضة.',
      ),
      clinicalBoundary: localized(
        'Cette activité ne prescrit aucun examen ni traitement ; elle décrit des catégories éducatives.',
        'This activity prescribes no test or treatment; it describes educational categories.',
        'لا يصف هذا النشاط أي فحص أو علاج؛ فهو يصف فئات تعليمية.',
      ),
      retryGuidance: localized(
        'Relisez les descriptions des cinq dimensions avant de réessayer.',
        'Reread the five dimension descriptions before trying again.',
        'اقرأ أوصاف الأبعاد الخمسة قبل إعادة المحاولة.',
      ),
    },
    pairingPolicy: 'one_to_one',
    leftItems: [{
      id: 'm402-left-clinical',
      text: localized('Suivi clinique', 'Clinical follow-up', 'المتابعة السريرية'),
    }, {
      id: 'm402-left-biological',
      text: localized('Suivi biologique', 'Biological follow-up', 'المتابعة المخبرية'),
    }, {
      id: 'm402-left-therapeutic',
      text: localized('Suivi thérapeutique', 'Therapeutic follow-up', 'المتابعة العلاجية'),
    }, {
      id: 'm402-left-psychological',
      text: localized('Soutien psychologique', 'Psychological support', 'الدعم النفسي'),
    }, {
      id: 'm402-left-informational',
      text: localized('Continuité informationnelle', 'Informational continuity', 'استمرارية المعلومات'),
    }],
    rightItems: [{
      id: 'm402-right-observation',
      text: localized('Évaluation et observation professionnelles de l’état de santé', 'Professional assessment and observation of health status', 'التقييم والملاحظة المهنيين لحالة الصحة'),
    }, {
      id: 'm402-right-lab',
      text: localized('Examens de laboratoire quand indiqués par le professionnel', 'Laboratory tests when indicated by the professional', 'فحوصات مخبرية عند الإشارة إليها من قبل المختص'),
    }, {
      id: 'm402-right-treatment',
      text: localized('Tolérance et observance d’un traitement prescrit', 'Tolerance and adherence to prescribed treatment', 'تحمل العلاج والالتزام بالعلاج الموصوف'),
    }, {
      id: 'm402-right-support',
      text: localized('Prise en charge des conséquences émotionnelles de l’exposition', 'Addressing emotional consequences of exposure', 'معالجة العواقب العاطفية للتعرض'),
    }, {
      id: 'm402-right-continuity',
      text: localized('Circulation claire des informations et confidentialité', 'Clear information flow and confidentiality', 'تدفق واضح للمعلومات والسرية'),
    }],
    correctPairs: [
      { leftId: 'm402-left-clinical', rightId: 'm402-right-observation' },
      { leftId: 'm402-left-biological', rightId: 'm402-right-lab' },
      { leftId: 'm402-left-therapeutic', rightId: 'm402-right-treatment' },
      { leftId: 'm402-left-psychological', rightId: 'm402-right-support' },
      { leftId: 'm402-left-informational', rightId: 'm402-right-continuity' },
    ],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-followup-five-dimensions'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-m402-two-pathways-scenario',
    type: 'scenario_branch',
    prompt: localized(
      'Deux infirmières vivent la même exposition. L’une a un suivi planifié, l’autre non. Comparez leurs parcours sans présumer de la conduite clinique.',
      'Two nurses experience the same exposure. One has planned follow-up, the other does not. Compare their pathways without presuming clinical action.',
        'تعيش ممرضتان نفس التعرض. لدى إحداهما متابعة مخططة، والأخرى لا. قارن بين مساريهما دون افتراض الإجراء السريري.',
    ),
    instructions: localized(
      'Choisissez une option, lisez le retour, puis réfléchissez à la responsabilité du professionnel.',
      'Choose an option, read the feedback, then reflect on the professional’s responsibility.',
        'اختر خيارًا، اقرأ الملاحظات، ثم فكر في مسؤولية المختص.',
    ),
    hint: localized(
      'Le suivi relève du professionnel habilité ; l’infirmière signale et reste en contact sans décider des examens.',
        'Follow-up belongs to the authorized professional; the nurse reports and stays in contact without deciding on tests.',
        'المتابعة تختص بالمختص المخول؛ والممرضة تبلغ وتبقى على اتصال دون اتخاذ قرارات بشأن الفحوصات.',
    ),
    feedback: localized(
      'Chaque situation mérite une évaluation professionnelle; l’absence de rendez-vous écrit ne signifie pas l’absence de suivi.',
        'Each situation deserves professional evaluation; lack of a written appointment does not mean absence of follow-up.',
        'تحتاج كل حالة لتقييم مهني؛ وعدم وجود موعد مكتوب لا يعني غياب المتابعة.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Reconnaître que le suivi varie selon la situation sans calendrier universel.',
        'Recognize that follow-up varies by situation without a universal schedule.',
        'التعرّف على أن المتابعة تختلف حسب الحالة دون جدول ثابت.',
      ),
      rationale: localized(
        'Le suivi est adapté au type d’exposition, au statut de la source et aux besoins personnels, coordonné par le professionnel.',
        'Follow-up is adapted to exposure type, source status, and personal needs, coordinated by the professional.',
        'تُكيّف المتابعة حسب نوع التعرض وحالة المصدر والاحتياجات الشخصية، ومنسقة من قبل المختص.',
      ),
      correctiveTakeaway: localized(
        'Chaque professionnel peut avoir un suivi différent adapté à sa situation.',
        'Each professional may have a different follow-up adapted to their situation.',
        'قد يكون لكل مهني متابعة مختلفة تُكيّف حسب وضعه.',
      ),
      clinicalBoundary: localized(
        'Ce scénario ne choisit aucun examen, traitement ou calendrier.',
        'This scenario chooses no test, treatment or schedule.',
        'لا يختار هذا السيناريو أي فحص أو علاج أو جدول.',
      ),
      retryGuidance: localized(
        'Relisez la section sur l’adaptation individuelle avant de réessayer.',
        'Reread the individual adaptation section before trying again.',
        'اقرأ قسم التكيّف الفردي قبل إعادة المحاولة.',
      ),
    },
    scenarioLabel: localized(
      'Cas fictif : deux infirmières, même exposition',
      'Fictional case: two nurses, same exposure',
        'حالة افتراضية: ممرضتان، نفس التعرض',
    ),
    branches: [{
      id: 'm402-branch-same-pathway',
      label: localized('Même suivi pour les deux', 'Same follow-up for both', 'نفس المتابعة للممرضتين'),
      outcomeText: localized('Chaque situation mérite une évaluation professionnelle adaptée.', 'Each situation deserves adapted professional evaluation.', 'تحتاج كل حالة لتقييم مهني ملائم.'),
      nextBranchId: undefined,
    }, {
      id: 'm402-branch-adapted-pathway',
      label: localized('Suivi adapté par le professionnel', 'Follow-up adapted by the professional', 'متابعة مكيّفة من قبل المختص'),
      outcomeText: localized('Le suivi est adapté à chaque situation par le professionnel habilité.', 'Follow-up is adapted to each situation by the authorized professional.', 'تُكيّف المتابعة حسب كل حالة بواسطة المختص المخول.'),
      nextBranchId: undefined,
    }],
    initialBranchId: 'm402-branch-adapted-pathway',
    terminalBranchIds: ['m402-branch-same-pathway', 'm402-branch-adapted-pathway'],
    fictionalCase: true,
    initialNodeId: 'm402-node-start',
    nodes: [{
      id: 'm402-node-start',
      text: localized(
        'Infirmière A et infirmière B subissent toutes deux une piqûre accidentelle au doigt. Infirmière A a un rendez-vous de suivi dans trois jours ; infirmière B n’a aucun rendez-vous écrit. Que devriez-vous comprendre de ces deux parcours ?',
        'Nurse A and Nurse B both suffer an accidental finger prick. Nurse A has a follow-up appointment in three days; Nurse B has no written appointment. What should you understand about these two pathways?',
        'تعرضت الممرضة أ والممرضة ب لوخزة إصبع عرضية. لدى الممرضة أ موعد متابعة بعد ثلاثة أيام؛ وليس لدى الممرضة ب أي موعد مكتوب. ماذا يجب أن تفهم عن هذين المسارين؟',
      ),
      choices: [{
        id: 'm402-choice-same-pathway',
        text: localized(
          'Les deux infirmières devraient recevoir exactement le même suivi, avec les mêmes examens et le même calendrier.',
          'Both nurses should receive exactly the same follow-up, with the same tests and schedule.',
          'يجب أن تتلقى الممرضتان نفس المتابعة بالضبط، مع نفس الفحوصات والجدول نفسه.',
        ),
        feedback: {
          rationale: localized(
            'Chaque suivi est adapté à la situation individuelle ; il n’y a pas de calendrier uniforme pour tous.',
            'Each follow-up is adapted to the individual situation; there is no uniform schedule for everyone.',
            'يتم تكييف كل متابعة حسب الحالة الفردية؛ ولا يوجد جدول موحد للجميع.',
          ),
          correctiveTakeaway: localized(
            'L’absence de rendez-vous écrit ne signifie pas l’absence de suivi ; le professionnel décide de la suite.',
            'Lack of a written appointment does not mean absence of follow-up; the professional decides what comes next.',
            'عدم وجود موعد مكتوب لا يعني غياب المتابعة؛ ويقرر المختص الخطوات التالية.',
          ),
          clinicalBoundary: localized(
            'Ce scénario ne choisit aucun examen, traitement ou calendrier.',
            'This scenario chooses no test, treatment or schedule.',
            'لا يختار هذا السيناريو أي فحص أو علاج أو جدول.',
          ),
        },
        nextNodeId: 'm402-node-corrected',
      }, {
        id: 'm402-choice-adapted-pathway',
        text: localized(
          'Chaque infirmière peut avoir un suivi différent adapté à sa situation, coordonné par le professionnel habilité.',
          'Each nurse may have a different follow-up adapted to her situation, coordinated by the authorized professional.',
          'قد يكون لكل ممرضة متابعة مختلفة تُكيّف حسب وضعها، ومنسقة من قبل المختص المخول.',
        ),
        feedback: {
          rationale: localized(
            'Correct. Le suivi est adapté au type d’exposition, au statut de la source et aux besoins personnels, sans calendrier imposé à tous.',
            'Correct. Follow-up is adapted to exposure type, source status, and personal needs, without a schedule imposed on everyone.',
            'صحيح. تُكيّف المتابعة حسب نوع التعرض وحالة المصدر والاحتياجات الشخصية، دون جدول مفروض على الجميع.',
          ),
          correctiveTakeaway: localized(
            'Le suivi varie selon chaque situation et reste sous la responsabilité du professionnel.',
            'Follow-up varies by situation and remains the professional’s responsibility.',
            'تختلف المتابعة حسب كل حالة وتظل مسؤولية المختص.',
          ),
          clinicalBoundary: localized(
            'Aucun examen ou traitement n’est choisi dans ce scénario.',
            'No test or treatment is chosen in this scenario.',
            'لا يُختار أي فحص أو علاج في هذا السيناريو.',
          ),
        },
        nextNodeId: 'm402-node-terminal',
      }],
    }, {
      id: 'm402-node-corrected',
      text: localized(
        'Après cette correction, que retenez-vous sur le suivi des deux infirmières ?',
        'After this correction, what do you remember about the two nurses’ follow-up?',
        'بعد هذا التصحيح، ماذا تتذكر عن متابعة الممرضتين؟',
      ),
      choices: [{
        id: 'm402-choice-corrected-final',
        text: localized(
          'Le suivi est adapté à chaque situation et coordonné par le professionnel habilité.',
          'Follow-up is adapted to each situation and coordinated by the authorized professional.',
          'المتابعة تُكيّف حسب كل حالة وتُنسق بواسطة المختص المخول.',
        ),
        feedback: {
          rationale: localized(
            'Bien. Les deux parcours sont valides tant qu’ils sont encadrés par le professionnel.',
            'Good. Both pathways are valid as long as they are supervised by the professional.',
            'جيد. كلا المسارين صالحان طالما كانا تحت إشراف المختص.',
          ),
          correctiveTakeaway: localized(
            'Adaptation individuelle et responsabilité professionnelle.',
            'Individual adaptation and professional responsibility.',
            'التكيّف الفردي والمسؤولية المهنية.',
          ),
          clinicalBoundary: localized(
            'Aucune décision clinique n’est prise ici.',
            'No clinical decision is made here.',
            'لا يُتخذ أي قرار سريري هنا.',
          ),
        },
        nextNodeId: 'm402-node-terminal',
      }],
    }, {
      id: 'm402-node-terminal',
      text: localized('Compris', 'Understood', 'مفهوم'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Le suivi médical après une AES coordonne cinq dimensions complémentaires, adaptées à chaque situation par le professionnel habilité, sans calendrier fixe ni test automatique.',
          'Medical follow-up after an AES coordinates five complementary dimensions, adapted to each situation by the authorized professional, without a fixed schedule or automatic test.',
          'تنسق المتابعة الطبية بعد حادث التعرض للدم خمسة أبعاد متكاملة، تُكيّف حسب كل حالة بواسطة المختص المخول، دون جدول ثابت أو اختبار تلقائي.',
        ),
      },
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-followup-five-dimensions'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-m402-constructed-recall',
    type: 'constructed_recall',
    prompt: localized(
      'Sans relire les sections précédentes, citez de mémoire les cinq dimensions du suivi médical après une AES.',
      'Without rereading the earlier sections, name from memory the five dimensions of medical follow-up after an AES.',
        'دون إعادة قراءة الأقسام السابقة، سمّ من الذاكرة الأبعاد الخمسة للمتابعة الطبية بعد حادث التعرض للدم.',
    ),
    instructions: localized(
      'Formulez les cinq dimensions avec vos propres mots, puis comparez avec le résumé ci-dessous.',
      'State the five dimensions in your own words, then compare with the summary below.',
        'صيغ الأبعاد الخمسة بكلماتك، ثم قارن مع الملخص أدناه.',
    ),
    modelAnswer: localized(
      '1. Suivi clinique (évaluation et observation professionnelles). 2. Suivi biologique (examens de laboratoire quand indiqués). 3. Suivi thérapeutique (tolérance et observance si traitement prescrit). 4. Soutien psychologique (conséquences émotionnelles de l’exposition). 5. Continuité informationnelle et communicationnelle (communication claire, confidentialité, coordination).',
        '1. Clinical follow-up (professional assessment and observation). 2. Biological follow-up (laboratory tests when indicated). 3. Therapeutic follow-up (tolerance and adherence if treatment prescribed). 4. Psychological support (emotional consequences of exposure). 5. Informational and communication continuity (clear communication, confidentiality, coordination).',
        '1. المتابعة السريرية (التقييم والملاحظة المهنيين). 2. المتابعة المخبرية (فحوصات مخبرية عند الحاجة). 3. المتابعة العلاجية (تحمل العلاج والالتزام إذا وُصف علاج). 4. الدعم النفسي (العواقب العاطفية للتعرض). 5. استمرارية المعلومات والاتصال (اتصال واضح، سرية، تنسيق).',
    ),
    comparisonGuidance: localized(
      'Vérifiez que vous avez nommé les cinq dimensions sans confondre le suivi biologique avec un test obligatoire pour tous.',
        'Check that you named the five dimensions without confusing biological follow-up with a mandatory test for everyone.',
        'تحقق من أنك سمّيت الأبعاد الخمسة دون خلط المتابعة المخبرية باختبار إلزامي للجميع.',
    ),
    reflectionPrompt: localized(
      'Pourquoi est-il important que le suivi soit adapté à chaque situation plutôt que identique pour tous ?',
        'Why is it important that follow-up be adapted to each situation rather than identical for everyone?',
        'لماذا من المهم أن تُكيّف المتابعة حسب كل حالة بدلاً من أن تكون متطابقة للجميع؟',
    ),
    feedback: localized(
      'Les cinq dimensions sont : suivi clinique, suivi biologique, suivi thérapeutique (si prescrit), soutien psychologique et continuité informationnelle.',
        'The five dimensions are: clinical follow-up, biological follow-up, therapeutic follow-up (if prescribed), psychological support, and informational continuity.',
        'الأبعاد الخمسة هي: المتابعة السريرية، والمتابعة المخبرية، والمتابعة العلاجية (إذا وُصفت)، والدعم النفسي، واستمرارية المعلومات.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Nommer les cinq dimensions de mémoire.',
        'Name the five dimensions from memory.',
        'تسمية الأبعاد الخمسة من الذاكرة.',
      ),
      rationale: localized(
        'Chaque dimension couvre un domaine distinct du suivi professionnel.',
        'Each dimension covers a distinct domain of professional follow-up.',
        'يغطي كل بُعد مجالاً مختلفاً من المتابعة المهنية.',
      ),
      correctiveTakeaway: localized(
        'Récapitulatif : clinique, biologique, thérapeutique, psychologique, informationnel.',
        'Recap: clinical, biological, therapeutic, psychological, informational.',
        'ملخص: سريري، مخبري، علاجي، نفسي، معلوماتي.',
      ),
      clinicalBoundary: localized(
        'Cette activité ne prescrit aucun examen ni traitement ; elle décrit des catégories éducatives.',
        'This activity prescribes no test or treatment; it describes educational categories.',
        'لا يصف هذا النشاط أي فحص أو علاج؛ فهو يصف فئات تعليمية.',
      ),
      retryGuidance: localized(
        'Relisez les cinq descriptions de dimensions avant de réessayer.',
        'Reread the five dimension descriptions before trying again.',
        'اقرأ أوصاف الأبعاد الخمسة قبل إعادة المحاولة.',
      ),
    },
    objectiveIds: ['objective-followup-five-dimensions'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-m403-results-comparison',
    type: 'multi_select',
    prompt: localized(
      'Quelles informations relèvent de votre observation directe en tant que personne exposée ?',
      'Which pieces of information fall under your direct observation as the exposed person?',
      'أي المعطيات تدخل تحت ملاحظتك المباشرة كشخص معرّض؟',
    ),
    instructions: localized(
      'Sélectionnez tous les énoncés que vous, en tant que personne exposée, pouvez observer ou rapporter vous-même. Les autres relèvent de l’interprétation professionnelle.',
      'Select all statements that you, as the exposed person, can observe or report yourself. The others require professional interpretation.',
        'حدد جميع العبارات التي يمكنك، كشخص معرّض، ملاحظتها أو الإبلاغ عنها بنفسك. وما سواها يدخل في نطاق التفسير المهني.',
    ),
    hint: localized(
      'Concentrez-vous sur ce que vous voyez, ressentez et signalez : circonstances de l’exposition, sensation, signalement. Le sens clinique et la décision relèvent du professionnel.',
      'Focus on what you see, feel and report: exposure circumstances, sensation, reporting. Clinical meaning and decisions belong to the professional.',
        'ركّز على ما تراه وتشعر به وتبلغ عنه: ظروف التعرض والإحساس والإبلاغ. والدلالة السريرية والقرار من شأن المختص.',
    ),
    feedback: localized(
      'Les circonstances factuelles, ce que vous ressentez et le signalement relèvent de vous. Le sens clinique du résultat, le diagnostic et la décision de suivi relèvent exclusivement du professionnel.',
      'Factual circumstances, what you feel, and reporting fall to you. The clinical meaning of the result, diagnosis and follow-up decision belong exclusively to the professional.',
        'الظروف الواقعية، وما تشعر به، والإبلاغ تقع عليك. والدلالة السريرية للنتيجة والتشخيص وقرار المتابعة تقع حصرًا على المختص.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Identifier les faits observables par la personne exposée, distincts de l’interprétation clinique.',
        'Identify observable facts by the exposed person, distinct from clinical interpretation.',
        'تحديد الوقائع الملحوظة من قبل الشخص المعرّض، والمعينة من التفسير السريري.',
      ),
      rationale: localized(
        'La séparation entre faits rapportés et interprétation professionnelle préserve la responsabilité du clinicien et évite l’auto-interprétation.',
        'Separating reported facts from professional interpretation preserves clinician responsibility and prevents self-interpretation.',
        'فصل الوقائع المبلغ عنها عن التفسير المهني يحافظ على مسؤولية الطبيب ويمنع التفسير الذاتي.',
      ),
      correctiveTakeaway: localized(
        'Vous rapportez les circonstances et les symptômes ; le professionnel interprète le résultat et décide de la suite.',
        'You report circumstances and symptoms; the professional interprets the result and decides next steps.',
        'تبلغ عن الظروف والأعراض؛ ويفسر المختص النتيجة ويقرر الخطوات التالية.',
      ),
      clinicalBoundary: localized(
        'Cette activité ne permet ni de poser un diagnostic ni de décider de la conduite du suivi.',
        'This activity does not allow diagnosing or deciding on follow-up management.',
        'لا تتيح هذه النشاط التشخيص ولا اتخاذ قرار إدارة المتابعة.',
      ),
      retryGuidance: localized(
        'Relisez la distinction entre ce que vous observez et ce qu’interprète le professionnel avant de réessayer.',
        'Reread the distinction between what you observe and what the professional interprets before trying again.',
        'اقرأ التمييز بين ما تلاحظه وما يفسره المختص قبل إعادة المحاولة.',
      ),
    },
    options: [{
      id: 'm403-opt-circumstances',
      text: localized(
        'Les circonstances factuelles de l’exposition (geste, matériel, zone corporelle, moment)',
        'The factual circumstances of the exposure (action, equipment, body area, time)',
        'الظروف الواقعية للتعرض (الإجراء، المعدات، منطقة الجسم، التوقيت)',
      ),
    }, {
      id: 'm403-opt-sensation',
      text: localized(
        'Ce que vous ressentez (douleur, anxiété, difficulté à reprendre le travail)',
        'What you feel (pain, anxiety, difficulty returning to work)',
        'ما تشعر به (ألم، قلق، صعوبة في العودة إلى العمل)',
      ),
    }, {
      id: 'm403-opt-reporting',
      text: localized(
        'Le fait de signaler l’événement à l’équipe de soins',
        'Reporting the event to the care team',
        'الإبلاغ عن الحدث لفريق الرعاية',
      ),
    }, {
      id: 'm403-opt-clinical-meaning',
      text: localized(
        'Le sens clinique du résultat (ce qu’il dit de l’état de santé)',
        'The clinical meaning of the result (what it says about health status)',
        'الدلالة السريرية للنتيجة (ما تقوله عن الحالة الصحية)',
      ),
    }, {
      id: 'm403-opt-diagnosis',
      text: localized(
        'Le diagnostic d’infection basé sur le résultat',
        'Diagnosis of infection based on the result',
        'تشخيص العدوى بناءً على النتيجة',
      ),
    }, {
      id: 'm403-opt-followup-decision',
      text: localized(
        'La décision de continuer, d’adapter ou d’arrêter le suivi',
        'The decision to continue, adapt or stop follow-up',
        'قرار الاستمرار في المتابعة أو تكييفها أو وقفها',
      ),
    }],
    correctOptionIds: ['m403-opt-circumstances', 'm403-opt-sensation', 'm403-opt-reporting'],
    minimumSelections: 1,
    maximumSelections: 3,
    optionFeedback: [{
      optionId: 'm403-opt-clinical-meaning',
      explanation: localized(
        'Le sens clinique du résultat relève de l’interprétation professionnelle, pas de l’observation directe.',
        'The clinical meaning of the result requires professional interpretation, not direct observation.',
        'الدلالة السريرية للنتيجة تتطلب التفسير المهني، لا الملاحظة المباشرة.',
      ),
    }, {
      optionId: 'm403-opt-diagnosis',
      explanation: localized(
        'Le diagnostic est de la compétence exclusive du professionnel dûment autorisé.',
        'Diagnosis is the exclusive competence of the appropriately authorized professional.',
        'التشخيص من كفاءة المختص المخول حصرًا.',
      ),
    }, {
      optionId: 'm403-opt-followup-decision',
      explanation: localized(
        'La décision de poursuite ou d’arrêt du suivi appartient au professionnel, أبدًا à la personne exposée seule.',
        'The decision to continue or stop follow-up belongs to the professional, never to the exposed person alone.',
        'قرار الاستمرار في المتابعة أو وقفها يعود للمختص، أبدًا إلى الشخص المعرّض وحده.',
      ),
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-followup-results-interpretation'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-m403-questions-constructed-recall',
    type: 'constructed_recall',
    prompt: localized(
      'Avant votre prochaine consultation, formulez une ou deux questions claires et sans blame à adresser à votre clinicien. Par exemple : “Que signifie ce résultat dans mon cas ?”, “Pourquoi un nouvel examen est-il proposé ?”, “Quand dois-je revenir ?”.',
      'Before your next consultation, formulate one or two clear, non-blaming questions to address to your clinician. For example: “What does this result mean in my case?”, “Why is a new examination proposed?”, “When should I come back?”.',
        'قبل استشارتك القادمة، صغ سؤالًا واحدًا أو سؤالين واضحين وغير لومانيين لتوجيههما إلى طبيبك المعالج. على سبيل المثال: « ماذا تعني هذه النتيجة في حالتي؟ »، « لماذا يُقترح فحص جديد؟ »، « متى أعود؟ ».',
    ),
    instructions: localized(
      'Écrivez vos questions avec vos propres mots, puis comparez avec le modèle ci-dessous. Ce que vous écrivez ici n’est pas enregistré ni évalué.',
      'Write your questions in your own words, then compare with the model below. What you write here is not recorded or evaluated.',
        'اكتب أسئلتك بكلماتك، ثم قارن مع النموذج أدناه. ما تكتبه هنا لا يُسجل ولا يُقيّم.',
    ),
    modelAnswer: localized(
      '1. Que signifie ce résultat dans ma situation personnelle ? 2. Pourquoi cet examen supplémentaire est-il proposé, et qu’apportera-t-il ? 3. Quand dois-je revenir pour la prochaine étape du suivi ?',
      '1. What does this result mean in my personal situation? 2. Why is this additional examination proposed, and what will it add? 3. When should I come back for the next step of follow-up?',
        '1. ماذا تعني هذه النتيجة في وضعي الشخصي؟ 2. لماذا يُقترح هذا الفحص التكميلي، وماذا سيضيف؟ 3. متى أعود للخطوة التالية من المتابعة؟',
      ),
    comparisonGuidance: localized(
      'Vérifiez que vos questions sont claires, sans blame, et adressées au clinicien. Évitez d’interpréter vous-même le résultat ou de décider de modifier le suivi.',
      'Check that your questions are clear, non-blaming, and addressed to the clinician. Avoid interpreting the result yourself or deciding to modify follow-up.',
        'تحقق من أن أسئلتك واضحة، وغير لومانية، وموجهة إلى الطبيب المعالج. وتجنب تفسير النتيجة بنفسك أو اتخاذ قرار بتعديل المتابعة.',
      ),
    reflectionPrompt: localized(
      'Pourquoi est-il préférable de poser des questions au clinicien plutôt que d’interpréter le résultat soi-même ?',
      'Why is it preferable to ask the clinician questions rather than interpret the result yourself?',
        'لماذا من الأفضل طرح الأسئلة على الطبيب المعالج بدلاً من تفسير النتيجة بنفسك؟',
      ),
    feedback: localized(
      'Posez des questions claires et sans blame à votre clinicien. L’interprétation et la décision de suivi restent de sa responsabilité.',
      'Ask clear, non-blaming questions to your clinician. Interpretation and follow-up decision remain their responsibility.',
        'اطرح أسئلة واضحة وغير لومانية على طبيبك المعالج. ويبقى التفسير وقرار المتابعة مسؤولية الطبيب.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Formuler une ou deux questions claires et non-blamantes pour le clinicien.',
        'Formulate one or two clear, non-blaming questions for the clinician.',
        'صياغة سؤال أو سؤالين واضحين وغير لومانيين للطبيب.',
      ),
      rationale: localized(
        'Préparer des questions permet d’obtenir l’interprétation professionnelle sans s’autodiagnostiquer ni modifier le suivi seul.',
        'Preparing questions allows obtaining professional interpretation without self-diagnosing or modifying follow-up alone.',
        'إعداد الأسئلة يتيح الحصول على التفسير المهني دون التشخيص الذاتي أو تعديل المتابعة وحدك.',
      ),
      correctiveTakeaway: localized(
        'Vos questions servent le dialogue avec le professionnel ; elles ne remplacent pas son jugement.',
        'Your questions serve the dialogue with the professional; they do not replace their judgment.',
        'تساعد أسئلتك في الحوار مع المختص؛ ولا تحل محل حكمه.',
      ),
      clinicalBoundary: localized(
        'Cette activité est privée et non enregistrée. Elle ne constitue pas un avis médical ni une décision de suivi.',
        'This activity is private and not recorded. It does not constitute medical advice or a follow-up decision.',
        'هذه النشاط خاصة وغير مسجلة. ولا تشكل نصيحة طبية ولا قرار متابعة.',
      ),
      retryGuidance: localized(
        'Relisez l’exemple de questions avant de reformuler les vôtres.',
        'Reread the example questions before reformulating yours.',
        'اقرأ مثال الأسئلة قبل إعادة صياغة أسئلتك.',
      ),
    },
    objectiveIds: ['objective-followup-results-interpretation'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'activity-m403-scenario-branch',
    type: 'scenario_branch',
    prompt: localized(
      'Une infirmière reçoit un résultat intermédiaire rassurant après une exposition percutanée. Elle est tentée de sauter son prochain rendez-vous de suivi. Que doit-elle comprendre ?',
      'A nurse receives a reassuring intermediate result after a percutaneous exposure. She is tempted to skip her next follow-up appointment. What should she understand?',
        'تتلقى ممرضة نتيجة وسطية مطمئنة بعد تعرض عبر الجلد. وترغب في تفويت موعد متابعتها القادمة. ماذا يجب أن تفهم؟',
    ),
    instructions: localized(
      'Choisissez une option, lisez le retour, puis réfléchissez à la responsabilité du professionnel.',
      'Choose an option, read the feedback, then reflect on the professional’s responsibility.',
        'اختر خيارًا، اقرأ الملاحظات، ثم فكر في مسؤولية المختص.',
    ),
    hint: localized(
      'Le suivi se poursuit quelle que soit l’apparence rassurante du résultat. La décision revient au professionnel habilité.',
      'Follow-up continues regardless of how reassuring the result appears. The decision belongs to the appropriately authorized professional.',
        'تستمر المتابعة بغض النظر عن مدى طمأنة النتيجة. ويقرر قرار المتابعة المختص المخول.',
    ),
    feedback: localized(
      'Un résultat rassurant n’autorise pas d’arrêter le suivi seul. La décision d’adapter ou de mettre fin au suivi revient exclusivement au professionnel.',
      'A reassuring result does not authorize stopping follow-up alone. The decision to adapt or end follow-up belongs exclusively to the professional.',
        'لا تخول النتيجة المطمئنة التوقف عن المتابعة وحدك. ويرجع قرار تكييف أو إنهاء المتابعة حصرًا إلى المختص.',
    ),
    feedbackSpec: {
      outcome: localized(
        'Reconnaître qu’un résultat rassurant n’arrête pas le suivi et que la décision revient au professionnel.',
        'Recognize that a reassuring result does not stop follow-up and that the decision belongs to the professional.',
        'التعرف على أن النتيجة المطمئنة لا توقف المتابعة وأن القرار يعود للمختص.',
      ),
      rationale: localized(
        'Le suivi est adapté à chaque situation par le professionnel ; l’apparence rassurante d’un résultat n’est pas une autorisation d’interrompre.',
        'Follow-up is adapted to each situation by the professional; a reassuring appearance of a result is not authorization to interrupt.',
        'تُكيّف المتابعة لكل حالة بواسطة المختص؛ والمظهر المطمئن للنتيجة ليس تفويضًا بمقاطعتها.',
      ),
      correctiveTakeaway: localized(
        'Maintenir le rendez-vous de suivi et en parler au professionnel.',
        'Keep the follow-up appointment and discuss it with the professional.',
        'الحفاظ على موعد المتابعة ومناقشته مع المختص.',
      ),
      clinicalBoundary: localized(
        'Ce scénario est fictif et pédagogique. Il ne décide pas de la conduite clinique ni du suivi médical.',
        'This scenario is fictional and educational. It does not decide clinical management or medical follow-up.',
        'هذا السيناريو افتراضي وتعليمي. ولا يقرر الإدارة السريرية ولا المتابعة الطبية.',
      ),
      retryGuidance: localized(
        'Relisez la section sur le résultat rassurant avant de réessayer.',
        'Reread the section on reassuring results before trying again.',
        'اقرأ قسم النتيجة المطمئنة قبل إعادة المحاولة.',
      ),
    },
    scenarioLabel: localized(
      'Cas fictif : infirmière tentée de sauter le suivi',
      'Fictional case: nurse tempted to skip follow-up',
        'حالة افتراضية: ممرضة تميل إلى تفويت المتابعة',
    ),
    branches: [{
      id: 'm403-branch-skip',
      label: localized('Sauter le rendez-vous car le résultat est rassurant', 'Skip the appointment because the result is reassuring', 'تجاوز الموعد لأن النتيجة مطمئنة'),
      outcomeText: localized(
        'Le résultat rassurant ne signifie pas que le suivi est terminé. Le rendez-vous doit être maintenu et discuté avec le professionnel.',
        'The reassuring result does not mean follow-up is over. The appointment should be kept and discussed with the professional.',
        'لا تعني النتيجة المطمئنة انتهاء المتابعة. ويجب الحفاظ على الموعد ومناقشته مع المختص.',
      ),
      nextBranchId: 'm403-node-corrected',
    }, {
      id: 'm403-branch-keep',
      label: localized('Maintenir le rendez-vous et en parler au professionnel', 'Keep the appointment and discuss with the professional', 'الحفاظ على الموعد والمناقشة مع المختص'),
      outcomeText: localized(
        'C’est la bonne attitude. Le suivi est adapté par le professionnel ; vous restez en contact et préparez vos questions.',
        'That is the right attitude. Follow-up is adapted by the professional; you stay in contact and prepare your questions.',
        'هذه هي الموقف الصحيح. وتُكيّف المتابعة بواسطة المختص؛ وتبقى على اتصال وتُحضّر أسئلتك.',
      ),
      nextBranchId: 'm403-node-terminal',
    }],
    initialBranchId: 'm403-branch-skip',
    terminalBranchIds: ['m403-node-corrected', 'm403-node-terminal'],
    fictionalCase: true,
    initialNodeId: 'm403-node-start',
    nodes: [{
      id: 'm403-node-start',
      text: localized(
        'Une infirmière reçoit un résultat intermédiaire rassurant après une exposition percutanée. Elle est tentée de sauter son prochain rendez-vous de suivi, en se disant que tout va bien. Que doit-elle comprendre ?',
        'A nurse receives a reassuring intermediate result after a percutaneous exposure. She is tempted to skip her next follow-up appointment, thinking everything is fine. What should she understand?',
        'تتلقى ممرضة نتيجة وسطية مطمئنة بعد تعرض عبر الجلد. وترغب في تفويت موعد متابعتها القادمة، قائلة إن كل شيء على ما يرام. ماذا يجب أن تفهم؟',
      ),
      choices: [{
        id: 'm403-choice-skip',
        text: localized(
          'Sauter le rendez-vous : le résultat est rassurant, donc le suivi n’est plus nécessaire.',
          'Skip the appointment: the result is reassuring, so follow-up is no longer necessary.',
          'تجاوز الموعد: النتيجة مطمئنة، لذا لم تعد المتابعة ضرورية.',
        ),
        feedback: {
          rationale: localized(
            'Un résultat rassurant ne clôture pas le suivi. Seul le professionnel peut décider de l’arrêter après évaluation.',
            'A reassuring result does not close follow-up. Only the professional can decide to end it after evaluation.',
            'لا تُغلق النتيجة المطمئنة المتابعة. ولا يقرر إنهاءها إلا المختص بعد التقييم.',
          ),
          correctiveTakeaway: localized(
            'Maintenir le rendez-vous et en discuter avec le professionnel.',
            'Keep the appointment and discuss it with the professional.',
            'الحفاظ على الموعد ومناقشته مع المختص.',
          ),
          clinicalBoundary: localized(
            'Aucune décision clinique n’est prise ici.',
            'No clinical decision is made here.',
            'لا يُتخذ أي قرار سريري هنا.',
          ),
        },
        nextNodeId: 'm403-node-corrected',
      }, {
        id: 'm403-choice-keep',
        text: localized(
          'Maintenir le rendez-vous et en parler au professionnel, car le suivi est adapté par lui.',
          'Keep the appointment and discuss with the professional, because follow-up is adapted by them.',
          'الحفاظ على الموعد والحديث مع المختص، لأن المتابعة تُكيّف بواسطة المختص.',
        ),
        feedback: {
          rationale: localized(
            'Correct. Le suivi continue quelle que soit l’apparence du résultat, et la décision revient au professionnel habilité.',
            'Correct. Follow-up continues regardless of the result’s appearance, and the decision belongs to the appropriately authorized professional.',
            'صحيح. وتستمر المتابعة بغض النظر عن مظهر النتيجة، ويعود قرار المتابعة إلى المختص المخول.',
          ),
          correctiveTakeaway: localized(
            'Le suivi est une responsabilité partagée : vous signalez, le professionnel décide.',
            'Follow-up is a shared responsibility: you report, the professional decides.',
            'المتابعة مسؤولية مشتركة: أنت تبلغ، والمختص يقرر.',
          ),
          clinicalBoundary: localized(
            'Aucune décision clinique n’est prise ici.',
            'No clinical decision is made here.',
            'لا يُتخذ أي قرار سريري هنا.',
          ),
        },
        nextNodeId: 'm403-node-terminal',
      }],
    }, {
      id: 'm403-node-corrected',
      text: localized(
        'Après ce rappel, que retenez-vous sur le suivi après un résultat rassurant ?',
        'After this reminder, what do you remember about follow-up after a reassuring result?',
        'بعد هذا التذكير، ماذا تتذكر عن المتابعة بعد نتيجة مطمئنة؟',
      ),
      choices: [{
        id: 'm403-choice-corrected-final',
        text: localized(
          'Le suivi continue ; seul le professionnel habilité peut décider de l’adapter ou de l’arrêter.',
          'Follow-up continues; only the appropriately authorized professional can decide to adapt or stop it.',
          'تستمر المتابعة؛ ويقرر المختص المخول وحده تكييفها أو وقفها.',
        ),
        feedback: {
          rationale: localized(
            'Bien. Le résultat rassurant ne signifie pas la fin du suivi ; la décision clinique revient au professionnel.',
            'Good. The reassuring result does not mean the end of follow-up; the clinical decision belongs to the professional.',
            'جيد. ولا تعني النتيجة المطمئنة نهاية المتابعة؛ ويعود القرار السريري إلى المختص.',
          ),
          correctiveTakeaway: localized(
            'Garder le contact avec le professionnel et préparer ses questions.',
            'Stay in contact with the professional and prepare your questions.',
            'البقاء على اتصال مع المختص وإعداد أسئلتك.',
          ),
          clinicalBoundary: localized(
            'Aucune décision clinique n’est prise ici.',
            'No clinical decision is made here.',
            'لا يُتخذ أي قرار سريري هنا.',
          ),
        },
        nextNodeId: 'm403-node-terminal',
      }],
    }, {
      id: 'm403-node-terminal',
      text: localized('Compris', 'Understood', 'مفهوم'),
      choices: [],
      terminal: {
        state: 'completed',
        debrief: localized(
          'Un résultat rassurant n’autorise pas d’arrêter le suivi seul. La décision d’adapter ou de mettre fin au suivi revient exclusivement au professionnel habilité, après évaluation.',
          'A reassuring result does not authorize stopping follow-up alone. The decision to adapt or end follow-up belongs exclusively to the appropriately authorized professional, after evaluation.',
          'لا تخول النتيجة المطمئنة التوقف عن المتابعة وحدك. ويرجع قرار تكييف أو إنهاء المتابعة حصرًا إلى المختص المخول، بعد التقييم.',
        ),
      },
    }],
    retryPolicy: { allowRetry: true },
    objectiveIds: ['objective-followup-results-interpretation'],
    status: 'draft',
    contentCategory: 'clinical',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  },
  {
      id: 'activity-m404-barriers-matching',
      type: 'matching',
      prompt: localized(
        'Associez chaque obstacle à la continuité du suivi à la façon appropriée de le communiquer au professionnel.',
        'Match each barrier to follow-up continuity with the appropriate way to communicate it to the professional.',
        'رابط كل عقبة تحول دون استمرارية المتابعة بالطريقة المناسبة لإبلاغ المختص بها.',
      ),
      instructions: localized(
        'Ces réponses sont des exemples de communication réalistes ; elles ne prescrivent aucune solution clinique et ne modifient pas le suivi.',
        'These responses are examples of realistic communication; they prescribe no clinical solution and do not modify follow-up.',
        'هذه الردود أمثلة على التواصل الواقعي؛ وهي لا تُصف أي حل سريري ولا تعدل المتابعة.',
      ),
      hint: localized(
        'Le travailleur communique l’obstacle ; le professionnel décide de la suite.',
        'The worker communicates the barrier; the professional decides what comes next.',
        'يبلغ العامل عن العائق؛ ويقرر المختص ما يلي.',
      ),
      feedback: localized(
        'Associer un obstacle à une manière de le communiquer ne décide pas de la conduite du suivi.',
        'Matching a barrier to a communication method does not decide follow-up management.',
        'ارتباط عقبة بطريقة إبلاغها لا يقرر إدارة المتابعة.',
      ),
      feedbackSpec: {
        outcome: localized(
          'Associer chaque obstacle à une réponse de communication réaliste.',
          'Match each barrier to a realistic communication response.',
          'اربط كل عقبة برد اتصال واقعي.',
        ),
        rationale: localized(
          'Reconnaître un obstacle et savoir l’énoncer est une participation ; le professionnel décide de l’adaptation du suivi.',
          'Recognizing a barrier and knowing how to state it is participation; the professional decides follow-up adaptation.',
          'التعرف على عقبة ومعرفة كيفية ذكرها هو مشاركة؛ والمختص يقرر تكييف المتابعة.',
        ),
        correctiveTakeaway: localized(
          'Signalez l’obstacle au professionnel sans proposer de solution clinique.',
          'Report the barrier to the professional without proposing a clinical solution.',
          'أبلغ عن العائق للمختص دون اقتراح حل سريري.',
        ),
        clinicalBoundary: localized(
          'Cette activité ne prescrit aucune solution clinique ni ne modifie le suivi.',
          'This activity prescribes no clinical solution and does not modify follow-up.',
          'لا تُصف هذه النشاط أي حل سريري ولا تعدل المتابعة.',
        ),
        retryGuidance: localized(
          'Relisez la distinction entre obstacle à communiquer et décision clinique avant de réessayer.',
          'Reread the distinction between barrier to communicate and clinical decision before trying again.',
          'اقرأ التمييز بين العائق الواجب إبلاغه والقرار السريري قبل إعادة المحاولة.',
        ),
      },
      pairingPolicy: 'one_to_one',
      leftItems: [{
        id: 'barrier-fear',
        text: localized('Peur ou anxiété après l’exposition', 'Fear or anxiety after exposure', 'الخوف أو القلق بعد التعرض'),
      }, {
        id: 'barrier-stigma',
        text: localized('Crainte du jugement ou de la stigmatisation', 'Fear of judgment or stigma', 'الخوف من الحكم أو الوصمة'),
      }, {
        id: 'barrier-work',
        text: localized('Contraintes professionnelles et horaires de travail', 'Work constraints and schedules', 'القيود المهنية وساعات العمل'),
      }, {
        id: 'barrier-transport',
        text: localized('Difficultés de transport ou d’accès', 'Transport or access difficulties', 'صعوبات النقل أو الوصول'),
      }, {
        id: 'barrier-unclear',
        text: localized('Instructions professionnelles peu claires', 'Unclear professional instructions', 'تعليمات المختص غير الواضحة'),
      }],
      rightItems: [{
        id: 'resp-anxiety',
        text: localized('Signaler votre anxiété au médecin référent', 'Report your anxiety to the referring physician', 'إبلاغ طبيبك المختص بقلقك'),
      }, {
        id: 'resp-no-blame',
        text: localized('Expliquer votre situation sans accuser personne', 'Explain your situation without blaming anyone', 'شرح حالتك دون إلقاء اللوم على أحد'),
      }, {
        id: 'resp-schedule',
        text: localized('Demander un rendez-vous adapté à vos contraintes', 'Request an appointment suited to your constraints', 'طلب موعد يناسب قيودك'),
      }, {
        id: 'resp-transport',
        text: localized('Informer le professionnel de vos difficultés de déplacement', 'Inform the professional of your travel difficulties', 'إبلاغ المختص بصعوبات تنقلك'),
      }, {
        id: 'resp-clarify',
        text: localized('Demander que les consignes vous soient réexpliquées', 'Ask for the instructions to be re-explained', 'طلب إعادة شرح التعليمات'),
      }],
      correctPairs: [{
        leftId: 'barrier-fear',
        rightId: 'resp-anxiety',
      }, {
        leftId: 'barrier-stigma',
        rightId: 'resp-no-blame',
      }, {
        leftId: 'barrier-work',
        rightId: 'resp-schedule',
      }, {
        leftId: 'barrier-transport',
        rightId: 'resp-transport',
      }, {
        leftId: 'barrier-unclear',
        rightId: 'resp-clarify',
      }],
      retryPolicy: { allowRetry: true },
      objectiveIds: ['objective-followup-recognize-barriers'],
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'activity-m404-scenario-clarification',
      type: 'scenario_branch',
      prompt: localized(
        'Une professionnelle de santé reçoit, à l’issue d’un suivi, une consigne qu’elle juge peu claire. Elle hésite entre appliquer la consigne telle qu’elle la comprend et demander une précision au professionnel. Que doit-elle comprendre ?',
        'A health professional receives, at the end of follow-up, an instruction they consider unclear. They hesitate between applying the instruction as they understand it and asking the professional for clarification. What should they understand?',
        'تتلقى أخصائية صحة، في نهاية المتابعة، تعليمًا تراه غير واضح. وهي تتردد بين تطبيق التعليم كما تفهمه وبين طلب توضيح من المختص. ماذا يجب أن تفهم؟',
      ),
      instructions: localized(
        'Choisissez une option, lisez le retour, puis réfléchissez à la façon de demander une précision de manière constructive.',
        'Choose an option, read the feedback, then reflect on how to request clarification constructively.',
        'اختر خيارًا، اقرأ الملاحظات، ثم فكر في كيفية طلب توضيح بشكل بنّاء.',
      ),
      hint: localized(
        'Demander une précision n’est pas remettre en cause le professionnel ; c’est s’assurer que la consigne est bien comprise.',
        'Asking for clarification is not challenging the professional; it is ensuring the instruction is well understood.',
        'طلب التوضيح ليس معارضة للمختص؛ بل هو التأكد من فهم التعليم جيدًا.',
      ),
      feedback: localized(
        'La communication claire et sans blame préserve la sécurité du suivi. La décision clinique reste au professionnel.',
        'Clear, non-blaming communication preserves follow-up safety. The clinical decision remains with the professional.',
        'التواصل الواضح وغير اللوماني يحافظ على سلامة المتابعة. والقرار السريري يبقى للمختص.',
      ),
      feedbackSpec: {
        outcome: localized(
          'Reconnaître qu’une consigne peu claire doit être précisée avec le professionnel.',
          'Recognize that an unclear instruction must be clarified with the professional.',
          'التعرف على أن التعليم غير الواضح يجب توضيحه مع المختص.',
        ),
        rationale: localized(
          'Demander une précision est une participation responsable : elle évite toute application erronée et préserve le rôle décisionnel du professionnel.',
          'Requesting clarification is responsible participation: it avoids misapplication and preserves the professional’s decision-making role.',
          'طلب التوضيح هو مشاركة مسؤولة: فهو يتجنب التطبيق الخاطئ ويحافظ على دور المختص في اتخاذ القرار.',
        ),
        correctiveTakeaway: localized(
          'Demandez une précision avant d’agir, puis suivez la décision du professionnel.',
          'Ask for clarification before acting, then follow the professional’s decision.',
          'اطلب توضيحًا قبل التصرف، ثم اتبع قرار المختص.',
        ),
        clinicalBoundary: localized(
          'Ce scénario ne choisit aucun examen, traitement ou calendrier clinique.',
          'This scenario chooses no test, treatment or clinical schedule.',
          'لا يختار هذا السيناريو أي فحص أو علاج أو جدول سريري.',
        ),
        retryGuidance: localized(
          'Relisez la section sur le dialogue professionnel avant de réessayer.',
          'Reread the section on professional dialogue before trying again.',
          'اقرأ قسم الحوار المهني قبل إعادة المحاولة.',
        ),
      },
      scenarioLabel: localized(
        'Cas fictif : consigne peu claire après le suivi',
        'Fictional case: unclear instruction after follow-up',
        'حالة افتراضية: تعليم غير واضح بعد المتابعة',
      ),
      branches: [{
        id: 'm404-branch-apply-own',
        label: localized('Appliquer la consigne telle que vous la comprenez', 'Apply the instruction as you understand it', 'تطبيق التعليم كما تفهمه'),
        outcomeText: localized(
          'Vous risquez de mal appliquer la consigne. Il est plus sûr de demander une précision au professionnel avant d’agir.',
          'You risk misapplying the instruction. It is safer to ask the professional for clarification before acting.',
          'تخاطر بتطبيق التعليم بشكل خاطئ. والأكثر أمانًا هو طلب توضيح من المختص قبل التصرف.',
        ),
        nextBranchId: 'm404-node-corrected',
      }, {
        id: 'm404-branch-ask-clarify',
        label: localized('Demander une précision au professionnel avant d’agir', 'Ask the professional for clarification before acting', 'طلب توضيح من المختص قبل التصرف'),
        outcomeText: localized(
          "C’est la bonne attitude. Vous vous assurez que la consigne est comprise et vous gardez le contact avec le professionnel.",
          'That is the right attitude. You ensure the instruction is understood and stay in contact with the professional.',
          'هذه هي الموقف الصحيح. أنت تتحقق من فهم التعليم وتبقى على اتصال بالمختص.',
        ),
        nextBranchId: 'm404-node-terminal',
      }],
      initialBranchId: 'm404-branch-apply-own',
      terminalBranchIds: ['m404-node-corrected', 'm404-node-terminal'],
      fictionalCase: true,
      initialNodeId: 'm404-node-start',
      nodes: [{
        id: 'm404-node-start',
        text: localized(
          'Une professionnelle reçoit une consigne peu claire après son suivi. Elle doit décider si elle l’applique telle quelle ou si elle demande une précision.',
          'A professional receives an unclear instruction after her follow-up. She must decide whether to apply it as is or ask for clarification.',
          'تتلقى أخصائية تعليمًا غير واضح بعد متابعتها. ويجب أن تقرر هل تطبقه كما هو أم تطلب توضيحًا.',
        ),
        choices: [{
          id: 'm404-choice-apply-own',
          text: localized('Appliquer la consigne telle quelle', 'Apply the instruction as is', 'تطبيق التعليم كما هو'),
          feedback: {
            rationale: localized(
              'Appliquer sans vérifier risque une mauvaise compréhension. Demander une précision préserve la sécurité du suivi.',
              'Applying without checking risks misunderstanding. Requesting clarification preserves follow-up safety.',
              'التطبيق دون التحقق يخاطر بسوء الفهم. وطلب التوضيح يحافظ على سلامة المتابعة.',
            ),
            correctiveTakeaway: localized(
              'Demandez toujours une précision quand l’instruction n’est pas claire.',
              'Always ask for clarification when the instruction is unclear.',
              'اطلب دائمًا توضيحًا عندما يكون التعليم غير واضح.',
            ),
            clinicalBoundary: localized('Aucune décision clinique n’est prise ici.', 'No clinical decision is made here.', 'لا يُتخذ أي قرار سريري هنا.'),
          },
          nextNodeId: 'm404-node-corrected',
        }, {
          id: 'm404-choice-ask-clarify',
          text: localized('Demander une précision avant d’agir', 'Ask for clarification before acting', 'طلب توضيح قبل التصرف'),
          feedback: {
            rationale: localized(
              'C’est la bonne attitude. Vous vérifiez la compréhension et gardez le contact avec le professionnel.',
              'That is the right attitude. You verify understanding and stay in contact with the professional.',
              'هذه هي الموقف الصحيح. أنت تتحقق من الفهم وتبقى على اتصال بالمختص.',
            ),
            correctiveTakeaway: localized(
              'Demandez une précision, puis appliquez selon la décision du professionnel.',
              'Ask for clarification, then apply according to the professional’s decision.',
              'اطلب توضيحًا، ثم طبق وفقًا لقرار المختص.',
            ),
            clinicalBoundary: localized('Aucune décision clinique n’est prise ici.', 'No clinical decision is made here.', 'لا يُتخذ أي قرار سريري هنا.'),
          },
          nextNodeId: 'm404-node-terminal',
        }],
      }, {
        id: 'm404-node-corrected',
        text: localized(
          'Après ce rappel, que retenez-vous sur la demande de précision ?',
          'After this reminder, what do you remember about requesting clarification?',
          'بعد هذا التذكير، ماذا تتذكر عن طلب التوضيح؟',
        ),
        choices: [{
          id: 'm404-choice-corrected-final',
          text: localized(
            'Demander une précision au professionnel avant d’agir, sans modifier le suivi seul.',
            'Ask the professional for clarification before acting, without modifying follow-up alone.',
            'طلب توضيح من المختص قبل التصرف، دون تعديل المتابعة بمفردك.',
          ),
          feedback: {
            rationale: localized(
              'Demander une précision est une participation constructive ; le professionnel décide de la conduite à tenir.',
              'Requesting clarification is constructive participation; the professional decides on the course of action.',
              'طلب التوضيح هو مشاركة بنّاءة؛ والمختص يقرر المسار الواجب اتباعه.',
            ),
            correctiveTakeaway: localized(
              'Demandez, puis appliquez selon la décision du professionnel.',
              'Ask, then apply according to the professional’s decision.',
              'اطلب، ثم طبق وفقًا لقرار المختص.',
            ),
            clinicalBoundary: localized('Aucune décision clinique n’est prise ici.', 'No clinical decision is made here.', 'لا يُتخذ أي قرار سريري هنا.'),
          },
          nextNodeId: 'm404-node-terminal',
        }],
      }, {
        id: 'm404-node-terminal',
        text: localized('Compris', 'Understood', 'مفهوم'),
        choices: [],
        terminal: {
          state: 'completed',
          debrief: localized(
            'Demander une précision quand une consigne est peu claire est une participation responsable. Le professionnel interprète et décide ; vous communiquez et restez en contact.',
            'Requesting clarification when an instruction is unclear is responsible participation. The professional interprets and decides; you communicate and stay in contact.',
            'طلب توضيح عندما يكون التعليم غير واضح هو مشاركة مسؤولة. والمختص يفسر ويقرر؛ وأنت تبلغ وتبقى على اتصال.',
          ),
        },
      }],
      retryPolicy: { allowRetry: true },
      objectiveIds: ['objective-followup-request-clarification', 'objective-followup-maintain-contact'],
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'activity-m404-questions-constructed-recall',
      type: 'constructed_recall',
      prompt: localized(
        'Avant votre prochaine consultation de suivi, formulez une ou deux questions claires et sans blame que vous pourriez poser au clinicien. Par exemple : “Que signifie ce résultat dans mon cas ?”, “Pourquoi cet examen est-il proposé ?”, “Quand dois-je revenir ?”.',
        'Before your next follow-up consultation, formulate one or two clear, non-blaming questions you could ask the clinician. For example: “What does this result mean in my case?”, “Why is this examination proposed?”, “When should I come back?”.',
        'قبل استشارتك القادمة للمتابعة، صغ سؤالًا واحدًا أو سؤالين واضحين وغير لومانيين يمكنك طرحهما على طبيبك المعالج. على سبيل المثال: « ماذا تعني هذه النتيجة في حالتي؟ »، « لماذا يُقترح هذا الفحص؟ »، « متى أعود؟ ».',
      ),
      instructions: localized(
        'Écrivez vos questions avec vos propres mots, puis comparez avec le modèle ci-dessous. Ce que vous écrivez ici n’est pas enregistré ni évalué.',
        'Write your questions in your own words, then compare with the model below. What you write here is not recorded or evaluated.',
        'اكتب أسئلتك بكلماتك، ثم قارن مع النموذج أدناه. ما تكتبه هنا لا يُسجل ولا يُقيّم.',
      ),
      modelAnswer: localized(
        '1. Que signifie ce résultat dans ma situation personnelle ? 2. Pourquoi cet examen supplémentaire est-il proposé, et qu’apportera-t-il ? 3. Quand dois-je revenir pour la prochaine étape du suivi ?',
        '1. What does this result mean in my personal situation? 2. Why is this additional examination proposed, and what will it add? 3. When should I come back for the next step of follow-up?',
        '1. ماذا تعني هذه النتيجة في وضعي الشخصي؟ 2. لماذا يُقترح هذا الفحص التكميلي، وماذا سيضيف؟ 3. متى أعود للخطوة التالية من المتابعة؟',
      ),
      comparisonGuidance: localized(
        'Vérifiez que vos questions sont claires, sans blame, et adressées au clinicien. Évitez d’interpréter vous-même le résultat ou de décider de modifier le suivi.',
        'Check that your questions are clear, non-blaming, and addressed to the clinician. Avoid interpreting the result yourself or deciding to modify follow-up.',
        'تحقق من أن أسئلتك واضحة، وغير لومانية، وموجهة إلى الطبيب المعالج. وتجنب تفسير النتيجة بنفسك أو اتخاذ قرار بتعديل المتابعة.',
      ),
      reflectionPrompt: localized(
        'Pourquoi est-il préférable de poser des questions au clinicien plutôt que d’interpréter le résultat soi-même ?',
        'Why is it preferable to ask the clinician questions rather than interpret the result yourself?',
        'لماذا من الأفضل طرح الأسئلة على الطبيب المعالج بدلاً من تفسير النتيجة بنفسك؟',
      ),
      feedback: localized(
        'Posez des questions claires et sans blame à votre clinicien. L’interprétation et la décision de suivi restent de sa responsabilité.',
        'Ask clear, non-blaming questions to your clinician. Interpretation and follow-up decision remain their responsibility.',
        'اطرح أسئلة واضحة وغير لومانية على طبيبك المعالج. ويبقى التفسير وقرار المتابعة مسؤولية الطبيب.',
      ),
      feedbackSpec: {
        outcome: localized(
          'Formuler une ou deux questions claires et sans blame pour le clinicien.',
          'Formulate one or two clear, non-blaming questions for the clinician.',
          'صياغة سؤال أو سؤالين واضحين وغير لومانيين للطبيب.',
        ),
        rationale: localized(
          'Préparer des questions permet d’obtenir l’interprétation professionnelle sans s’autodiagnostiquer ni modifier le suivi seul.',
          'Preparing questions allows obtaining professional interpretation without self-diagnosing or modifying follow-up alone.',
          'إعداد الأسئلة يتيح الحصول على التفسير المهني دون التشخيص الذاتي أو تعديل المتابعة وحدك.',
        ),
        correctiveTakeaway: localized(
          'Vos questions servent le dialogue avec le professionnel ; elles ne remplacent pas son jugement.',
          'Your questions serve the dialogue with the professional; they do not replace their judgment.',
          'تساعد أسئلتك في الحوار مع المختص؛ ولا تحل محل حكمه.',
        ),
        clinicalBoundary: localized(
          'Cette activité est privée et non enregistrée. Elle ne constitue pas un avis médical ni une décision de suivi.',
          'This activity is private and not recorded. It does not constitute medical advice or a follow-up decision.',
          'هذه النشاط خاصة وغير مسجلة. ولا تشكل نصيحة طبية ولا قرار متابعة.',
        ),
        retryGuidance: localized(
          'Relisez l’exemple de questions avant de reformuler les vôtres.',
          'Reread the example questions before reformulating yours.',
          'اقرأ مثال الأسئلة قبل إعادة صياغة أسئلتك.',
        ),
      },
      objectiveIds: ['objective-followup-prepare-questions'],
      status: 'draft',
      contentCategory: 'clinical',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    },
  ],
  objectives: [{
    id: 'objective-active-retrieval',
    statement: localized(
      'Expliquer à quoi sert la récupération active dans une courte révision.',
      'Explain the purpose of active retrieval in a short review.',
      'شرح الغرض من الاستدعاء النشط في مراجعة قصيرة.',
    ),
    cognitiveLevel: 'understand',
    moduleId: 'module-understand-aes',
    lessonId: 'lesson-active-retrieval',
    prerequisiteObjectiveIds: [],
    assessmentActivityIds: ['activity-active-retrieval'],
    tags: ['retrieval', 'microlearning'],
    institutionSpecific: false,
    status: 'under_clinical_review',
    contentCategory: 'educational',
    curriculumScope: 'supplementary',
    review: {
      version: '1.0.0',
      sourceReferences: ['source-roediger-butler-2011'],
      publicationEvidence: educationalEvidence(),
    },
  }, {
    id: 'objective-active-retrieval-v1-1',
    statement: localized(
      'Distinguer une tentative de rappel d’une relecture et décrire une séquence de rappel puis de vérification.',
      'Distinguish a retrieval attempt from rereading and describe a recall-then-check sequence.',
      'تمييز محاولة الاستدعاء عن إعادة القراءة ووصف تسلسل التذكر ثم التحقق.',
    ),
    cognitiveLevel: 'apply',
    moduleId: 'module-understand-aes',
    lessonId: 'lesson-active-retrieval-v1-1',
    prerequisiteObjectiveIds: [],
    assessmentActivityIds: [
      'activity-active-retrieval-application-v1-1',
      'activity-active-retrieval-final-v1-1',
    ],
    tags: ['retrieval', 'microlearning'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'educational',
    curriculumScope: 'supplementary',
    review: {
      version: '1.1.0',
      sourceReferences: ['source-roediger-butler-2011'],
    },
  }, {
      id: 'objective-active-retrieval-v1-2',
      statement: localized(
        'Distinguer le rappel de la relecture, choisir une séquence de rappel-vérification dans une situation d’étude fictive et la reformuler dans l’ordre.',
        'Distinguish retrieval from rereading, choose a recall-and-check sequence in a fictional study situation, and restate its steps in order.',
        'ميّز الاستدعاء عن إعادة القراءة، واختر تسلسل التذكر والتحقق في موقف دراسي افتراضي، وأعد صياغة خطواته بالترتيب.',
      ),
      cognitiveLevel: 'apply',
      moduleId: 'module-understand-aes',
      lessonId: 'lesson-active-retrieval-v1-2',
      prerequisiteObjectiveIds: [],
      assessmentActivityIds: [
        'activity-active-retrieval-discrimination-v1-2',
        'activity-active-retrieval-application-v1-2',
        'activity-active-retrieval-final-order-v1-2',
      ],
      tags: ['retrieval', 'microlearning', 'application'],
      institutionSpecific: false,
      status: 'draft',
      contentCategory: 'educational',
      curriculumScope: 'supplementary',
      review: {
        version: '1.2.0',
        sourceReferences: ['source-roediger-butler-2011'],
      },
  }, {
    id: 'objective-active-retrieval-v1-3',
    statement: localized(
      'Distinguer le rappel de la relecture, choisir une séquence de rappel-vérification dans un contexte fictif et en reconstruire les étapes avec ses propres mots.',
      'Distinguish retrieval from rereading, choose a recall-and-check sequence in a fictional context, and reconstruct its steps in your own words.',
      'ميّز الاستدعاء عن إعادة القراءة، واختر تسلسل التذكر والتحقق في سياق افتراضي، وأعد بناء خطواته بكلماتك الخاصة.',
    ),
    cognitiveLevel: 'apply',
    moduleId: 'module-understand-aes',
    lessonId: 'lesson-active-retrieval-v1-3',
    prerequisiteObjectiveIds: [],
    assessmentActivityIds: ['activity-active-retrieval-discrimination-v1-3'],
    tags: ['retrieval', 'microlearning', 'application', 'constructed-recall'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'educational',
    curriculumScope: 'supplementary',
    review: {
      version: '1.3.3',
      sourceReferences: ['source-roediger-butler-2011'],
    },
  }, {
    id: 'objective-aes-definition',
    statement: localized(
      'Distinguer une exposition au sang de l’infection ou de la maladie.',
      'Distinguish a blood exposure from infection or disease.',
      'تمييز التعرض للدم عن العدوى أو المرض.',
    ),
    cognitiveLevel: 'understand',
    moduleId: 'module-understand-aes',
    lessonId: 'lesson-aes-definition',
    prerequisiteObjectiveIds: [],
    assessmentActivityIds: ['activity-aes-definition', 'activity-aes-definition-triage-matching'],
    tags: ['aes', 'definition', 'classification'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    },
  }, {
    id: 'objective-aes-routes',
    statement: localized(
      'Reconnaître les principales routes d’exposition et distinguer peau saine et peau lésée.',
      'Recognize the main exposure routes and distinguish intact from damaged skin.',
      'التعرف إلى مسارات التعرض الرئيسية وتمييز الجلد السليم عن الجلد المتضرر.',
    ),
    cognitiveLevel: 'understand',
    moduleId: 'module-understand-aes',
    lessonId: 'lesson-aes-routes-categories',
    prerequisiteObjectiveIds: ['objective-aes-definition'],
    assessmentActivityIds: ['activity-aes-routes', 'activity-aes-routes-matching'],
    tags: ['aes', 'routes', 'skin-integrity'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'objective-aes-fluids',
    statement: localized(
      'Distinguer les contextes de fluides hématiques et non hématiques sans calculer un risque individuel.',
      'Distinguish bloody and non-bloody fluid contexts without calculating individual risk.',
      'تمييز سياقات السوائل الدموية وغير الدموية دون حساب مخاطر فردية.',
    ),
    cognitiveLevel: 'understand',
    moduleId: 'module-understand-aes',
    lessonId: 'lesson-aes-fluids-and-risk',
    prerequisiteObjectiveIds: ['objective-aes-routes'],
    assessmentActivityIds: ['activity-aes-fluids', 'activity-aes-fluids-matching'],
    tags: ['aes', 'fluids', 'classification'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    },
  }, {
    id: 'objective-aes-factual-reporting',
    statement: localized(
      'Choisir un compte rendu bref qui sépare les faits observables des interprétations non vérifiées et des démarches administratives.',
      'Select a concise account that separates observable facts from unverified interpretations and administrative claims.',
      'اختيار وصف موجز يفصل الوقائع الملحوظة عن التفسيرات غير المتحققة والإجراءات الإدارية.',
    ),
    cognitiveLevel: 'apply',
    moduleId: 'module-understand-aes',
    lessonId: 'lesson-aes-exposure-and-reporting',
    prerequisiteObjectiveIds: ['objective-aes-definition', 'objective-aes-routes'],
    assessmentActivityIds: [
      'activity-aes-factual-reporting',
      'activity-aes-reporting-register-matching',
      'activity-aes-reporting-filing-boundary',
    ],
    tags: ['aes', 'reporting', 'privacy'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'educational',
    curriculumScope: 'core',
    review: {
      version: '1.2.3',
      sourceReferences: ['source-tunisia-privacy-law-2004-63', 'source-guide-national-aes-2025'],
    },
  }, {
    id: 'objective-system-level-prevention',
    statement: localized(
      'Distinguer les repères de prévention du Guide des conclusions causales ou procédures locales non établies.',
      'Distinguish the Guide’s prevention points from unsupported causal conclusions or local procedures.',
      'التمييز بين مبادئ الوقاية الواردة في الدليل والاستنتاجات السببية أو الإجراءات المحلية غير المثبتة.',
    ),
    cognitiveLevel: 'apply',
    moduleId: 'module-prevent-aes',
    lessonId: 'lesson-prevention-system-safety',
    prerequisiteObjectiveIds: [],
    assessmentActivityIds: [
      'activity-prevention-system-safety',
      'activity-prevention-role-collaboration-matching',
      'activity-prevention-system-safety-application',
    ],
    tags: ['aes', 'prevention', 'systems-safety'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'educational',
    curriculumScope: 'core',
    review: {
      version: '1.2.1',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'objective-standard-precautions',
    statement: localized(
      'Reconnaître les précautions standard comme un cadre général dont l’application tient compte de l’activité.',
      'Recognize standard precautions as a general framework applied with regard to the activity.',
      'التعرّف على الاحتياطات القياسية كإطار عام يراعي النشاط عند تطبيقه.',
    ),
    cognitiveLevel: 'understand',
    moduleId: 'module-prevent-aes',
    lessonId: 'lesson-prevention-standard-precautions',
    prerequisiteObjectiveIds: ['objective-system-level-prevention'],
    assessmentActivityIds: [
      'activity-prevention-standard-precautions',
      'activity-prevention-standard-precautions-matching',
    ],
    tags: ['aes', 'prevention', 'standard-precautions'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'objective-sharps-workspace',
    statement: localized(
      'Identifier les principes de prévention des blessures par objets piquants et tranchants sans définir une procédure locale.',
      'Identify sharps-injury prevention principles without defining a local procedure.',
      'تحديد مبادئ الوقاية من إصابات الأدوات الحادة والوخزية دون وضع إجراء محلي.',
    ),
    cognitiveLevel: 'understand',
    moduleId: 'module-prevent-aes',
    lessonId: 'lesson-prevention-sharps-workspace',
    prerequisiteObjectiveIds: ['objective-standard-precautions'],
    assessmentActivityIds: [
      'activity-prevention-sharps-workspace',
      'activity-prevention-sharps-classification',
    ],
    tags: ['aes', 'prevention', 'sharps', 'workspace'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'objective-hand-hygiene-rubbing-movements',
    statement: localized(
      'Reconnaître les six mouvements de friction représentés dans l’affiche de l’OMS sans en déduire une procédure locale.',
      'Recognize the six rubbing movements shown in the WHO poster without inferring a local procedure.',
      'التعرّف على حركات الفرك الست الواردة في ملصق منظمة الصحة العالمية دون استنتاج إجراء محلي.',
    ),
    cognitiveLevel: 'understand',
    moduleId: 'module-prevent-aes',
    lessonId: 'lesson-hand-hygiene-rubbing-movements',
    prerequisiteObjectiveIds: ['objective-standard-precautions'],
    assessmentActivityIds: [],
    tags: ['hand-hygiene', 'friction', 'visual-sequence'],
    institutionSpecific: false,
    status: 'under_clinical_review',
    contentCategory: 'clinical',
    curriculumScope: 'supplementary',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-who-handrub-poster-2009'],
    },
  }, {
    id: 'objective-p14-branching-exposure-response',
    statement: localized(
      'Reconnaître une situation d’exposition fictive, distinguer le signalement responsable de l’inaction et demander une évaluation professionnelle sans choisir un traitement.',
      'Recognize a fictional exposure situation, distinguish responsible reporting from inaction and seek professional evaluation without choosing treatment.',
      'التعرف على حالة تعرض افتراضية وتمييز الإبلاغ المسؤول عن عدم التصرف وطلب تقييم مهني دون اختيار علاج.',
    ),
    cognitiveLevel: 'apply',
    moduleId: 'module-react-immediately',
    lessonId: 'lesson-p14-reporting-and-prevention-scenario',
    prerequisiteObjectiveIds: ['objective-exposure-route-boundary'],
    assessmentActivityIds: ['activity-p14-workplace-exposure-scenario'],
    tags: ['aes', 'branching', 'reporting', 'professional-guidance'],
    institutionSpecific: false,
    status: 'under_clinical_review',
    contentCategory: 'clinical',
    curriculumScope: 'supplementary',
    review: {
      version: '0.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'objective-immediate-exposure-response',
    statement: localized(
      'Reconnaître les premiers gestes soutenus pour une exposition cutanée, oculaire ou muqueuse et demander une évaluation professionnelle rapide sans choisir un PEP.',
      'Recognize supported first-response concepts for cutaneous, ocular or mucosal exposure and seek prompt professional evaluation without selecting PEP.',
      'التعرف على مفاهيم الاستجابة الأولية المدعومة للتعرض الجلدي أو العين أو الأغشية المخاطية وطلب تقييم مهني سريع دون اختيار الوقاية بعد التعرض.',
    ),
    cognitiveLevel: 'understand',
    moduleId: 'module-react-immediately',
    lessonId: 'lesson-immediate-exposure-response',
    prerequisiteObjectiveIds: [],
    assessmentActivityIds: [],
    tags: ['aes', 'immediate-response', 'first-aid', 'professional-evaluation'],
    institutionSpecific: false,
    status: 'under_clinical_review',
    contentCategory: 'clinical',
    curriculumScope: 'supplementary',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    },
  }, {
    id: 'objective-ppe-donning-doffing-cdc-example-1',
    statement: localized(
      'Reconnaître un ordre documenté d’habillage et un exemple de retrait des EPI, sans les confondre avec une procédure locale universelle.',
      'Recognize one documented PPE donning order and one removal example without treating them as a universal local procedure.',
      'التعرّف على ترتيب موثق لارتداء معدات الوقاية ومثال لنزعها دون اعتبارهما إجراءً محلياً عاماً.',
    ),
    cognitiveLevel: 'understand',
    moduleId: 'module-prevent-aes',
    lessonId: 'lesson-ppe-donning-doffing-cdc-example-1',
    prerequisiteObjectiveIds: ['objective-standard-precautions'],
    assessmentActivityIds: [],
    tags: ['ppe', 'donning', 'doffing', 'visual-sequence'],
    institutionSpecific: false,
    status: 'under_clinical_review',
    contentCategory: 'clinical',
    curriculumScope: 'supplementary',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-cdc-ppe-sequence', 'source-guide-national-aes-2025'],
    },
  }, {
    id: 'objective-professional-follow-up-boundary',
    statement: localized(
      'Expliquer pourquoi le suivi post-AES coordonne cinq dimensions complémentaires et reste défini par une personne autorisée sans calendrier autonome.',
      'Explain why post-AES follow-up coordinates five complementary dimensions and remains defined by an authorized clinician rather than self-discontinued.',
      'شرح لماذا تنسّق متابعة ما بعد التعرض خمسة أبعاد متكاملة وتظل محددة من جهة مخولة دون إنهاء ذاتي.',
    ),
    cognitiveLevel: 'understand',
    moduleId: 'module-understand-followup',
    lessonId: 'lesson-professional-follow-up-boundary',
    prerequisiteObjectiveIds: ['objective-professional-consultation-boundary'],
    assessmentActivityIds: [
      'activity-professional-follow-up-boundary',
      'activity-m401-dimensions-matching',
      'activity-m401-followup-discontinuation-scenario',
    ],
    tags: ['aes', 'follow-up', 'clinical-boundary', 'continuity'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-baraketi-2026'],
    },
  }, {
    id: 'objective-professional-consultation-boundary',
    statement: localized(
      'Préparer les faits sans auto-diagnostic (« 5 repères + 1 vérité ») et expliquer pourquoi seul le médecin référent réalise l’évaluation clinique.',
      'Prepare factual handover cues without self-diagnosis (“5 cues + 1 truth”) and explain why only the referring physician performs clinical evaluation.',
      'تهيئة المعطيات الواقعية دون تشخيص ذاتي وشرح لماذا يظل التقييم السريري والقرار الوقائي من اختصاص الطبيب المرجعي.',
    ),
    cognitiveLevel: 'understand',
    moduleId: 'module-consult-promptly',
    lessonId: 'lesson-professional-consultation-boundary',
    prerequisiteObjectiveIds: ['objective-aes-factual-reporting'],
    assessmentActivityIds: [
      'activity-professional-consultation-boundary',
      'activity-m301-role-separation-matching',
    ],
    tags: ['aes', 'consultation', 'clinical-boundary', 'handover'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025', 'source-dssb-arv-2022', 'source-tunisia-privacy-law-2004-63'],
    },
  }, {
    id: 'objective-exposure-route-boundary',
    statement: localized(
      'Distinguer factuellement les voies cutanées, percutanées et muqueuses pour orienter l’évaluation professionnelle sans choisir soi-même antiseptique ou durée.',
      'Distinguish cutaneous, percutaneous, and mucosal exposure routes factually to support handover without self-selecting antiseptic agents or rinse timing.',
      'تمييز المسارات الجلدية وعبر الجلد والمخاطية بموضوعية لتهيئة التقييم المهني دون اختيار مطهر أو مدة ذاتياً.',
    ),
    cognitiveLevel: 'understand',
    moduleId: 'module-react-immediately',
    lessonId: 'lesson-immediate-response-boundary',
    prerequisiteObjectiveIds: ['objective-aes-routes'],
    assessmentActivityIds: [
      'activity-exposure-route-boundary',
      'activity-m201-route-role-matching',
    ],
    tags: ['aes', 'exposure-routes', 'clinical-boundary'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'objective-skin-percutaneous-wash',
    statement: localized(
      'Repérer la formulation du guide concernant le nettoyage à l’eau courante avec du savon pour les piqûres, blessures ou contacts directs sur peau lésée, sans compléter la conduite au-delà du texte vérifié.',
      'Identify the guide’s wording on cleaning with running water and soap for punctures, injuries or direct contact on damaged skin, without extending beyond the verified text.',
      'تحديد عبارة الدليل حول التنظيف بالماء الجاري والصابون عند الوخز أو الإصابة أو التلامس المباشر مع جلد متضرر، دون إضافة ما يتجاوز النص الموثق.',
    ),
    cognitiveLevel: 'understand',
    moduleId: 'module-react-immediately',
    lessonId: 'module-react-immediately-lesson-02',
    prerequisiteObjectiveIds: ['objective-exposure-route-boundary'],
    assessmentActivityIds: [
      'activity-skin-percutaneous-wash',
      'activity-skin-percutaneous-wash-scope-matching',
    ],
    tags: ['aes', 'immediate-response', 'skin', 'source-reading'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'objective-prohibited-gestures',
    statement: localized(
      'Identifier les trois gestes que le Guide national cite explicitement comme étant à proscrire, sans étendre cette liste.',
      'Identify the three actions the national guide explicitly lists as to be avoided, without extending that list.',
      'تحديد الأفعال الثلاثة التي ينص الدليل الوطني صراحة على تجنبها دون توسيع القائمة.',
    ),
    cognitiveLevel: 'remember',
    moduleId: 'module-react-immediately',
    lessonId: 'module-react-immediately-lesson-04',
    prerequisiteObjectiveIds: ['objective-exposure-route-boundary'],
    assessmentActivityIds: ['activity-prohibited-gestures'],
    tags: ['aes', 'immediate-response', 'source-reading', 'clinical-boundary'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    review: {
      version: '1.2.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'objective-followup-five-dimensions',
    statement: localized(
      'Distinguer les cinq dimensions complémentaires du suivi post-AES et comprendre pourquoi chaque situation est adaptée par le professionnel.',
      'Distinguish the five complementary dimensions of post-AES follow-up and understand why each situation is adapted by the professional.',
      'تمييز الأبعاد الخمسة المتكاملة للمتابعة بعد حادث التعرض للدم وفهم لماذا تُكيّف كل حالة بواسطة المختص.',
    ),
    cognitiveLevel: 'understand',
    moduleId: 'module-understand-followup',
    lessonId: 'module-understand-followup-lesson-02',
    assessmentActivityIds: [
      'activity-m402-dimensions-matching',
      'activity-m402-two-pathways-scenario',
      'activity-m402-constructed-recall',
    ],
    tags: ['follow-up', 'dimensions', 'clinical-boundary'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  }, {
    id: 'objective-followup-results-interpretation',
    statement: localized(
      'Interpréter un résultat de suivi comme une information à un instant T, sans en déduire un diagnostic ni arrêter le suivi de sa propre initiative.',
      'Interpret a follow-up result as information at one point in time, without deducing a diagnosis or stopping follow-up on your own initiative.',
        'تفسير نتيجة المتابعة كمعلومة في لحظة زمنية، دون الاستدلال منها على تشخيص أو إيقاف المتابعة بمبادرة ذاتية.',
    ),
    cognitiveLevel: 'understand',
    moduleId: 'module-understand-followup',
    lessonId: 'module-understand-followup-lesson-03',
    prerequisiteObjectiveIds: [],
    assessmentActivityIds: [
      'activity-m403-results-comparison',
      'activity-m403-questions-constructed-recall',
      'activity-m403-scenario-branch',
    ],
    tags: ['follow-up', 'results-interpretation', 'clinical-boundary'],
    institutionSpecific: false,
    status: 'draft',
    contentCategory: 'clinical',
    curriculumScope: 'core',
    review: {
      version: '0.1.0',
      sourceReferences: ['source-guide-national-aes-2025'],
    },
  },
  {
      id: 'objective-followup-communicate-information',
      statement: localized(
        'Identifier les informations et difficultés à communiquer au professionnel durant le suivi.',
        'Identify the information and difficulties to communicate to the professional during follow-up.',
        'تحديد المعلومات والصعوبات التي يجب إبلاغ المختص بها خلال المتابعة.',
      ),
      cognitiveLevel: 'understand',
      moduleId: 'module-understand-followup',
      lessonId: 'module-understand-followup-lesson-04',
      prerequisiteObjectiveIds: [],
      assessmentActivityIds: ['activity-m404-barriers-matching', 'activity-m404-scenario-clarification', 'activity-m404-questions-constructed-recall'],
      tags: ['follow-up', 'communication', 'clinical-boundary'],
      institutionSpecific: false,
      status: 'draft',
      contentCategory: 'clinical',
      curriculumScope: 'core',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'objective-followup-prepare-questions',
      statement: localized(
        'Préparer des questions claires et sans blame à poser au clinicien lors de la consultation.',
        'Prepare clear, non-blaming questions to ask the clinician during the consultation.',
        'إعداد أسئلة واضحة وغير لومانية لطرحها على الطبيب المعالج خلال الاستشارة.',
      ),
      cognitiveLevel: 'understand',
      moduleId: 'module-understand-followup',
      lessonId: 'module-understand-followup-lesson-04',
      prerequisiteObjectiveIds: [],
      assessmentActivityIds: ['activity-m404-questions-constructed-recall'],
      tags: ['follow-up', 'questions', 'clinical-boundary'],
      institutionSpecific: false,
      status: 'draft',
      contentCategory: 'clinical',
      curriculumScope: 'core',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'objective-followup-recognize-barriers',
      statement: localized(
        'Reconnaître les obstacles à la continuité du suivi et savoir comment les communiquer au professionnel.',
        'Recognize barriers to follow-up continuity and know how to communicate them to the professional.',
        'التعرف على العقبات التي تحول دون استمرارية المتابعة ومعرفة كيفية إبلاغ المختص بها.',
      ),
      cognitiveLevel: 'understand',
      moduleId: 'module-understand-followup',
      lessonId: 'module-understand-followup-lesson-04',
      prerequisiteObjectiveIds: [],
      assessmentActivityIds: ['activity-m404-barriers-matching'],
      tags: ['follow-up', 'barriers', 'continuity'],
      institutionSpecific: false,
      status: 'draft',
      contentCategory: 'clinical',
      curriculumScope: 'core',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'objective-followup-request-clarification',
      statement: localized(
        'Expliquer comment demander des précisions quand les consignes du professionnel ne sont pas claires.',
        'Explain how to ask for clarification when the professional’s instructions are unclear.',
        'شرح كيفية طلب توضيح عندما لا تكون تعليمات المختص واضحة.',
      ),
      cognitiveLevel: 'understand',
      moduleId: 'module-understand-followup',
      lessonId: 'module-understand-followup-lesson-04',
      prerequisiteObjectiveIds: [],
      assessmentActivityIds: ['activity-m404-scenario-clarification'],
      tags: ['follow-up', 'clarification', 'communication'],
      institutionSpecific: false,
      status: 'draft',
      contentCategory: 'clinical',
      curriculumScope: 'core',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    }, {
      id: 'objective-followup-maintain-contact',
      statement: localized(
        'Comprendre comment garder le contact avec le professionnel approprié et demander un réexamen en cas de difficulté.',
        'Understand how to stay in contact with the appropriate professional and request reassessment if a difficulty arises.',
        'فهم كيفية البقاء على اتصال بالمختص المناسب وطلب إعادة تقييم عند حدوث صعوبة.',
      ),
      cognitiveLevel: 'understand',
      moduleId: 'module-understand-followup',
      lessonId: 'module-understand-followup-lesson-04',
      prerequisiteObjectiveIds: [],
      assessmentActivityIds: ['activity-m404-scenario-clarification'],
      tags: ['follow-up', 'contact', 'continuity'],
      institutionSpecific: false,
      status: 'draft',
      contentCategory: 'clinical',
      curriculumScope: 'core',
      review: {
        version: '0.1.0',
        sourceReferences: ['source-guide-national-aes-2025'],
      },
    },
  ],
  glossaryTerms: [
    {
      id: 'term-aes',
      term: {
        fr: 'Accident d’exposition au sang (AES)',
        en: 'Blood and body-fluid occupational exposure (AES)',
        ar: 'حادث التعرض للدم (\u2066AES\u2069)',
      },
      definition: {
        fr: 'Contact professionnel accidentel avec du sang ou un liquide biologique pouvant être contaminé.',
        en: 'An accidental occupational contact involving blood or a potentially contaminated biological fluid.',
        ar: 'تلامس مهني عرضي مع الدم أو سائل بيولوجي قد يكون ملوثاً.',
      },
      aliases: {
        fr: ['Exposition au sang', 'Accident d’exposition au sang'],
        en: ['Blood exposure', 'Occupational blood exposure'],
        ar: ['التعرض للدم', 'حادث التعرض للدم والسوائل البيولوجية'],
      },
      abbreviations: { fr: ['AES'], en: ['AES'], ar: ['\u2066AES\u2069'] },
      terminologyDomain: 'exposure_clinical',
      clinicalSensitivity: 'clinical_sensitive',
      relatedLessonIds: [
        'lesson-aes-definition',
        'lesson-aes-routes-categories',
        'lesson-aes-fluids-and-risk',
        'lesson-aes-exposure-and-reporting',
        'lesson-p14-reporting-and-prevention-scenario',
      ],
      relatedObjectiveIds: [
        'objective-aes-definition',
        'objective-aes-routes',
        'objective-aes-fluids',
        'objective-aes-factual-reporting',
        'objective-p14-branching-exposure-response',
      ],
      terminologyReview: {
        equivalenceStatus: 'needs_expert_review',
        rationale: 'Aligned general definition bounded to Tunisian Guide p. 6; Latin AES acronym isolated for RTL display.',
        reviewFocus: ['Confirm Tunisian nursing clinical phrasing for AES definition'],
      },
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
    },
    {
      id: 'term-percutaneous',
      term: { fr: 'Exposition percutanée', en: 'Percutaneous exposure', ar: 'التعرض عبر الجلد' },
      definition: {
        fr: 'Événement dans lequel un instrument piquant ou tranchant traverse la peau.',
        en: 'An event in which a sharp or puncturing instrument breaks the skin.',
        ar: 'حدث تخترق فيه أداة حادة أو وخزية الجلد.',
      },
      aliases: {
        fr: ['Piqûre', 'Coupure', 'Effraction cutanée'],
        en: ['Needlestick', 'Sharps injury'],
        ar: ['وخز إبرة', 'جرح بأداة حادة', 'التعرض الجلدي النافذ'],
      },
      terminologyDomain: 'exposure_clinical',
      clinicalSensitivity: 'clinical_sensitive',
      relatedLessonIds: [
        'lesson-aes-definition',
        'lesson-aes-routes-categories',
        'lesson-immediate-response-boundary',
        'module-react-immediately-lesson-02',
        'module-react-immediately-lesson-04',
        'lesson-immediate-exposure-response',
      ],
      relatedObjectiveIds: [
        'objective-aes-definition',
        'objective-aes-routes',
        'objective-exposure-route-boundary',
        'objective-skin-percutaneous-wash',
        'objective-prohibited-gestures',
        'objective-immediate-exposure-response',
      ],
      terminologyReview: {
        equivalenceStatus: 'needs_expert_review',
        rationale: 'Corrected Arabic verb gender agreement (تخترق أداة); avoids ambiguous UI label حادث جلدي.',
        reviewFocus: ['Confirm التعرض عبر الجلد versus الاختراق الجلدي across lessons and capture'],
      },
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
    },
    {
      id: 'term-mucocutaneous',
      term: {
        fr: 'Exposition muqueuse ou cutanée',
        en: 'Mucous-membrane or skin exposure',
        ar: 'تعرض الأغشية المخاطية أو الجلد',
      },
      definition: {
        fr: 'Contact accidentel d’un liquide biologique avec une muqueuse ou une peau lésée.',
        en: 'Accidental contact of a biological fluid with a mucous membrane or damaged skin.',
        ar: 'تلامس عرضي لسائل بيولوجي مع غشاء مخاطي أو جلد متضرر (غير سليم).',
      },
      aliases: {
        fr: ['Exposition mucocutanée', 'Projection muqueuse', 'Peau lésée'],
        en: ['Mucocutaneous exposure', 'Mucosal splash', 'Damaged skin exposure'],
        ar: ['التعرض المخاطي', 'تناثر على الأغشية المخاطية', 'الجلد غير السليم', 'جلد مجروح'],
      },
      terminologyDomain: 'exposure_clinical',
      clinicalSensitivity: 'clinical_sensitive',
      relatedLessonIds: [
        'lesson-aes-definition',
        'lesson-aes-routes-categories',
        'lesson-immediate-response-boundary',
        'lesson-immediate-exposure-response',
      ],
      relatedObjectiveIds: [
        'objective-aes-definition',
        'objective-aes-routes',
        'objective-exposure-route-boundary',
        'objective-immediate-exposure-response',
      ],
      terminologyReview: {
        equivalenceStatus: 'needs_expert_review',
        unresolvedTerms: ['جلد متضرر vs الجلد غير السليم'],
        rationale: 'Standardized French fluide biologique -> liquide biologique and aligned Arabic جلد متضرر (غير سليم) with lessons.',
        reviewFocus: ['Verify intact-skin vs micro-lesion clinical scope and nasal/ocular mucosa distinction'],
      },
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
    },
    {
      id: 'term-biological-fluid',
      term: { fr: 'Liquide biologique', en: 'Biological fluid', ar: 'سائل بيولوجي' },
      definition: {
        fr: 'Liquide produit par le corps pouvant être concerné par une situation d’exposition professionnelle.',
        en: 'A body-produced fluid that may be relevant to an occupational exposure situation.',
        ar: 'سائل ينتجه الجسم وقد يكون ذا صلة بحالة تعرض مهني.',
      },
      aliases: {
        fr: ['Fluide biologique', 'Liquide corporel'],
        en: ['Body fluid'],
        ar: ['سائل حيوي', 'سوائل الجسم'],
      },
      terminologyDomain: 'exposure_clinical',
      clinicalSensitivity: 'clinical_sensitive',
      relatedLessonIds: ['lesson-aes-definition', 'lesson-aes-fluids-and-risk'],
      relatedObjectiveIds: ['objective-aes-definition', 'objective-aes-fluids'],
      terminologyReview: {
        equivalenceStatus: 'needs_expert_review',
        rationale: 'Attached verified Tunisian national guideline and DSSB excluded-fluid references without inferring personal risk rules.',
        reviewFocus: ['Verify excluded non-hematic fluid boundary in M1 review'],
      },
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      sourceReferenceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    },
    {
      id: 'term-source-patient',
      term: { fr: 'Personne source', en: 'Source person', ar: 'الشخص المصدر' },
      definition: {
        fr: 'Personne dont le sang ou un liquide biologique a été impliqué dans une exposition professionnelle.',
        en: 'The person whose blood or biological fluid was involved in an occupational exposure.',
        ar: 'الشخص الذي ارتبط دمُه أو سائلُه البيولوجي بواقعة تعرض مهني.',
      },
      aliases: {
        fr: ['Patient source', 'Sujet source'],
        en: ['Source patient'],
        ar: ['المريض المصدر'],
      },
      terminologyDomain: 'exposure_clinical',
      clinicalSensitivity: 'clinical_sensitive',
      relatedLessonIds: [
        'lesson-aes-exposure-and-reporting',
        'lesson-professional-consultation-boundary',
        'lesson-professional-follow-up-boundary',
      ],
      relatedObjectiveIds: [
        'objective-aes-factual-reporting',
        'objective-professional-consultation-boundary',
        'objective-professional-follow-up-boundary',
      ],
      terminologyReview: {
        equivalenceStatus: 'needs_expert_review',
        unresolvedTerms: ['الشخص المصدر vs المريض المصدر'],
        rationale: 'Replaced literal Arabic verb شارك with neutral ارتبط; attached Guide National AES 2025 reference.',
        reviewFocus: ['Confirm non-stigmatizing non-identifying privacy framing'],
      },
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
    },
    {
      id: 'term-ppe',
      term: {
        fr: 'Équipement de protection individuelle (EPI)',
        en: 'Personal protective equipment (PPE)',
        ar: 'معدات الحماية الشخصية (\u2066EPI\u2069)',
      },
      definition: {
        fr: 'Équipement porté pour réduire l’exposition à un risque professionnel.',
        en: 'Equipment worn to reduce exposure to an occupational hazard.',
        ar: 'معدات تُرتدى لتقليل التعرض لخطر مهني.',
      },
      aliases: {
        fr: ['Équipements de protection individuelle', 'Protection individuelle'],
        en: ['Protective gear'],
        ar: ['معدات الوقاية الشخصية', 'وسائل الحماية الفردية'],
      },
      abbreviations: { fr: ['EPI'], en: ['PPE'], ar: ['\u2066EPI\u2069', '\u2066PPE\u2069'] },
      terminologyDomain: 'prevention_ipc',
      clinicalSensitivity: 'clinical_sensitive',
      relatedLessonIds: [
        'lesson-prevention-standard-precautions',
        'lesson-ppe-donning-doffing-cdc-example-1',
      ],
      relatedObjectiveIds: [
        'objective-standard-precautions',
        'objective-ppe-donning-doffing-cdc-example-1',
      ],
      terminologyReview: {
        equivalenceStatus: 'needs_expert_review',
        unresolvedTerms: ['معدات الحماية الشخصية vs معدات الوقاية الشخصية'],
        rationale: 'Aligned canonical Arabic label with Academy visual localization key and added bidi isolation.',
      },
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
    },
    {
      id: 'term-standard-precautions',
      term: { fr: 'Précautions standard', en: 'Standard precautions', ar: 'الاحتياطات القياسية' },
      definition: {
        fr: 'Mesures générales de prévention des infections appliquées pour limiter les risques liés aux soins.',
        en: 'General infection-prevention measures applied to limit risk in care settings.',
        ar: 'تدابير وقائية عامة تُطبّق للحد من مخاطر العدوى المرتبطة بالرعاية.',
      },
      aliases: {
        fr: ['Précautions universelles', 'Précautions standards'],
        en: ['Universal precautions'],
        ar: ['الاحتياطات المعيارية'],
      },
      terminologyDomain: 'prevention_ipc',
      clinicalSensitivity: 'clinical_sensitive',
      relatedLessonIds: [
        'lesson-prevention-standard-precautions',
        'lesson-hand-hygiene-rubbing-movements',
        'lesson-ppe-donning-doffing-cdc-example-1',
      ],
      relatedObjectiveIds: [
        'objective-standard-precautions',
        'objective-hand-hygiene-rubbing-movements',
        'objective-ppe-donning-doffing-cdc-example-1',
      ],
      terminologyReview: {
        equivalenceStatus: 'disputed_regional_variant',
        unresolvedTerms: ['الاحتياطات القياسية vs الاحتياطات المعيارية (CR-Q07)'],
        rationale: 'Harmonized Arabic verb تُطبّق with French appliquées while keeping both القياسية and المعيارية searchable pending CR-Q07.',
      },
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
    },
    {
      id: 'term-sharps-container',
      term: {
        fr: 'Conteneur pour objets piquants et tranchants (OPCT)',
        en: 'Sharps container',
        ar: 'حاوية الأدوات الحادة والواخزة (\u2066OPCT\u2069)',
      },
      definition: {
        fr: 'Contenant conçu pour recevoir en sécurité les objets piquants, coupants ou tranchants utilisés.',
        en: 'A container designed for the safe disposal of used sharp or puncturing items.',
        ar: 'حاوية صلبة مصممة للتخلص الآمن من الأدوات الحادة أو الوخزية المستخدمة.',
      },
      aliases: {
        fr: ['Conteneur pour objets tranchants', 'Collecteur d’objets piquants, coupants et tranchants', 'Collecteur à aiguilles', 'Boîte à aiguilles'],
        en: ['Sharps disposal box', 'Sharps bin'],
        ar: ['حاوية الأدوات الحادة', 'وعاء الأدوات الحادة'],
      },
      abbreviations: { fr: ['OPCT'], en: ['OPCT'], ar: ['\u2066OPCT\u2069'] },
      terminologyDomain: 'prevention_ipc',
      clinicalSensitivity: 'clinical_sensitive',
      relatedLessonIds: ['lesson-prevention-sharps-workspace'],
      relatedObjectiveIds: ['objective-sharps-workspace'],
      terminologyReview: {
        equivalenceStatus: 'needs_expert_review',
        rationale: 'Aligned full sharps phrase and OPCT acronym with M5 lesson review questions without inventing fill-line local rules.',
      },
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
    },
    {
      id: 'term-recap',
      term: { fr: 'Recapuchonnage', en: 'Needle recapping', ar: 'إعادة تغطية الإبرة' },
      definition: {
        fr: 'Action consistant à remettre une protection sur une aiguille après son utilisation.',
        en: 'The action of replacing a protective cover on a used needle.',
        ar: 'إعادة وضع غطاء حماية على إبرة استخدمت سابقاً.',
      },
      aliases: {
        fr: ['Recapuchonnage des aiguilles', 'Remettre le capuchon'],
        en: ['Recapping', 'Resheathing'],
        ar: ['إعادة تغطية الإبر', 'تغليف الإبرة المستعملة'],
      },
      terminologyDomain: 'prevention_ipc',
      clinicalSensitivity: 'clinical_sensitive',
      relatedLessonIds: ['lesson-prevention-sharps-workspace'],
      relatedObjectiveIds: ['objective-sharps-workspace'],
      terminologyReview: {
        equivalenceStatus: 'needs_expert_review',
        rationale: 'Preserves neutral descriptive definition without preempting CR-21 one-handed scoop decision.',
      },
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
    },
    {
      id: 'term-first-aid',
      term: {
        fr: 'Premiers soins après exposition',
        en: 'Post-exposure first aid',
        ar: 'الإسعافات الأولية بعد التعرض',
      },
      definition: {
        fr: 'Premières mesures prises immédiatement après une exposition professionnelle.',
        en: 'Initial measures taken immediately after an occupational exposure.',
        ar: 'أول التدابير المتخذة مباشرة بعد التعرض المهني.',
      },
      aliases: {
        fr: ['Premiers gestes', 'Soins locaux immédiats'],
        en: ['Immediate first aid', 'Immediate exposure response'],
        ar: ['الرعاية المحلية الفورية', 'الاستجابة الأولية'],
      },
      terminologyDomain: 'exposure_clinical',
      clinicalSensitivity: 'clinical_sensitive',
      relatedLessonIds: [
        'lesson-immediate-response-boundary',
        'module-react-immediately-lesson-02',
        'module-react-immediately-lesson-04',
        'lesson-immediate-exposure-response',
        'lesson-p14-reporting-and-prevention-scenario',
      ],
      relatedObjectiveIds: [
        'objective-exposure-route-boundary',
        'objective-skin-percutaneous-wash',
        'objective-prohibited-gestures',
        'objective-immediate-exposure-response',
        'objective-p14-branching-exposure-response',
      ],
      terminologyReview: {
        equivalenceStatus: 'needs_expert_review',
        rationale: 'Maintains protocol-neutral definition while C-1 antiseptic and CR-Q02 rinse duration disputes remain open.',
      },
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
    },
    {
      id: 'term-consultation',
      term: { fr: 'Consultation médicale', en: 'Medical consultation', ar: 'استشارة طبية' },
      definition: {
        fr: 'Évaluation directe réalisée avec un professionnel de santé habilité à la suite d’une situation exposante.',
        en: 'Direct evaluation with a qualified healthcare professional regarding an exposure situation.',
        ar: 'تقييم مباشر مع مهني صحي مؤهّل بشأن حالة تعرض.',
      },
      aliases: {
        fr: ['Évaluation médicale', 'Avis médical', 'Consultation du médecin référent'],
        en: ['Medical evaluation', 'Clinical assessment'],
        ar: ['الاستشارة الطبية', 'التقييم الطبي'],
      },
      terminologyDomain: 'exposure_clinical',
      clinicalSensitivity: 'clinical_sensitive',
      relatedLessonIds: [
        'lesson-professional-consultation-boundary',
        'lesson-immediate-exposure-response',
        'lesson-p14-reporting-and-prevention-scenario',
      ],
      relatedObjectiveIds: [
        'objective-professional-consultation-boundary',
        'objective-immediate-exposure-response',
        'objective-p14-branching-exposure-response',
      ],
      terminologyReview: {
        equivalenceStatus: 'disputed_regional_variant',
        unresolvedTerms: ['طبيب الشغل vs طبيب العمل (CR-Q07)', 'TPE timing framing (H-1)'],
        rationale: 'Replaced vague Arabic تواصل / محترف صحي with تقييم مباشر / مهني صحي مؤهل and linked Guide §§7.2–7.3.',
      },
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
    },
    {
      id: 'term-medical-follow-up',
      term: { fr: 'Suivi médical', en: 'Medical follow-up', ar: 'متابعة طبية' },
      definition: {
        fr: 'Ensemble des étapes médico-professionnelles organisées après une exposition.',
        en: 'The set of medical and professional steps organized after an exposure.',
        ar: 'مجموعة الخطوات الطبية والمهنية التي تُنظم بعد التعرض.',
      },
      aliases: {
        fr: ['Suivi post-exposition', 'Suivi biologique et sérologique'],
        en: ['Post-exposure follow-up'],
        ar: ['المتابعة الطبية', 'المتابعة بعد التعرض'],
      },
      terminologyDomain: 'exposure_clinical',
      clinicalSensitivity: 'clinical_sensitive',
      relatedLessonIds: ['lesson-professional-follow-up-boundary'],
      relatedObjectiveIds: ['objective-professional-follow-up-boundary'],
      terminologyReview: {
        equivalenceStatus: 'needs_expert_review',
        rationale: 'Attached Guide §§7.4 & 7.6; purposefully excludes unapproved S6/S12/M6 timetables pending G-1/G-2.',
      },
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
    },
    {
      id: 'term-serology',
      term: { fr: 'Sérologie', en: 'Serology', ar: 'الفحص المصلي' },
      definition: {
        fr: 'Analyse biologique portant sur des marqueurs présents dans le sang ou les liquides biologiques.',
        en: 'A biological analysis of markers present in blood or biological fluids.',
        ar: 'فحص بيولوجي للمؤشرات المصلية الموجودة في الدم أو السوائل البيولوجية.',
      },
      aliases: {
        fr: ['Bilan sérologique', 'Analyse sérologique'],
        en: ['Serological testing', 'Serology test'],
        ar: ['الفحص المصلي (السيرولوجيا)', 'السيرولوجيا', 'التحليل المصلي'],
      },
      terminologyDomain: 'exposure_clinical',
      clinicalSensitivity: 'clinical_sensitive',
      relatedLessonIds: ['lesson-professional-follow-up-boundary'],
      relatedObjectiveIds: ['objective-professional-follow-up-boundary'],
      terminologyReview: {
        equivalenceStatus: 'needs_expert_review',
        rationale: 'Corrected Arabic mistranslation الكواشف (reagents) to المؤشرات المصلية (serological markers); preserves الفحص المصلي as the canonical examination term.',
      },
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
    },
    {
      id: 'term-declaration',
      term: { fr: 'Déclaration', en: 'Declaration', ar: 'التصريح' },
      definition: {
        fr: 'Enregistrement structuré d’une exposition professionnelle et de ses circonstances.',
        en: 'Structured recording of an occupational exposure and its circumstances.',
        ar: 'تسجيل منظم لتعرض مهني ولظروفه.',
      },
      aliases: {
        fr: ['Signalement', 'Déclaration d’AES'],
        en: ['Exposure report', 'Incident declaration'],
        ar: ['التصريح بالحادث', 'البلاغ', 'الإبلاغ'],
      },
      terminologyDomain: 'occupational_reporting',
      clinicalSensitivity: 'clinical_sensitive',
      relatedLessonIds: [
        'lesson-aes-exposure-and-reporting',
        'lesson-professional-consultation-boundary',
        'lesson-p14-reporting-and-prevention-scenario',
      ],
      relatedObjectiveIds: [
        'objective-aes-factual-reporting',
        'objective-professional-consultation-boundary',
        'objective-p14-branching-exposure-response',
      ],
      terminologyReview: {
        equivalenceStatus: 'disputed_regional_variant',
        unresolvedTerms: ['التصريح vs البلاغ / الإبلاغ (CR-Q07)', '4h vs 48h statutory deadline separation (H-1)'],
        rationale: 'Preserves التصريح as primary Arabic statutory term while indexing البلاغ/الإبلاغ as aliases pending CR-Q07 adjudication; attached Guide §§7.2, 7.6.',
      },
      status: 'under_clinical_review',
      contentCategory: 'clinical',
      sourceReferenceIds: ['source-guide-national-aes-2025'],
    },
    {
      id: 'term-reporting',
      term: { fr: 'Compte rendu', en: 'Incident report', ar: 'تقرير الواقعة' },
      definition: {
        fr: 'Document descriptif destiné à consigner les faits connus d’un événement professionnel.',
        en: 'A descriptive record intended to document the known facts of a workplace event.',
        ar: 'سجل وصفي يهدف إلى توثيق الحقائق المعروفة لواقعة مهنية.',
      },
      aliases: {
        fr: ['Compte rendu factuel', 'Récit des faits'],
        en: ['Factual record', 'Event summary'],
        ar: ['التقرير الوصفي', 'توثيق الوقائع'],
      },
      terminologyDomain: 'occupational_reporting',
      clinicalSensitivity: 'non_clinical',
      relatedLessonIds: [
        'lesson-aes-exposure-and-reporting',
        'lesson-prevention-system-safety',
      ],
      relatedObjectiveIds: [
        'objective-aes-factual-reporting',
        'objective-system-level-prevention',
      ],
      terminologyReview: {
        equivalenceStatus: 'needs_expert_review',
        rationale: 'Distinguishes neutral factual description from formal administrative declaration without citing unverified local forms.',
      },
      status: 'draft',
      contentCategory: 'educational',
    },
    {
      id: 'term-hand-hygiene',
      term: { fr: 'Hygiène des mains', en: 'Hand hygiene', ar: 'نظافة اليدين' },
      definition: {
        fr: 'Pratique visant à limiter la présence d’agents biologiques sur les mains.',
        en: 'Practice aimed at limiting biological agents on the hands.',
        ar: 'ممارسة تهدف إلى تقليل وجود عوامل بيولوجية على اليدين.',
      },
      aliases: {
        fr: ['Lavage des mains', 'Friction hydro-alcoolique'],
        en: ['Handwashing', 'Handrub'],
        ar: ['غسل اليدين', 'نظافة الأيدي'],
      },
      terminologyDomain: 'prevention_ipc',
      clinicalSensitivity: 'non_clinical',
      relatedLessonIds: [
        'lesson-prevention-standard-precautions',
        'lesson-hand-hygiene-rubbing-movements',
        'lesson-ppe-donning-doffing-cdc-example-1',
      ],
      relatedObjectiveIds: [
        'objective-standard-precautions',
        'objective-hand-hygiene-rubbing-movements',
        'objective-ppe-donning-doffing-cdc-example-1',
      ],
      terminologyReview: {
        equivalenceStatus: 'needs_expert_review',
        rationale: 'Attached Guide §8.3 and WHO handrub poster references; intentionally avoids product/alcohol concentration rules.',
      },
      status: 'draft',
      contentCategory: 'educational',
      sourceReferenceIds: ['source-guide-national-aes-2025', 'source-who-handrub-poster-2009'],
    },
    {
      id: 'term-housekeeping',
      term: {
        fr: 'Organisation de l’espace de soins',
        en: 'Care-space organization',
        ar: 'تنظيم مساحة الرعاية',
      },
      definition: {
        fr: 'Organisation matérielle et procédurale d’un lieu de soins afin de soutenir des pratiques sûres.',
        en: 'Material and procedural organization of a care area to support safer practices.',
        ar: 'تنظيم مادي وإجرائي لمساحة رعاية لدعم ممارسات آمنة.',
      },
      aliases: {
        fr: ['Aménagement de l’espace de soins', 'Poste de soins'],
        en: ['Workspace organization', 'Point-of-care setup'],
        ar: ['تهيئة مساحة الرعاية', 'تنظيم بيئة العمل'],
      },
      terminologyDomain: 'prevention_ipc',
      clinicalSensitivity: 'non_clinical',
      relatedLessonIds: [
        'lesson-prevention-system-safety',
        'lesson-prevention-sharps-workspace',
      ],
      relatedObjectiveIds: [
        'objective-system-level-prevention',
        'objective-sharps-workspace',
      ],
      terminologyReview: {
        equivalenceStatus: 'aligned',
        rationale: 'General organizational concept aligned across FR/EN/AR without claiming specific institutional layout rules.',
      },
      status: 'draft',
      contentCategory: 'educational',
    },
    {
      id: 'term-prevention',
      term: { fr: 'Prévention', en: 'Prevention', ar: 'الوقاية' },
      definition: {
        fr: 'Ensemble de mesures visant à réduire la survenue ou les conséquences d’un risque.',
        en: 'Measures aimed at reducing the occurrence or consequences of a risk.',
        ar: 'مجموعة تدابير تهدف إلى تقليل وقوع الخطر أو آثاره.',
      },
      aliases: {
        fr: ['Mesures préventives', 'Prévention des AES'],
        en: ['Preventive measures'],
        ar: ['الإجراءات الوقائية', 'الوقاية من المخاطر'],
      },
      terminologyDomain: 'prevention_ipc',
      clinicalSensitivity: 'non_clinical',
      relatedLessonIds: [
        'lesson-prevention-system-safety',
        'lesson-prevention-standard-precautions',
        'lesson-prevention-sharps-workspace',
      ],
      relatedObjectiveIds: [
        'objective-system-level-prevention',
        'objective-standard-precautions',
        'objective-sharps-workspace',
      ],
      terminologyReview: {
        equivalenceStatus: 'aligned',
      },
      status: 'draft',
      contentCategory: 'educational',
    },
    {
      id: 'term-lesson',
      term: { fr: 'Leçon', en: 'Lesson', ar: 'الدرس' },
      definition: {
        fr: 'Unité éducative organisée autour d’un sujet et d’activités d’apprentissage.',
        en: 'A learning unit organized around a subject and learning activities.',
        ar: 'وحدة تعليمية منظمة حول موضوع وأنشطة تعلم.',
      },
      aliases: { fr: ['Unité d’apprentissage'], en: ['Learning unit'], ar: ['درس تعليمي'] },
      terminologyDomain: 'educational_meta',
      clinicalSensitivity: 'non_clinical',
      terminologyReview: { equivalenceStatus: 'aligned' },
      status: 'draft',
      contentCategory: 'educational',
    },
    {
      id: 'term-quiz',
      term: { fr: 'Quiz', en: 'Quiz', ar: 'اختبار قصير' },
      definition: {
        fr: 'Activité brève permettant d’observer une réponse sur un contenu éducatif.',
        en: 'A short activity used to observe a response to educational content.',
        ar: 'نشاط قصير يُستخدم لملاحظة استجابة لمحتوى تعليمي.',
      },
      aliases: {
        fr: ['Évaluation courte', 'Question d’entraînement'],
        en: ['Practice check'],
        ar: ['نشاط تقييمي', 'أسئلة تدريبية'],
      },
      terminologyDomain: 'educational_meta',
      clinicalSensitivity: 'non_clinical',
      terminologyReview: {
        equivalenceStatus: 'aligned',
        rationale: 'Uses اختبار قصير instead of امتحان to preserve non-punitive learning framing.',
      },
      status: 'draft',
      contentCategory: 'educational',
    },
    {
      id: 'term-scenario',
      term: { fr: 'Scénario pédagogique', en: 'Learning scenario', ar: 'سيناريو تعليمي' },
      definition: {
        fr: 'Situation structurée présentant des choix pour explorer une démarche éducative.',
        en: 'A structured situation presenting choices for exploring an educational approach.',
        ar: 'موقف منظم يعرض خيارات لاستكشاف مسار تعليمي.',
      },
      aliases: {
        fr: ['Cas pédagogique', 'Mise en situation'],
        en: ['Case scenario'],
        ar: ['حالة تعليمية', 'تطبيق افتراضي'],
      },
      terminologyDomain: 'educational_meta',
      clinicalSensitivity: 'non_clinical',
      terminologyReview: {
        equivalenceStatus: 'aligned',
        rationale: 'Clarified Arabic مسار تعليمي (pathway/approach) in place of منهج تعليمي (curriculum).',
      },
      status: 'draft',
      contentCategory: 'educational',
    },
    {
      id: 'term-retrieval',
      term: { fr: 'Rappel de connaissances', en: 'Knowledge retrieval', ar: 'استدعاء المعرفة' },
      definition: {
        fr: 'Activité consistant à retrouver une information déjà abordée sans consulter immédiatement sa réponse.',
        en: 'An activity that involves recalling previously encountered information before consulting its answer.',
        ar: 'نشاط يتضمن تذكر معلومات سبق تناولها قبل الاطلاع على إجابتها.',
      },
      aliases: {
        fr: ['Rappel actif', 'Récupération en mémoire'],
        en: ['Active retrieval', 'Retrieval practice'],
        ar: ['الاسترجاع النشط', 'الاستذكار النشط'],
      },
      terminologyDomain: 'educational_meta',
      clinicalSensitivity: 'non_clinical',
      relatedLessonIds: [
        'lesson-active-retrieval',
        'lesson-active-retrieval-v1-1',
        'lesson-active-retrieval-v1-2',
        'lesson-active-retrieval-v1-3',
      ],
      relatedObjectiveIds: [
        'objective-active-retrieval',
        'objective-active-retrieval-v1-1',
        'objective-active-retrieval-v1-2',
        'objective-active-retrieval-v1-3',
      ],
      terminologyReview: {
        equivalenceStatus: 'aligned',
        rationale: 'Linked directly to the verified secondary retrieval-practice reference (Roediger & Butler, 2011).',
      },
      status: 'draft',
      contentCategory: 'educational',
      sourceReferenceIds: ['source-roediger-butler-2011'],
    },
    {
      id: 'term-feedback',
      term: { fr: 'Rétroaction', en: 'Feedback', ar: 'التغذية الراجعة' },
      definition: {
        fr: 'Information explicative donnée après une réponse ou une participation à une activité.',
        en: 'Explanatory information given after a response or participation in an activity.',
        ar: 'معلومات تفسيرية تُعطى بعد استجابة أو مشاركة في نشاط.',
      },
      aliases: {
        fr: ['Feedback', 'Explication pédagogique'],
        en: ['Explanatory feedback'],
        ar: ['التوضيح التربوي', 'ملاحظات توجيهية'],
      },
      terminologyDomain: 'educational_meta',
      clinicalSensitivity: 'non_clinical',
      terminologyReview: { equivalenceStatus: 'aligned' },
      status: 'draft',
      contentCategory: 'educational',
    },
    {
      id: 'term-glossary',
      term: { fr: 'Glossaire', en: 'Glossary', ar: 'المسرد' },
      definition: {
        fr: 'Liste structurée de termes accompagnée de définitions concises.',
        en: 'A structured list of terms accompanied by concise definitions.',
        ar: 'قائمة منظمة للمصطلحات ترافقها تعريفات موجزة.',
      },
      aliases: {
        fr: ['Lexique', 'Glossaire de l’Académie'],
        en: ['Academy glossary', 'Terminology list'],
        ar: ['المعجم', 'مسرد المصطلحات', 'مسرد الأكاديمية'],
      },
      terminologyDomain: 'educational_meta',
      clinicalSensitivity: 'non_clinical',
      terminologyReview: {
        equivalenceStatus: 'aligned',
        rationale: 'Standardized canonical Arabic as المسرد (matching A2 navigation) while indexing المعجم as an alias.',
      },
      status: 'draft',
      contentCategory: 'educational',
    },
    {
      id: 'term-academy',
      term: { fr: 'Académie', en: 'Academy', ar: 'الأكاديمية' },
      definition: {
        fr: 'Espace éducatif regroupant modules, leçons et activités d’apprentissage.',
        en: 'An educational area containing modules, lessons and learning activities.',
        ar: 'مساحة تعليمية تجمع الوحدات والدروس وأنشطة التعلم.',
      },
      aliases: {
        fr: ['Académie SANAD', 'Espace éducatif'],
        en: ['SANAD Academy'],
        ar: ['أكاديمية \u2066SANAD\u2069'],
      },
      terminologyDomain: 'educational_meta',
      clinicalSensitivity: 'non_clinical',
      terminologyReview: { equivalenceStatus: 'aligned' },
      status: 'draft',
      contentCategory: 'educational',
    },
    {
      id: 'term-module',
      term: { fr: 'Module', en: 'Module', ar: 'الوحدة' },
      definition: {
        fr: 'Ensemble organisé de leçons liées à un thème éducatif.',
        en: 'An organized set of lessons linked to an educational theme.',
        ar: 'مجموعة منظمة من الدروس مرتبطة بموضوع تعليمي.',
      },
      aliases: {
        fr: ['Module d’apprentissage'],
        en: ['Learning module'],
        ar: ['الوحدة التعليمية'],
      },
      terminologyDomain: 'educational_meta',
      clinicalSensitivity: 'non_clinical',
      terminologyReview: { equivalenceStatus: 'aligned' },
      status: 'draft',
      contentCategory: 'educational',
    },
    {
      id: 'term-alias',
      term: { fr: 'Alias', en: 'Alias', ar: 'الاسم البديل' },
      definition: {
        fr: 'Terme alternatif utilisé pour retrouver une même entrée dans le glossaire.',
        en: 'An alternative term used to find the same glossary entry.',
        ar: 'مصطلح بديل يُستخدم للعثور على مدخل المسرد نفسه.',
      },
      aliases: {
        fr: ['Synonyme', 'Autre terme'],
        en: ['Alternative term', 'Synonym'],
        ar: ['مصطلح بديل', 'مرادف'],
      },
      terminologyDomain: 'educational_meta',
      clinicalSensitivity: 'non_clinical',
      terminologyReview: { equivalenceStatus: 'aligned' },
      status: 'draft',
      contentCategory: 'educational',
    },
    {
      id: 'term-published',
      term: { fr: 'Contenu publié', en: 'Published content', ar: 'محتوى منشور' },
      definition: {
        fr: 'Contenu disponible au public apprenant après passage du cycle de publication prévu.',
        en: 'Content available to learners after passing the intended publication lifecycle.',
        ar: 'محتوى متاح للمتعلمين بعد اجتياز دورة النشر المعتمدة.',
      },
      aliases: {
        fr: ['Contenu accessible'],
        en: ['Learner-visible content'],
        ar: ['محتوى متاح للمتعلمين'],
      },
      terminologyDomain: 'educational_meta',
      clinicalSensitivity: 'non_clinical',
      terminologyReview: { equivalenceStatus: 'aligned' },
      status: 'draft',
      contentCategory: 'educational',
    },
  ],
  educationalAnimations: [handHygieneAnimation, ppeDonningDoffingAnimation, immediateExposureResponseAnimation],
  sourceReferences: [{
    id: 'source-who-handrub-poster-2009',
    authorityOrAuthor: 'World Health Organization',
    title: 'How to handrub?',
    publisherOrJournal: 'World Health Organization',
    language: 'en',
    publicationDate: '2009-05-04',
    publicationDateStatus: 'verified',
    sectionOrPage: 'One-page poster; rubbing movements numbered 2–7 (six movements)',
    evidenceClassification: 'guideline',
    provenanceClass: 'international_official_guidance',
    jurisdiction: 'International; not Tunisian institutional policy',
    relevantContext: 'Primary source for the six illustrated hand-rubbing movements used by the draft animation.',
    limitations: 'The poster does not establish a Tunisian local protocol. Product, duration and other poster content are outside this animation objective; FR/AR terminology and clinical suitability require qualified review.',
    url: 'https://www.who.int/publications/m/item/how-to-handrub',
    retrievedAt: '2026-12-07',
    retrievalStatus: 'verified_metadata_online',
    registryUsageStatus: 'active_lesson_evidence',
    verificationStatus: 'verified_primary_artifact',
  }, {
    id: 'source-cdc-ppe-sequence',
    authorityOrAuthor: 'U.S. Centers for Disease Control and Prevention (CDC)',
    title: 'Sequence for Putting On and Removing Personal Protective Equipment (PPE)',
    publisherOrJournal: 'U.S. Centers for Disease Control and Prevention (CDC)',
    editionOrVersion: 'CS250672-E',
    language: 'en',
    publicationDateStatus: 'undated_primary_artifact',
    sectionOrPage: 'Undated 3-page poster, identifier CS250672-E; page 1 donning steps 1–4; page 2 removal Example 1, steps 1–5. PDF metadata created 2014-10-16 and modified 2024-02-22.',
    evidenceClassification: 'guideline',
    provenanceClass: 'international_official_guidance',
    jurisdiction: 'United States; not Tunisian institutional policy',
    relevantContext: 'Primary source for one donning order and the explicitly labeled removal Example 1, scoped here to a non-respirator mask and goggles.',
    limitations: 'The poster states that PPE selection depends on required precautions and procedures must match the equipment used. It offers an alternative removal Example 2 and a respirator exception; neither is represented here. The poster does not establish a Tunisian facility protocol.',
    url: 'https://www.cdc.gov/healthcare-associated-infections/media/pdfs/ppe-sequence-p.pdf',
    retrievedAt: '2026-12-07',
    retrievalStatus: 'verified_metadata_online',
    registryUsageStatus: 'active_lesson_evidence',
    verificationStatus: 'verified_primary_artifact',
  }, {
    id: 'source-roediger-butler-2011',
    authorityOrAuthor: 'Roediger III & Butler',
    title: 'The critical role of retrieval practice in long-term retention',
    publisherOrJournal: 'Trends in Cognitive Sciences',
    editionOrVersion: 'Vol. 15, No. 1, pp. 20–27',
    language: 'en',
    publicationDate: '2011',
    publicationDateStatus: 'verified',
    sectionOrPage: 'Trends in Cognitive Sciences, 15(1), 20–27',
    evidenceClassification: 'primary_study',
    provenanceClass: 'peer_reviewed_research',
    jurisdiction: 'International research',
    relevantContext: 'Research on retrieval practice and long-term retention.',
    limitations: 'The evidence supports learning methods; it does not establish clinical competence.',
    url: 'https://doi.org/10.1016/j.tics.2010.09.003',
    doi: '10.1016/j.tics.2010.09.003',
    retrievalStatus: 'verified_metadata_online',
    registryUsageStatus: 'active_lesson_evidence',
    verificationStatus: 'verified_secondary_record',
    bibliographicDiscrepancy: {
      field: 'verificationStatus',
      status: 'metadata_tension',
      recordedValues: ['primary_study', 'verified_secondary_record'],
      summary: 'Classified as primary_study (and peer_reviewed_research) while verificationStatus records secondary bibliographic verification without an archived local primary full-text copy.',
      requiredEvidence: 'Local full-text archival or editorial confirmation before reclassifying verificationStatus beyond verified_secondary_record.',
    },
  }, {
    id: 'source-guide-national-aes-2025',
    authorityOrAuthor: 'Ministère de la Santé Publique / DSSB / PNLS',
    title: 'Guide National sur la Prévention et la Prise en Charge des Accidents d’Exposition au Sang',
    publisherOrJournal: 'Ministère de la Santé Publique (Tunisie) — DSSB / PNLS',
    language: 'fr',
    publicationDate: '2025',
    publicationDateStatus: 'verified',
    evidenceClassification: 'guideline',
    provenanceClass: 'tunisian_official_guidance',
    jurisdiction: 'Tunisia',
    sectionOrPage: '28 pages; French; PDF creation 2025-02-10; definition p. 6; care and reporting pp. 13, 24',
    relevantContext: 'Established in the existing research record as the highest-authority Tunisian national AES guideline.',
    limitations: 'The source contains internal contradictions and requires Tunisian clinical and bilingual review before publication.',
    url: 'https://santetunisie.rns.tn/images/guide-prevention-accidents-exposition-sang.pdf',
    localArtifact: 'docs/evidence/sources/a8/guide-national-aes-tunisie-2025.pdf',
    artifactFilename: 'guide-national-aes-tunisie-2025.pdf',
    artifactSha256: '0458291F3EAF437B3586677159CA7B0F9DF7A383B1C243D5577BBEF58FD2409F',
    retrievedAt: '2026-12-03',
    retrievalStatus: 'archived_local_artifact',
    registryUsageStatus: 'active_lesson_evidence',
    verificationStatus: 'verified_primary_artifact',
  }, {
    id: 'source-who-post-exposure-prophylaxis-2024',
    authorityOrAuthor: 'World Health Organization',
    title: 'Guidelines for HIV post-exposure prophylaxis',
    publisherOrJournal: 'World Health Organization',
    editionOrVersion: 'ISBN 978-92-4-009513-7',
    language: 'en',
    publicationDate: '2024-07-22',
    publicationDateStatus: 'verified',
    evidenceClassification: 'guideline',
    provenanceClass: 'international_official_guidance',
    jurisdiction: 'International; not a Tunisian institutional protocol',
    relevantContext: 'General post-exposure time sensitivity, prompt evaluation and neutral first-aid context. The source is not used here to prescribe a drug, test or follow-up schedule.',
    limitations: 'This animation uses only general first-aid and prompt-evaluation concepts. PEP eligibility, regimens, duration, laboratory testing and follow-up remain unapproved clinical decisions.',
    url: 'https://www.who.int/publications/i/item/9789240095137',
    retrievedAt: '2026-12-08',
    retrievalStatus: 'verified_metadata_online',
    registryUsageStatus: 'active_lesson_evidence',
    verificationStatus: 'verified_primary_artifact',
  }, {
    id: 'source-dssb-arv-2022',
    authorityOrAuthor: 'Direction des Soins de Santé de Base / PNLS',
    title: 'Recommandations d’utilisation des antirétroviraux pour le traitement et la prévention de l’infection par le VIH',
    publisherOrJournal: 'Direction des Soins de Santé de Base (DSSB) / PNLS',
    editionOrVersion: '2020 internal edition (2022 server PDF)',
    language: 'fr',
    publicationDate: '2020',
    publicationDateStatus: 'verified',
    sectionOrPage: 'Chapter VI.2, p. 35 excluded-fluid qualification; 48 pages; PDF creation 2022-03-23; internal edition 2020',
    evidenceClassification: 'guideline',
    provenanceClass: 'tunisian_official_guidance',
    jurisdiction: 'Tunisia',
    relevantContext: 'Biological-fluid and occupational-exposure context.',
    limitations: 'The DSSB document predates the 2025 guide and supports limited Module 1 review context; it does not constitute clinical publication approval.',
    url: 'https://santetunisie.rns.tn/images/recommandations_antiretrovirauxvih2022.pdf',
    localArtifact: 'docs/evidence/sources/a8/dssb-pnls-arv-tunisie-2020-server-2022.pdf',
    artifactFilename: 'dssb-pnls-arv-tunisie-2020-server-2022.pdf',
    artifactSha256: '1B073E6509F4B28BB2A58FD78B9CD5DECF75A3D1F4B6A1893319B66E1AA09C11',
    retrievedAt: '2026-12-03',
    retrievalStatus: 'archived_local_artifact',
    registryUsageStatus: 'active_lesson_evidence',
    verificationStatus: 'verified_primary_artifact',
  }, {
    id: 'source-tunisia-privacy-law-2004-63',
    authorityOrAuthor: 'République tunisienne; Institut National de la Statistique (INS) host',
    title: 'Loi organique n° 2004-63 du 27 juillet 2004, portant sur la protection des données à caractère personnel',
    publisherOrJournal: 'République tunisienne (INS-hosted French copy)',
    language: 'fr',
    publicationDate: '2004-07-27',
    publicationDateStatus: 'verified',
    sectionOrPage: 'Article 23, PDF p. 5; official government-hosted INS copy, not verified as a JORT facsimile',
    evidenceClassification: 'policy',
    provenanceClass: 'tunisian_law',
    jurisdiction: 'Tunisia',
    relevantContext: 'Article 23 confidentiality duty for controllers, processors and their agents handling personal data.',
    limitations: 'INS-hosted official government copy retrieved 2026-12-04; Article 23 supports confidentiality only. It does not establish an AES reporting route, deadline, retention period or institutional filing requirement. The artifact is not a verified JORT facsimile.',
    url: 'https://www.ins.tn/sites/default/files/2020-04/Loi%2063-2004%20Fr.pdf',
    localArtifact: 'docs/evidence/sources/a20/tunisia-organic-law-2004-63-ins-official-copy.pdf',
    artifactFilename: 'tunisia-organic-law-2004-63-ins-official-copy.pdf',
    artifactSha256: '398B4B3499FF0449F86CF4A86EAC84421121E1701689C5D395557111EECA5D77',
    retrievedAt: '2026-12-04',
    retrievalStatus: 'archived_local_artifact',
    registryUsageStatus: 'active_lesson_evidence',
    verificationStatus: 'verified_primary_artifact',
  }, {
    id: 'source-braiki-2019',
    authorityOrAuthor: 'Braiki R. et al.',
    title: 'Factors of reporting adverse events in a Tunisian hospital',
    publisherOrJournal: 'Santé publique',
    editionOrVersion: 'Vol. 31, No. 4, pp. 553–559',
    publicationDate: '2019',
    publicationDateStatus: 'verified',
    sectionOrPage: 'Santé publique, volume 31, issue 4, pp. 553–559',
    evidenceClassification: 'primary_study',
    provenanceClass: 'peer_reviewed_research',
    jurisdiction: 'Tunisia',
    relevantContext: 'General Tunisian nursing/healthcare-event reporting barriers, including training and unclear reporting systems.',
    limitations: 'PubMed/NCBI bibliographic identity is verified, but the full article was not obtained for this batch; it does not prescribe an AES or administrative reporting procedure.',
    url: 'https://doi.org/10.3917/spub.194.0553',
    doi: '10.3917/spub.194.0553',
    retrievalStatus: 'verified_metadata_online',
    registryUsageStatus: 'unlinked_reserve',
    verificationStatus: 'verified_secondary_record',
  }, {
    id: 'source-tlili-aouicha-2020',
    authorityOrAuthor: 'Tlili MA, Aouicha W, Ben Dhiab M, Mallouli M',
    title: 'Assessment of nurses’ patient safety culture in 30 primary health-care centres in Tunisia',
    publisherOrJournal: 'Eastern Mediterranean Health Journal',
    editionOrVersion: 'Vol. 26, No. 11, pp. 1347–1354',
    language: 'en',
    publicationDate: '2020',
    publicationDateStatus: 'verified',
    sectionOrPage: 'Eastern Mediterranean Health Journal, 26(11), pp. 1347–1354',
    evidenceClassification: 'primary_study',
    provenanceClass: 'peer_reviewed_research',
    jurisdiction: 'Tunisia',
    relevantContext: 'Tunisia-specific patient-safety culture and event-reporting context.',
    limitations: 'This study describes primary-care culture and event reporting; it does not establish an institutional AES prevention procedure.',
    url: 'https://doi.org/10.26719/emhj.20.026',
    doi: '10.26719/emhj.20.026',
    retrievalStatus: 'verified_metadata_online',
    registryUsageStatus: 'unlinked_reserve',
    verificationStatus: 'verified_secondary_record',
  }, {
    id: 'source-tlili-aouicha-2022',
    authorityOrAuthor: 'Tlili MA, Aouicha W, Sahli J, et al.',
    title: 'An Intervention to Optimize Attitudes Toward Adverse Events Reporting Among Tunisian Critical Care Nurses',
    publisherOrJournal: 'Journal of Patient Safety',
    editionOrVersion: 'Vol. 18, No. 5, pp. e872–e876',
    language: 'en',
    publicationDate: '2022',
    publicationDateStatus: 'verified',
    sectionOrPage: 'Journal of Patient Safety, 18(5), pp. e872–e876',
    evidenceClassification: 'primary_study',
    provenanceClass: 'peer_reviewed_research',
    jurisdiction: 'Tunisia',
    relevantContext: 'Combined training, safety rounds and non-punitive messaging in a Tunisian ICU reporting intervention.',
    limitations: 'The intervention shows attitude/reporting outcomes in a specific ICU setting; it does not prove a universal local AES prevention protocol.',
    url: 'https://doi.org/10.1097/PTS.0000000000000961',
    doi: '10.1097/PTS.0000000000000961',
    retrievalStatus: 'verified_metadata_online',
    registryUsageStatus: 'unlinked_reserve',
    verificationStatus: 'verified_secondary_record',
  }, {
    id: 'source-manuel-pci-tunisie-2022',
    authorityOrAuthor: 'Ministère de la Santé (Tunisie) & Organisation Mondiale de la Santé (OMS)',
    title: 'Manuel : Prévention et contrôle des infections associées aux soins en Tunisie',
    publisherOrJournal: 'Ministère de la Santé (Tunisie) & OMS',
    editionOrVersion: 'dv28-03-2022 (173 pages)',
    language: 'fr',
    publicationDate: '2022',
    publicationDateStatus: 'verified',
    sectionOrPage: '173 PDF pages; AES chapter printed pp. 136–147 (PDF pp. 135–146); §2.2 CAT p. 142; Tableau 24 p. 145; emergency kit p. 146',
    evidenceClassification: 'guideline',
    provenanceClass: 'tunisian_official_guidance',
    jurisdiction: 'Tunisia',
    relevantContext: 'National Tunisian MoH/WHO IPC reference manual archived in internal research reserve; documents establishment-validated collegial local AES procedures (§2.2 p. 142) and standard transmission risks (Tableau 24 p. 145).',
    limitations: 'Reserved in source registry without published clinical lessons. Documented primary-source caveats: printing erratum on p. 136 swaps HBV (30%) and HCV (3%) average transmission risks (corrected in Tableau 24 p. 145); p. 146 contains an obsolete single-agent zidovudine (AZT) box superseded by multi-drug PEP regimens; www.santetunisie.rns.tn fails DNS whereas the apex host URL resolves directly. Does not establish automated clinical guidance without physician sign-off.',
    url: 'https://santetunisie.rns.tn/images/manuel-dv28-03-2022.pdf',
    retrievedAt: '2026-12-01',
    retrievalStatus: 'verified_metadata_online',
    registryUsageStatus: 'unlinked_reserve',
    verificationStatus: 'verified_primary_artifact',
  }, {
    id: 'source-baraketi-2026',
    authorityOrAuthor: 'Baraketi E. et al.',
    title: 'Discontinuation of postexposure follow-up after occupational blood and body fluid exposure: Associated factors and reported reasons among health care workers in Tunisia',
    publisherOrJournal: 'American Journal of Infection Control',
    editionOrVersion: 'Published online 30 October 2026 (bibliographic/abstract record only)',
    language: 'en',
    publicationDate: '2026-10-30',
    publicationDateStatus: 'verified',
    sectionOrPage: 'American Journal of Infection Control, published 30 October 2026; PMID 42962767; abstract/bibliographic record only',
    evidenceClassification: 'primary_study',
    provenanceClass: 'peer_reviewed_research',
    jurisdiction: 'Tunisia',
    relevantContext: 'Tunisian follow-up discontinuation, associated factors and reported reasons.',
    limitations: 'Evidence is limited to PubMed bibliographic metadata and abstract. Abstract text not independently retrieved; full text not retrieved or inspected. DOI 10.1016/j.ajic.2025.09.020 is deactivated as a superseded non-canonical variant; canonical DOI 10.1016/j.ajic.2026.10.021 is asserted. Retrieval status remains reported_url_only (abstract metadata present, full text not retrieved). No schedule, threshold, or diagnostic rule is established from this source.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/42962767/',
    pmid: '42962767',
    doi: '10.1016/j.ajic.2026.10.021',
    retrievalStatus: 'reported_url_only',
    registryUsageStatus: 'active_lesson_evidence',
    verificationStatus: 'verified_secondary_record',
    bibliographicDiscrepancy: {
      field: 'doi',
      status: 'metadata_tension',
      recordedValues: [
        '10.1016/j.ajic.2025.09.020 (superseded non-canonical variant)',
        '10.1016/j.ajic.2026.10.021 (canonical)',
      ],
      summary: 'Canonical AJIC DOI for PMID 42962767 established as 10.1016/j.ajic.2026.10.021 (published online 30 October 2026). The earlier string 10.1016/j.ajic.2025.09.020 is deactivated as a superseded non-canonical in-press variant. Tension remains because the superseded variant may still circulate in repository records.',
      requiredEvidence: 'Authoritative Elsevier ScienceDirect / PubMed API primary-record inspection confirming PMID 42962767, AJIC volume/issue, and publication date; abstract metadata only, full text not retrieved.',
    },
  }, {
    id: 'source-decret-2000-1985',
    authorityOrAuthor: 'R\u00e9publique tunisienne (JORT)',
    title: 'D\u00e9cret n\u00b0 2000-1985 du 12 septembre 2000, art. 7',
    publisherOrJournal: 'Journal officiel de la R\u00e9publique tunisienne (JORT n\u00b0 76, 22 septembre 2000)',
    language: 'fr',
    publicationDate: '2000-09-12',
    publicationDateStatus: 'verified',
    evidenceClassification: 'policy',
    provenanceClass: 'tunisian_law',
    jurisdiction: 'Tunisia',
    sectionOrPage: 'Article 7',
    relevantContext: 'Établit la responsabilité du Médecin du Travail dans les établissements de sant\u00e9 publics pour la gestion, la d\u00e9claration et le suivi des AES. Exige la conservation du dossier de sant\u00e9 au travail pendant au moins 10 ans après le d\u00e9part.',
    limitations: 'Recorded in master evidence register (EV-TN-L-003, class C3 Tunisian legislation verified against official portals). Article wording and JORT facsimile not independently re-verified in this batch; supports M\u00e9decin du Travail responsibility for AES management/declaration/follow-up and \u226510-year OH medical dossier retention. No local artifact or URL registered.',
    registryUsageStatus: 'active_lesson_evidence',
    verificationStatus: 'verified_secondary_record',
  }],
  supplementaryLessonIds: [
    'lesson-active-retrieval',
    'lesson-p14-reporting-and-prevention-scenario',
    'lesson-immediate-exposure-response',
    'lesson-hand-hygiene-rubbing-movements',
    'lesson-ppe-donning-doffing-cdc-example-1',
  ],
  claimSourceMappings: [{
    claimId: 'claim-aes-definition',
    lessonId: 'lesson-aes-definition',
    objectiveId: 'objective-aes-definition',
    claim: 'An AES is accidental exposure to blood or potentially contaminating biological fluid through cutaneous breach, mucous membrane or damaged skin.',
    sourceIds: ['source-guide-national-aes-2025'],
    locator: 'Guide National AES 2025, p. 6',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, p. 6',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    status: 'verified',
    limitations: 'Definition support is verified in the artifact; named clinical and bilingual publication approval remains required.',
  }, {
    claimId: 'claim-aes-routes',
    lessonId: 'lesson-aes-routes-categories',
    objectiveId: 'objective-aes-routes',
    claim: 'Percutaneous, mucosal and damaged-skin contexts distinguish exposure routes and skin integrity.',
    sourceIds: ['source-guide-national-aes-2025'],
    locator: 'Guide National AES 2025, pp. 6 and 13',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, pp. 6 and 13',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    status: 'verified',
    limitations: 'Route terminology requires named bilingual and clinical review before publication.',
  }, {
    claimId: 'claim-aes-fluids-risk',
    lessonId: 'lesson-aes-fluids-and-risk',
    objectiveId: 'objective-aes-fluids',
    claim: 'Urine, nasal secretions, saliva, sweat or tears are not associated with the PEP indication when not visibly contaminated with blood.',
    sourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    locator: 'DSSB/PNLS ARV 2020, p. 35; Guide National AES 2025, pp. 10–11',
    sourceLocators: [{
      sourceId: 'source-dssb-arv-2022',
      exactLocator: 'DSSB/PNLS ARV 2020, Chapter VI.2, p. 35',
      supportStatus: 'secondary_record',
      supportNote: 'Excluded-fluid list appears inside PEP-indication guidance and must not be converted into an individual risk or treatment conclusion.',
    }, {
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, pp. 10–11',
      supportStatus: 'secondary_record',
      supportNote: 'Biological fluid list requires Tunisian clinical and bilingual confirmation before clinical approval.',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    status: 'secondary_record',
    limitations: 'DSSB wording is part of PEP-indication guidance and must not be converted into a personal-risk or treatment conclusion.',
  }, {
    claimId: 'claim-aes-factual-reporting',
    lessonId: 'lesson-aes-exposure-and-reporting',
    objectiveId: 'objective-aes-factual-reporting',
    claim: 'The National AES Guide supports recording factual exposure circumstances; Article 23 addresses confidentiality of personal data handled.',
    sourceIds: ['source-tunisia-privacy-law-2004-63', 'source-guide-national-aes-2025'],
    locator: 'Organic Law 2004-63, Article 23 (INS-hosted copy, PDF p. 5); National AES Guide 2025, pp. 13 and 24',
    sourceLocators: [{
      sourceId: 'source-tunisia-privacy-law-2004-63',
      exactLocator: 'Organic Law 2004-63, Article 23 (INS-hosted copy, PDF p. 5)',
      supportStatus: 'verified',
    }, {
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, pp. 13 and 24',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'non_clinical',
    readinessCategory: 'category_b',
    status: 'verified',
    limitations: 'Classified Category B (draftable with explicit boundaries): Article 23 supports confidentiality, not standalone data minimization or an AES filing route/deadline; CR-Q07 statutory French/Arabic terminology and JORT facsimile legal review remain open alongside Module 1 clinical dependencies.',
    unresolvedReason: 'Category B boundaries open: CR-Q07 FR/AR statutory reporting vs factual description terminology, Organic Law 2004-63 Art. 23 legal-privacy review (INS PDF not JORT facsimile), and Module 1 clinical prerequisites.',
  }, {
    claimId: 'claim-immediate-response-boundary',
    lessonId: 'lesson-immediate-response-boundary',
    objectiveId: 'objective-exposure-route-boundary',
    claim: 'Cutaneous/percutaneous and mucosal exposure routes require distinct professional consideration.',
    sourceIds: ['source-guide-national-aes-2025'],
    locator: 'Guide National AES 2025, p. 6 definition; p. 13 route-specific care and reporting',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, p. 6 definition; p. 13 route-specific care and reporting',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    status: 'verified',
    limitations: 'No exact care sequence, rinse duration (CR-Q02), or antiseptic agent (C-1) is established by this v1.1.0 draft; M2-AR-SEMANTIC («هذه المتابعة») bilingual sign-off and Tunisian clinical approval remain required.',
    unresolvedReason: 'Open blockers C-1, CR-Q02, and M2-AR-SEMANTIC remain unresolved pending Tunisian clinical and qualified Arabic/French bilingual review.',
  }, {
    claimId: 'claim-skin-percutaneous-wash',
    lessonId: 'module-react-immediately-lesson-02',
    objectiveId: 'objective-skin-percutaneous-wash',
    claim: 'For punctures, injuries or direct contact on damaged skin, the guide cites cleaning with running water and soap.',
    sourceIds: ['source-guide-national-aes-2025'],
    locator: 'Guide National AES 2025, p. 13, §7.1, “En cas de piqûres et blessures ou contact direct sur peau lésée”',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, p. 13, §7.1, “En cas de piqûres et blessures ou contact direct sur peau lésée”',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    status: 'verified',
    limitations: 'The source also mentions rinsing, drying and local antiseptics but names no antiseptic or duration. This lesson isolates the washing wording and is not a complete protocol; sequence and clinical wording remain pending Tunisian review.',
  }, {
    claimId: 'claim-prohibited-gestures',
    lessonId: 'module-react-immediately-lesson-04',
    objectiveId: 'objective-prohibited-gestures',
    claim: 'The guide explicitly lists making the wound bleed, sucking the lesion and placing a tourniquet above the lesion as actions to avoid.',
    sourceIds: ['source-guide-national-aes-2025'],
    locator: 'Guide National AES 2025, p. 13, §7.1, “Les gestes suivants sont à proscrire”',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, p. 13, §7.1, “Les gestes suivants sont à proscrire”',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    status: 'verified',
    limitations: 'The mapping is limited to these three source-listed actions; it supplies no rationale and does not establish a complete or exhaustive list. “Squeezing” is not stated explicitly in this passage and is not added.',
  }, {
    claimId: 'claim-system-level-prevention',
    lessonId: 'lesson-prevention-system-safety',
    objectiveId: 'objective-system-level-prevention',
    claim: 'The National AES Guide states that prevention requires collaboration among occupational groups and that knowing AES circumstances is important to prevent recurrence.',
    sourceIds: ['source-guide-national-aes-2025'],
    locator: 'Guide National AES 2025, printed p. 21 §8; p. 22 §8.4',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, printed p. 21 §8; p. 22 §8.4',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'non_clinical',
    readinessCategory: 'category_a',
    status: 'verified',
    limitations: 'This mapping is limited to the Guide’s stated principles. It does not establish a cause in a particular event, measured effectiveness, a universal organizational requirement, or any local institutional procedure. The Guide is French-only; bilingual and editorial review remain pending.',
  }, {
    claimId: 'claim-standard-precautions',
    lessonId: 'lesson-prevention-standard-precautions',
    objectiveId: 'objective-standard-precautions',
    claim: 'Standard precautions include hand hygiene and activity-appropriate protection, with application informed by the activity and exposure context.',
    sourceIds: ['source-guide-national-aes-2025'],
    locator: 'Guide National AES 2025, p. 22, section 8.3 “Précautions standards universelles”',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, p. 22, section 8.3 “Précautions standards universelles”',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    status: 'verified',
    limitations: 'The primary artifact supports these general examples, not current local implementation, a universal equipment set, or clinical approval of this lesson.',
  }, {
    claimId: 'claim-sharps-workspace',
    lessonId: 'lesson-prevention-sharps-workspace',
    objectiveId: 'objective-sharps-workspace',
    claim: 'Sharps-prevention principles include avoiding recapping and manual needle disconnection, preferring no-touch techniques, and having a suitable nearby container that is not overfilled.',
    sourceIds: ['source-guide-national-aes-2025'],
    locator: 'Guide National AES 2025, p. 22, section 8.3 “Précautions standards universelles”',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, p. 22, section 8.3 “Précautions standards universelles”',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    status: 'verified',
    limitations: 'The primary artifact supports these stated principles, not specific device choices, handling/disposal workflows, local procedure validity, or clinical approval of this lesson.',
  }, {
    claimId: 'claim-hand-hygiene-rubbing-movements',
    lessonId: 'lesson-hand-hygiene-rubbing-movements',
    objectiveId: 'objective-hand-hygiene-rubbing-movements',
    claim: 'The six hand-rubbing movements shown in the lesson correspond to movements 2–7 in the WHO “How to handrub?” poster.',
    sourceIds: ['source-who-handrub-poster-2009'],
    locator: 'WHO “How to handrub?” poster, steps 2–7; official poster dated 4 May 2009.',
    sourceLocators: [{
      sourceId: 'source-who-handrub-poster-2009',
      exactLocator: 'WHO “How to handrub?” poster, steps 2–7 (dated 4 May 2009)',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    status: 'verified',
    limitations: 'The source mapping does not constitute Tunisian clinical approval. The French and Arabic wording, anatomical accuracy of the original illustrations, and learner interpretation remain under qualified review.',
  }, {
    claimId: 'claim-immediate-exposure-response',
    lessonId: 'lesson-immediate-exposure-response',
    objectiveId: 'objective-immediate-exposure-response',
    claim: 'Immediate educational response distinguishes cutaneous/puncture washing, abundant ocular/mucosal rinsing, avoidance of squeezing/sucking/tourniquets/caustics and prompt professional evaluation without PEP or interval decisions.',
    sourceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    locator: 'Guide National AES 2025, p. 13; WHO PEP Guidelines, 22 July 2024.',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, p. 13, §7.1–§7.2',
      supportStatus: 'verified',
    }, {
      sourceId: 'source-who-post-exposure-prophylaxis-2024',
      exactLocator: 'WHO Guidelines for HIV post-exposure prophylaxis (22 July 2024), prompt-evaluation context',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    status: 'verified',
    limitations: 'The mapping does not establish an antiseptic agent, a rinse duration, PEP eligibility, a drug regimen, testing or follow-up intervals. Qualified Tunisian clinical and Arabic/French review remains required.',
  }, {
    claimId: 'claim-p14-branching-exposure-response',
    lessonId: 'lesson-p14-reporting-and-prevention-scenario',
    objectiveId: 'objective-p14-branching-exposure-response',
    claim: 'A fictional branching scenario reinforces recognition, responsible reporting and professional evaluation without choosing PEP, treatment or a local protocol.',
    sourceIds: ['source-guide-national-aes-2025'],
    locator: 'Guide National AES 2025, p. 13.',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, p. 13',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    status: 'verified',
    limitations: 'The scenario is fictional and educational. It does not establish a clinical treatment sequence, PEP indication, medication, testing schedule or institutional protocol. Clinical and bilingual review remain required.',
  }, {
    claimId: 'claim-ppe-donning-doffing-cdc-example-1',
    lessonId: 'lesson-ppe-donning-doffing-cdc-example-1',
    objectiveId: 'objective-ppe-donning-doffing-cdc-example-1',
    claim: 'The sequence illustrates the CDC poster’s donning order and its removal Example 1, limited to a non-respirator mask and goggles; the Tunisian Guide lists activity-matched PPE examples but supplies no order.',
    sourceIds: ['source-cdc-ppe-sequence', 'source-guide-national-aes-2025'],
    locator: 'CDC poster p. 1, steps 1–4 and p. 2, removal Example 1, steps 1–5; Guide National AES 2025, p. 22, §8.3.',
    sourceLocators: [{
      sourceId: 'source-cdc-ppe-sequence',
      exactLocator: 'CDC poster CS250672-E, p. 1 donning steps 1–4 and p. 2 removal Example 1 steps 1–5',
      supportStatus: 'verified',
    }, {
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, p. 22, §8.3',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    status: 'verified',
    limitations: 'The CDC sequence is not Tunisian policy and is not universal; its own poster allows different removal approaches and requires the procedure to match the PPE selected. Clinical, bilingual, nursing-educational, editorial and visual interpretation review remain pending.',
  }, {
    claimId: 'claim-professional-consultation-boundary',
    lessonId: 'lesson-professional-consultation-boundary',
    objectiveId: 'objective-professional-consultation-boundary',
    claim: 'The Guide assigns source/victim information collection, transmission-risk assessment, and indicated initial tests/PEP prescription to the referent physician.',
    sourceIds: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63'],
    locator: 'Guide National AES 2025, printed p. 13, §§7.2 “Déclaration et consultation médicale” and 7.3 “Rôle du médecin référent”: §7.3 “Recueillir des informations relatives à la source et la victime”; “Evaluer le risque de contamination”; “Prescrire le bilan initial et la prophylaxie post-exposition (TPE) si nécessaire.”; Loi 2004-63 Art. 23.',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, printed p. 13, §§7.2–7.3',
      supportStatus: 'verified',
    }, {
      sourceId: 'source-tunisia-privacy-law-2004-63',
      exactLocator: 'Organic Law 2004-63, Article 23 (INS-hosted copy, PDF p. 5) supporting source-confidentiality boundary',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    status: 'verified',
    limitations: 'The passage assigns information collection, risk assessment and indicated prescription to the referent physician, supporting a bounded distinction between factual input and professional assessment. It does not define a SANAD contact route, authorize autonomous clinical decisions, or establish a universal self-service deadline.',
    unresolvedReason: 'Open blockers H-1 (cutoff windows) and TN-OCC-ROLE-TERMINOLOGY (referent vs occupational physician roles) remain under Tunisian clinical and bilingual adjudication.',
  }, {
    claimId: 'claim-professional-follow-up-boundary',
    lessonId: 'lesson-professional-follow-up-boundary',
    objectiveId: 'objective-professional-follow-up-boundary',
    claim: 'The Guide describes post-AES follow-up as a professional care process whose indications depend on transmission risk and source status, including psychological support (§7.5); Organic Law No. 2004-63 Article 23 supports the general confidentiality duty for personal data handling.',
    sourceIds: ['source-guide-national-aes-2025', 'source-baraketi-2026', 'source-tunisia-privacy-law-2004-63'],
    locator: 'Guide National AES 2025, printed p. 17 §7.4 “Suivi après un accident d’exposition au sang”, p. 18 §7.5 “Prise en charge psychologique” and p. 19 §7.6 “Circuit de la prise en charge”; Organic Law No. 2004-63, Article 23 (PDF p. 5, confidentiality duty only); Baraketi et al. 2026, PMID 42962767 (abstract/bibliographic scope only; canonical DOI 10.1016/j.ajic.2026.10.021 established, superseded variant deactivated).',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, printed p. 17 §7.4, p. 18 §7.5 and p. 19 §7.6',
      supportStatus: 'verified',
    }, {
      sourceId: 'source-tunisia-privacy-law-2004-63',
      exactLocator: 'Organic Law No. 2004-63, Article 23 (PDF p. 5, confidentiality duty only)',
      supportStatus: 'verified',
    }, {
      sourceId: 'source-baraketi-2026',
      exactLocator: 'Baraketi et al. 2026, PMID 42962767 (abstract/bibliographic scope only; canonical DOI 10.1016/j.ajic.2026.10.021 established, superseded variant deactivated)',
      supportStatus: 'secondary_record',
      supportNote: 'Supports discontinuation-factor context only; canonical DOI 10.1016/j.ajic.2026.10.021 established, superseded variant deactivated, full text not retrieved.',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    status: 'verified',
    limitations: 'The directly inspected Guide supports follow-up purposes, psychological support, and risk/source-dependent professional care, not a universal testing or follow-up schedule (internal §7.4.3 vs Tableau III S12 HIV-PEP contradiction remains blocked under G-1/CR-10). Organic Law No. 2004-63 Article 23 supports general confidentiality only (not AES reporting routes or retention schedules). Baraketi is limited to its abstract/bibliographic discontinuation scope; canonical DOI 10.1016/j.ajic.2026.10.021 established, superseded variant deactivated, full text not retrieved — not used to establish a schedule.',
    unresolvedReason: 'G-1 / CR-10 & G-2 clinical schedule review remains pending; Baraketi DOI identity resolved (canonical 10.1016/j.ajic.2026.10.021), full-text retrieval remains unverified.',
  }, {
    claimId: 'claim-active-retrieval-v1-3',
    lessonId: 'lesson-active-retrieval-v1-3',
    objectiveId: 'objective-active-retrieval-v1-3',
    claim: 'Testing memory before checking the source supports illustrating an attempt-then-verify study sequence without promising individual retention outcomes or clinical competence.',
    sourceIds: ['source-roediger-butler-2011'],
    locator: 'Roediger & Butler (2011), Trends in Cognitive Sciences, 15(1), 20–27 (secondary bibliographic record)',
    sourceLocators: [{
      sourceId: 'source-roediger-butler-2011',
      exactLocator: 'Trends in Cognitive Sciences 15(1), 20–27 (secondary bibliographic record without archived local full-text PDF)',
      supportStatus: 'secondary_record',
      supportNote: 'Supports general retrieval-practice framing; does not measure SANAD learner retention or clinical competence.',
    }],
    clinicalSensitivity: 'non_clinical',
    readinessCategory: 'category_a',
    status: 'secondary_record',
    limitations: 'Non-clinical study-strategy evidence from secondary bibliographic metadata; awaiting editorial, nursing-educational and bilingual review.',
  }, {
    claimId: 'claim-followup-five-dimensions',
    lessonId: 'module-understand-followup-lesson-02',
    objectiveId: 'objective-followup-five-dimensions',
    claim: 'Post-AES follow-up includes five complementary dimensions — clinical observation, biological investigations when indicated, therapeutic adherence when prescribed, psychological support, and informational/communication continuity — adapted to each situation without a universal schedule or automatic laboratory test.',
    sourceIds: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63', 'source-baraketi-2026'],
    locator: 'Guide National AES 2025, p. 17 §7.4, p. 18 §7.5 and p. 19 §7.6; Organic Law No. 2004-63, Article 23 (confidentiality duty only); Baraketi et al. 2026, PMID 42962767 (discontinuation factors, abstract/bibliographic scope only).',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, p. 17 §7.4, p. 18 §7.5 and p. 19 §7.6',
      supportStatus: 'verified',
    }, {
      sourceId: 'source-tunisia-privacy-law-2004-63',
      exactLocator: 'Organic Law No. 2004-63, Article 23 (PDF p. 5, confidentiality duty only)',
      supportStatus: 'verified',
    }, {
      sourceId: 'source-baraketi-2026',
      exactLocator: 'Baraketi et al. 2026, PMID 42962767 (abstract/bibliographic scope only; canonical DOI 10.1016/j.ajic.2026.10.021 established, superseded variant deactivated)',
      supportStatus: 'secondary_record',
      supportNote: 'Supports discontinuation-factor context only; canonical DOI 10.1016/j.ajic.2026.10.021 established, superseded variant deactivated, full text not retrieved — not used to establish a schedule.',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    status: 'secondary_record',
    limitations: 'The Guide supports follow-up as a professional, risk/source-dependent process across five dimensions without fixed schedules. Baraketi is limited to discontinuation factors in abstract scope; the internal §7.4.3 vs Tableau III contradiction (G-1/CR-10) remains a separate evidence gate and is not taught here.',
    unresolvedReason: 'G-1/CR-10 Tunisian follow-up schedule contradiction remains a separate clinical evidence gate; Baraketi DOI now canonical.',
  }, {
    claimId: 'claim-followup-results-moment-in-time',
    lessonId: 'module-understand-followup-lesson-03',
    objectiveId: 'objective-followup-results-interpretation',
    claim: 'A result is information at one point in time; its interpretation depends on exposure context and professional judgment. Different examinations provide different kinds of information. An additional examination does not by itself establish a diagnosis. A reassuring result does not authorize independently stopping follow-up.',
    sourceIds: ['source-guide-national-aes-2025'],
    locator: 'Guide National AES 2025, p. 17 §7.4 “Suivi après un accident d’exposition au sang”, p. 18 §7.5 “Prise en charge psychologique” and p. 19 §7.6 “Circuit de la prise en charge”.',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, p. 17 §7.4, p. 18 §7.5 and p. 19 §7.6',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    status: 'secondary_record',
    limitations: 'The directly inspected Guide supports follow-up as a professional, context-dependent process without fixed schedules or automatic tests. The five A23 objectives are educational propositions requiring clinical confirmation; they are not verbatim Tunisian guideline statements. Baraketi discontinuation context is cited only via its abstract/bibliographic scope (PMID 42962767).',
    unresolvedReason: 'Clinical confirmation, bilingual FR/AR review, and editorial review remain pending (G-1/CR-10 & G-2 and CR-Q07 gates preserved).',
  },
  {
    claimId: 'claim-followup-communicate-information',
    lessonId: 'module-understand-followup-lesson-04',
    objectiveId: 'objective-followup-communicate-information',
    claim: 'The National AES Guide supports communicating factual exposure circumstances, sensations, and reporting to the professional during follow-up, without autonomous clinical decision-making.',
    sourceIds: ['source-guide-national-aes-2025'],
    locator: 'Guide National AES 2025, pp. 17–19 §7.4–7.6',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, pp. 17–19 §7.4–7.6',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    status: 'secondary_record',
    limitations: 'Educational proposition requiring clinical confirmation; not a verbatim Tunisian guideline statement.',
  }, {
    claimId: 'claim-followup-prepare-questions',
    lessonId: 'module-understand-followup-lesson-04',
    objectiveId: 'objective-followup-prepare-questions',
    claim: 'The National AES Guide supports preparing clear, non-blaming questions to ask the clinician during the follow-up consultation, so that result interpretation and follow-up decisions remain the professional’s responsibility.',
    sourceIds: ['source-guide-national-aes-2025'],
    locator: 'Guide National AES 2025, pp. 17–19 §7.4–7.6',
    sourceLocators: [{
      sourceId: 'source-guide-national-aes-2025',
      exactLocator: 'Guide National AES 2025, pp. 17–19 §7.4–7.6',
      supportStatus: 'verified',
    }],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    status: 'secondary_record',
    limitations: 'Educational proposition requiring clinical confirmation; not a verbatim Tunisian guideline statement. Question preparation is part of follow-up communication; exact consultation-pathway page not independently re-verified without PDF access.',
    unresolvedReason: 'Clinical confirmation, bilingual FR/AR review, and editorial review remain pending (G-1/CR-10 & G-2 and CR-Q07 gates preserved).',
  },
  ],
  lessonReviewPackages: [
    {
      lessonId: 'module-understand-followup-lesson-04',
      objectiveId: 'objective-followup-communicate-information',
      contentVersion: '0.1.0',
      sourceIds: ['source-guide-national-aes-2025', 'source-baraketi-2026', 'source-decret-2000-1985'],
      targetAudience: localized(
        'Professionnels infirmiers et étudiants en soins infirmiers tunisiens concernés par le suivi post-AES.',
        'Tunisian nursing professionals and nursing students concerned by post-AES follow-up.',
        'المهنيون التونسيون في التمريض وطلاب التمريض المعنيين بالمتابعة بعد حادث التعرض للدم.',
      ),
      completeLocales: ['fr', 'en', 'ar'],
      clinicalSensitivity: 'clinical_sensitive',
      readinessCategory: 'category_b',
      reviewerQuestions: [
        localized(
          'Le texte v0.1.0 distingue-t-il nettement ce que la personne exposée peut communiquer (circonstances, sensations, signalement) de ce que seul le professionnel décide (interprétation, diagnostic, calendrier, traitement) ?',
          'Does v0.1.0 clearly distinguish what the exposed person may communicate (circumstances, sensations, reporting) from what only the professional decides (interpretation, diagnosis, schedule, treatment)?',
          'هل يميز النص الإصدار 0.1.0 بوضوح بين ما يمكن للشخص المعرّض إبلاغه (الظروف، والإحساس، والإبلاغ) وما يقرره المختص وحده (التفسير، والتشخيص، والجدول، والعلاج)?',
        ),
      ],
      terminologyUncertainties: [
        localized(
          'Termes de déclaration et de suivi (CR-Q07: التصريح vs البلاغ / الإبلاغ) en attente de résolution par un reviewer bilingue qualifié.',
          'Declaration and follow-up terminology (CR-Q07: التصريح vs البلاغ / الإبلاغ) pending resolution by a qualified bilingual reviewer.',
          'مصطلحات الإعلان والمتابعة (CR-Q07: التصريح مقابل البلاغ / الإبلاغ) قيد الانتظار لحلها بواسطة مراجع ثنائي اللغة مؤهل.',
        ),
      ],
      missingApprovalEvidence: [
        'named Tunisian clinical reviewer',
        'qualified Arabic/French bilingual reviewer',
        'nursing-educational reviewer qualification',
        'educational/editorial reviewer',
        'legal/privacy reviewer (Law 2004-63 Article 23, Decree 2000-1985 Article 7)',
      ],
      reviewDomains: [
        {
          domain: 'clinical',
          status: 'pending',
          requiredEvidence: [
            'named Tunisian clinical review of follow-up participation boundaries and the four educational propositions',
            'CR-18 physician-defined follow-up scope confirmation',
          ],
        },
        {
          domain: 'bilingual_linguistic',
          status: 'pending',
          requiredEvidence: [
            'FR/AR semantic equivalence of all learner-facing text',
            'CR-Q07 terminology if declaration terms are used',
          ],
        },
        {
          domain: 'editorial',
          status: 'pending',
          requiredEvidence: ['objective, activity, visual diagram and feedback review'],
        },
        {
          domain: 'legal_privacy',
          status: 'pending',
          requiredEvidence: [
            'Law 2004-63 Article 23 confidentiality scope',
            'Decree 2000-1985 Article 7 occupational-health professional responsibility',
          ],
        },
      ],
    }, {

    lessonId: 'lesson-active-retrieval-v1-3',
    objectiveId: 'objective-active-retrieval-v1-3',
    contentVersion: '1.3.3',
    sourceIds: ['source-roediger-butler-2011'],
    targetAudience: localized(
      'Professionnels infirmiers et étudiants en soins infirmiers tunisiens (ressource transversale non clinique)',
      'Tunisian nursing professionals and nursing students (cross-cutting non-clinical resource)',
      'المهنيون التونسيون في التمريض وطلاب التمريض (مورد عرضي غير سريري)',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'non_clinical',
    readinessCategory: 'category_a',
    reviewerQuestions: [localized(
      'Le contexte d’organisation du service reste-t-il strictement non clinique tout en parlant aux infirmiers, sans mentionner de médicament, protocole de soin ou résultat clinique garanti ?',
      'Does the ward-organization study context remain strictly non-clinical while resonating with nurses, without mentioning medications, clinical protocols, or guaranteed outcomes?',
      'هل يبقى سياق تنظيم العمل غير سريري تماماً مع ملاءمته للممرضين، دون ذكر أدوية أو بروتوكولات علاجية أو ضمان نتائج؟',
    )],
    terminologyUncertainties: [localized(
      'Vérifier les termes « récupération active », « illusion de familiarité » et « fiche de relève / organisation » en français et en arabe.',
      'Confirm “active retrieval”, “fluency illusion”, and “ward organization sheet” wording across French and Arabic.',
      'التحقق من صياغة «الاستدعاء النشط» و«وهم الإلمام» و«ورقة تنظيم العمل» بالفرنسية والعربية.',
    )],
    missingApprovalEvidence: [
      'qualified educational/editorial reviewer',
      'qualified Arabic/French bilingual reviewer',
      'explicit editorial disposition retiring or retaining legacy lesson-active-retrieval v1.0.0',
    ],
    reviewDomains: [
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['FR/AR semantic equivalence and non-clinical terminology check'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['editorial, nursing-learning fit, diagram and A40/A1 v1.3.2 diff review'] },
    ],
  }, {
    lessonId: 'lesson-aes-definition',
    objectiveId: 'objective-aes-definition',
    contentVersion: '1.3.0',
    sourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    targetAudience: localized(
      'Professionnels infirmiers et étudiants en soins infirmiers tunisiens',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    reviewerQuestions: [localized(
      'La définition en v1.3.0 (explication segmentée en paragraphes courts, séparation Exposition ≠ Infection ≠ Maladie, schéma 3 critères, matériel stérile vs exposition, et limites cliniques sur les activités) distingue-t-elle exactement les brèches cutanées, muqueuses et lésions cutanées sans sous-entendre un diagnostic ?',
      'Does v1.3.0 (segmented explanation in short paragraphs, Exposure ≠ Infection ≠ Disease contrast, 3-criteria visual, sterile-device vs exposure distinction, and clinical boundaries) accurately distinguish skin breaches, mucosa, and skin lesions without implying diagnosis?',
      'هل يميّز الإصدار 1.3.0 (المقسّم إلى فقرات قصيرة) بدقة بين التعرض والعدوى والمرض، والاختراقات الجلدية والأغشية المخاطية وآفات الجلد دون الإيحاء بتشخيص سريري؟',
    )],
    terminologyUncertainties: [localized(
      'Termes « peau saine », « peau lésée » et « muqueuse »',
      'Terms for intact skin, damaged skin and mucous membrane',
      'مصطلحات الجلد السليم والجلد المتضرر والغشاء المخاطي',
    )],
    missingApprovalEvidence: [
      'named Tunisian clinical reviewer',
      'qualified Arabic/French bilingual reviewer',
      'educational/editorial reviewer',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['source-specific clinical approval record'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['FR/AR semantic equivalence and terminology review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['objective, multi-format activities, SVG diagram and feedback review'] },
    ],
  }, {
    lessonId: 'lesson-aes-routes-categories',
    objectiveId: 'objective-aes-routes',
    contentVersion: '1.3.0',
    sourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    targetAudience: localized(
      'Professionnels infirmiers et étudiants en soins infirmiers tunisiens',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    reviewerQuestions: [localized(
      'En v1.3.0 (QCM recentré sur une coupure par lame de bistouri souillée, distincte du scénario oculaire de M2-01, avec options et feedbacks révisés), la peau saine, la peau lésée et les micro-lésions (PEAU-SAINE-LESEE) restent-elles formulées sans risque d’auto-exclusion ?',
      'In v1.3.0 (MCQ refocused on a contaminated scalpel-blade cut, distinct from the M2-01 eye-splash scenario, with revised options and feedback), are intact skin, damaged skin, and micro-lesions (PEAU-SAINE-LESEE) framed across prose, matching, and scenario without encouraging unsafe self-exclusion?',
      'هل يحافظ الإصدار 1.3.0 (الذي أُعيد فيه تركيز الاختيار المتعدد على جرح بشفرة مشرط ملوثة، مختلف عن سيناريو رشاش العين في M2-01) على صياغة الجلد السليم والآفات الدقيقة دون تشجيع الاستبعاد الذاتي غير الآمن؟',
    )],
    terminologyUncertainties: [localized(
      '« Exposition percutanée » et « peau lésée » en arabe (PEAU-SAINE-LESEE / CR-Q07)',
      'Percutaneous exposure and damaged skin in Arabic (PEAU-SAINE-LESEE / CR-Q07)',
      'التعرض عبر الجلد والجلد المتضرر بالعربية',
    )],
    missingApprovalEvidence: [
      'named Tunisian clinical reviewer',
      'qualified Arabic/French bilingual reviewer',
      'educational/editorial reviewer',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['source-specific clinical approval record'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['FR/AR semantic equivalence and terminology review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['objective, multi-format activities, SVG diagram and feedback review'] },
    ],
  }, {
    lessonId: 'lesson-aes-fluids-and-risk',
    objectiveId: 'objective-aes-fluids',
    contentVersion: '1.3.0',
    sourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022'],
    targetAudience: localized(
      'Professionnels infirmiers et étudiants en soins infirmiers tunisiens',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    reviewerQuestions: [localized(
      'La qualification des fluides en v1.3.0 (explication segmentée, filtre sang visible, mention explicite des autres liquides organiques spéciaux et aspects incertains, QCM et tri à 3 catégories) reste-t-elle sans calcul de risque individuel ni conclusion sur la source ?',
      'Does v1.3.0 fluid classification (segmented explanation, visible-blood gate, explicit specialized/unclear fluid boundary, MCQ, and 3-category matching) stay free of personal risk computation or source-patient conclusions?',
      'هل يبقى تصنيف السوائل في الإصدار 1.3.0 (مع تقسيم الشرح وإضافة السوائل الخاصة أو ذات المظهر الملتبس) خالياً من حساب المخاطر الفردية أو الاستنتاج حول الشخص المصدر؟',
    )],
    terminologyUncertainties: [localized(
      '« Non hématique », « sang visible » et liste des sécrétions',
      'Non-blood, visible blood and secretion terminology',
      'مصطلحات غير الدموية والدم المرئي والإفرازات',
    )],
    missingApprovalEvidence: [
      'named Tunisian clinical reviewer',
      'qualified Arabic/French bilingual reviewer',
      'educational/editorial reviewer',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['source-specific clinical approval record'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['FR/AR semantic equivalence and terminology review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['objective, multi-format activities, SVG diagram and feedback review'] },
    ],
  }, {
    lessonId: 'lesson-aes-exposure-and-reporting',
    objectiveId: 'objective-aes-factual-reporting',
    contentVersion: '1.2.3',
    sourceIds: ['source-tunisia-privacy-law-2004-63', 'source-guide-national-aes-2025'],
    targetAudience: localized(
      'Professionnels infirmiers et étudiants en soins infirmiers tunisiens',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'non_clinical',
    readinessCategory: 'category_b',
    reviewerQuestions: [localized(
      'Le contenu v1.2.3 (alignement du prérequis objectif et de la version de revue, avec les marqueurs [Nom du patient] / [Numéro de chambre] / [Information médicale confidentielle]) maintient-il la confidentialité pédagogique, la classification Catégorie B, et la séparation faits / interprétations / démarches CR-Q07 ?',
      'Does v1.2.3 (objective prerequisite and review-version alignment while keeping strict [Patient name] / [Room number] / [Confidential medical status] placeholders and Category B status) maintain privacy modeling, CR-Q07 separation, and Law 2004-63 Art. 23 boundaries?',
      'هل يحافظ الإصدار 1.2.3 (بعد مواءمة متطلب الهدف وإصدار المراجعة مع الإبقاء على الرموز البديلة الصريحة وتصنيف الفئة ب) على الفصل بين الوقائع والتفسيرات وحدود المادة 23 و(CR-Q07)؟',
    )],
    terminologyUncertainties: [localized(
      'Portée de l’article 23 sur la confidentialité (exemplaire INS, JORT non vérifié) et terminologie bilingue CR-Q07 (compte rendu vs التصريح / الإبلاغ) en attente de résolution.',
      'Scope of Article 23 confidentiality (INS copy, JORT facsimile unverified) and CR-Q07 Arabic/French reporting terminology pending resolution.',
      'نطاق السرية في المادة 23 وتوحيد مصطلحات التقرير الوصفي مقابل التصريح/الإبلاغ (CR-Q07) قيد البت.',
    )],
    missingApprovalEvidence: [
      'qualified educational/editorial reviewer',
      'qualified Arabic/French bilingual reviewer (CR-Q07 terminology)',
      'qualified Tunisian privacy / Organic Law 2004-63 Article 23 legal reviewer',
    ],
    reviewDomains: [
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['FR/AR semantic equivalence and CR-Q07 statutory terminology review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['Category B boundaries, objective, activity, SVG and placeholder privacy review'] },
      { domain: 'legal_privacy', status: 'pending', requiredEvidence: ['Organic Law 2004-63 Article 23 legal-privacy scope and JORT facsimile verification'] },
    ],
  }, {
    lessonId: 'lesson-immediate-response-boundary',
    objectiveId: 'objective-exposure-route-boundary',
    contentVersion: '1.2.0',
    sourceIds: ['source-guide-national-aes-2025'],
    targetAudience: localized(
      'Professionnels infirmiers tunisiens et étudiants en soins infirmiers',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    reviewerQuestions: [localized(
      'Le texte v1.2.0 (accroche, schéma porte d’entrée, QCM à 4 options, appariement et scénario Salma FR/AR/EN harmonisé, sans codes internes exposés) distingue-t-il les voies sans imposer une séquence de soins ni choix C-1/CR-Q02?',
      'Does v1.2.0 (hook, diagram, comparison, 4-option MCQ, 4-pair matching, and harmonized Salma scenario) distinguish cutaneous, percutaneous, and mucosal routes without prescribing care sequences or resolving C-1/CR-Q02?',
      'هل يميز الإصدار 1.2.0 المسارات الجلدية وعبر الجلد والمخاطية عبر الشرح والاختيار المتعدد والمطابقة وسيناريو سلمى دون فرض تسلسل للعناية؟',
    ), localized(
      'La formulation arabe « هذه المتابعة » exprime-t-elle bien « cette distinction »? La proposition « يساعد هذا التمييز في التقييم المهني، ولا يختار بحد ذاته تقنية علاجية أو مدة أو دواء. » reste non validée et n’est pas appliquée.',
      'Does the Arabic wording “هذه المتابعة” convey “this distinction”? The candidate “يساعد هذا التمييز في التقييم المهني، ولا يختار بحد ذاته تقنية علاجية أو مدة أو دواء.” remains unvalidated and unapplied.',
      'هل تنقل عبارة «هذه المتابعة» معنى «هذا التمييز»؟ وتظل الصياغة المقترحة «يساعد هذا التمييز في التقييم المهني، ولا يختار بحد ذاته تقنية علاجية أو مدة أو دواء.» غير معتمدة ولم تُطبق.',
    )],
    terminologyUncertainties: [localized(
      'Écart bilingue en attente: « cette distinction » (FR) / “this distinction” (EN) versus « هذه المتابعة » (AR; “this follow-up”). Proposition non validée, correction en attente d’un reviewer arabe/français qualifié.',
      'Pending bilingual discrepancy: “this distinction” (FR/EN) versus “هذه المتابعة” (AR, “this follow-up”). Candidate remains unvalidated pending a qualified Arabic/French reviewer.',
      'اختلاف ثنائي اللغة قيد المراجعة: «هذه المتابعة» تقابل “this follow-up” بينما المقصود «هذا التمييز». الصياغة المقترحة غير معتمدة بانتظار مراجع مؤهل بالعربية والفرنسية.',
    )],
    missingApprovalEvidence: [
      'named Tunisian clinical reviewer',
      'qualified Arabic/French bilingual reviewer',
      'educational/editorial reviewer',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['source-specific clinical approval record'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['FR/AR semantic equivalence and M2-AR-SEMANTIC resolution'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['objective, multi-format activities, SVG visual and clinical-boundary review'] },
    ],
  }, {
    lessonId: 'module-react-immediately-lesson-02',
    objectiveId: 'objective-skin-percutaneous-wash',
    contentVersion: '1.2.0',
    sourceIds: ['source-guide-national-aes-2025'],
    targetAudience: localized(
      'Professionnels infirmiers tunisiens et étudiants en soins infirmiers',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    reviewerQuestions: [
      localized(
        'La version v1.2.0 (titre clarifié, accroche de situation, explication segmentée, nouvelle section de comparaison à trois repères, QCM à 4 options et nouvel appariement de portée) distingue-t-elle la portée exacte du guide sans se présenter comme un protocole complet ou autonome?',
        'Does v1.2.0 (clarified title, situational hook, segmented explanation, new three-cue comparison section, 4-option MCQ and new scope-matching activity) preserve the guide’s exact scope without presenting itself as a complete or stand-alone protocol?',
        'هل تحافظ صياغة الإصدار 1.2.0 (العنوان الواضح والافتتاحية الموقفية والشرح المقسّم وقسم المقارنة الجديد والاختيار المتعدد ونشاط المطابقة الجديد) على نطاق الدليل بدقة دون تقديمها كبروتوكول كامل أو مستقل؟',
      ),
      localized(
        'Quelle validation clinique est nécessaire pour traiter le rinçage, le séchage et l’antiseptique générique cités dans le passage?',
        'What clinical validation is needed for the rinsing, drying and generic antiseptic also cited in the passage?',
        'ما التحقق السريري المطلوب للتعامل مع الشطف والتجفيف والمطهر العام المذكور أيضاً في المقطع؟',
      ),
    ],
    terminologyUncertainties: [localized(
      'Équivalents FR/AR de « peau lésée », « piqûre », « blessure » et « nettoyage à l’eau courante » ; vérifier aussi la nouvelle formulation arabe du titre (« فهم ما يذكره الدليل ») et l’emploi de « repère de lecture » / « معيار للقراءة ».',
      'FR/AR equivalents for damaged skin, puncture, injury and cleaning with running water; also verify the new Arabic title wording (“فهم ما يذكره الدليل”) and the rendering of “reading cue” / “معيار للقراءة”.',
      'المقابلات بالفرنسية والعربية لمصطلحات الجلد المتضرر والوخز والإصابة والتنظيف بالماء الجاري؛ والتحقق أيضاً من صياغة العنوان العربي الجديد («فهم ما يذكره الدليل») ومصطلح «معيار للقراءة».',
    )],
    missingApprovalEvidence: [
      'named Tunisian clinical reviewer and source-specific approval',
      'qualified Arabic/French bilingual-linguistic review',
      'independent educational/editorial review',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['source-specific clinical approval record'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['independent FR/AR semantic equivalence and terminology review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['objective, assessment, clarity and scope review'] },
    ],
  }, {
    lessonId: 'module-react-immediately-lesson-04',
    objectiveId: 'objective-prohibited-gestures',
    contentVersion: '1.3.0',
    sourceIds: ['source-guide-national-aes-2025'],
    targetAudience: localized(
      'Professionnels infirmiers tunisiens et étudiants en soins infirmiers',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    reviewerQuestions: [
      localized(
        'Les trois gestes en v1.3.0 (rappel du lien avec la leçon précédente, accroche, comparaison, note explicite sur l’illustration P16-D en revue, QCM multi-réponses avec distracteur réaliste et scénario fictif) correspondent-ils exactement à la liste du Guide national, sans ajouter « presser » ni attribuer de motif ?',
        'Do v1.3.0 elements (explicit link to the previous lesson, hook, comparison, explicit P16-D under-review note, multi-select with realistic safe distractor, and fictional scenario) match the national guide’s list accurately without adding “squeeze” or unproven physiology?',
        'هل تطابق عناصر الإصدار 1.3.0 (الربط الصريح بالدرس السابق والافتتاحية والمقارنة والملاحظة حول توضيح P16-D والاختيار المتعدد والسيناريو) قائمة الدليل الوطني بدقة دون إضافة «العصر» أو تعليلات غير مسندة؟',
      ),
      localized(
        'L’exercice évite-t-il de laisser entendre que la liste couvre tous les gestes possibles ou résout C-1 / CR-Q02 ?',
        'Does the activity avoid implying that the list covers every possible action or resolves C-1 / CR-Q02?',
        'هل يتجنب التمرين الإيحاء بأن القائمة تشمل كل الأفعال الممكنة أو تحسم مسائل C-1 وCR-Q02؟',
      ),
    ],
    terminologyUncertainties: [localized(
      'Traductions cliniques de « faire saigner », « sucer la lésion » et « garrot en amont » en arabe.',
      'Clinical translations of “make the wound bleed,” “suck the lesion” and “tourniquet above the lesion” in Arabic.',
      'الترجمة السريرية لمصطلحات جعل الجرح ينزف ومصّ موضع الإصابة والعاصبة أعلى موضع الإصابة بالعربية.',
    )],
    missingApprovalEvidence: [
      'named Tunisian clinical reviewer and source-specific approval',
      'qualified Arabic/French bilingual-linguistic review',
      'independent educational/editorial review',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['source-specific clinical approval record'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['independent FR/AR semantic equivalence and terminology review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['objective, assessment, clarity and scope review'] },
    ],
  }, {
    lessonId: 'lesson-prevention-system-safety',
    objectiveId: 'objective-system-level-prevention',
    contentVersion: '1.2.1',
    sourceIds: ['source-guide-national-aes-2025'],
    targetAudience: localized(
      'Professionnels infirmiers tunisiens et étudiants en soins infirmiers',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'non_clinical',
    readinessCategory: 'category_a',
    reviewerQuestions: [localized(
      'Les repères cités (collaboration entre les corps de métiers p. 21, formation continue, et connaissance des circonstances/acte §8.4 p. 22) et la synthèse finale v1.2.1 sont-ils présentés fidèlement dans le texte, le schéma, l’association et le scénario fictif sans procédure locale ni causalité ajoutée ?',
      'Are the cited points (cross-role collaboration p. 21, continuing training, and awareness of circumstances/act stage §8.4 p. 22) and v1.2.1 closing summary faithfully reflected across text, diagram, matching, and scenario without added local procedures or causality?',
      'هل عُرضت مبادئ الدليل (التعاون بين المهن ص 21، والتكوين المستمر، ومعرفة الظروف ونوع الفعل §8.4 ص 22) وخلاصة الإصدار 1.2.1 بدقة عبر النص والمخطط والمطابقة والسيناريو دون إضافة إجراءات محلية أو سببية؟',
    ), localized(
      'Le français d’origine et les traductions FR/EN/AR gardent-ils la même portée, notamment « collaboration », « circonstances » et « récidive », sans faire passer une illustration pour un événement documenté?',
      'Do the French source and FR/EN/AR versions preserve the same scope, especially “collaboration,” “circumstances” and “recurrence,” without presenting an illustration as a documented event?',
      'هل يحافظ النص الفرنسي الأصلي والنسخ بالفرنسية والإنجليزية والعربية على النطاق نفسه، ولا سيما «التعاون» و«الظروف» و«التكرار»، دون تقديم المثال كحدث موثق؟',
    )],
    terminologyUncertainties: [localized(
      'Équivalents FR/EN/AR de « collaboration entre métiers », « circonstances de l’AES » et « prévenir une récidive ».',
      'FR/EN/AR equivalents for “collaboration across roles,” “AES circumstances” and “prevent recurrence.”',
      'المقابلات بالفرنسية والإنجليزية والعربية لعبارات «التعاون بين المهن» و«ظروف حادثة التعرض للدم» و«منع التكرار».',
    )],
    missingApprovalEvidence: [
      'qualified educational/editorial reviewer',
      'qualified Arabic/French bilingual reviewer',
    ],
    reviewDomains: [
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['FR/AR semantic equivalence and terminology review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['objective, activity, visual diagram, scenario and systems-safety scope review'] },
    ],
  }, {
    lessonId: 'lesson-prevention-standard-precautions',
    objectiveId: 'objective-standard-precautions',
    contentVersion: '1.3.0',
    sourceIds: ['source-guide-national-aes-2025'],
    targetAudience: localized(
      'Professionnels infirmiers tunisiens et étudiants en soins infirmiers',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    reviewerQuestions: [
      localized(
        'Le lien v1.3.0 (explication segmentée) avec l’organisation du travail, le schéma EPI modulaire, le QCM, le tri d’association et le scénario d’adaptation au risque (Amine) sont-ils clairs sans devenir une consigne universelle ni choisir de marque d’équipement ?',
        'Are v1.3.0 (segmented explanation) organizational framing, modular PPE diagram, MCQ, matching, and splash-risk scenario (Amine) clear without prescribing specific brands or fixed local procedures?',
        'هل الربط في الإصدار 1.3.0 (الشرح المقسّم) بتنظيم العمل والرسم التوضيحي والاختيار المتعدد والمطابقة وسيناريو أمين واضح دون التحول إلى وصف معدات بعينها أو إجراءات محلية؟',
      ),
      localized(
        'Les termes « précautions standard » et « risque de projection » (y compris CR-Q07) sont-ils exacts, compréhensibles et culturellement appropriés en français et en arabe ?',
        'Are “standard precautions” and “splash risk” (including CR-Q07) accurate, understandable and culturally appropriate in French and Arabic?',
        'هل مصطلحا «الاحتياطات القياسية» و«خطر التناثر» دقيقان ومفهومان وملائمان ثقافياً بالفرنسية والعربية؟',
      ),
      localized(
        'Les activités (QCM + association + scénario non noté) respectent-elles l’objectif sans suggérer un équipement fixe ni une procédure non sourcée ?',
        'Do all activities (MCQ + matching + ungraded scenario) align with the objective without implying fixed equipment or an unsupported procedure?',
        'هل تلتزم الأنشطة بالهدف دون الإيحاء بمعدات ثابتة أو إجراء غير مسند؟',
      ),
    ],
    terminologyUncertainties: [localized(
      'Équivalents FR/AR de « précautions standard », « protection adaptée » et « aérosolisation »; vérifier si ce dernier terme est nécessaire au niveau visé.',
      'FR/AR equivalents for “standard precautions,” “activity-matched protection” and “aerosolization”; verify whether the last term is needed at this level.',
      'المقابلات الفرنسية والعربية لمصطلحات «الاحتياطات القياسية» و«الحماية الملائمة للنشاط» و«تكوين الرذاذ»؛ والتحقق من ضرورة المصطلح الأخير لهذا المستوى.',
    )],
    missingApprovalEvidence: [
      'qualified Tunisian clinical review of each prevention claim and scope',
      'qualified Arabic/French bilingual terminology and semantic review',
      'independent educational/editorial review of objective and assessment validity',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['source-specific clinical approval record'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['independent FR/AR semantic equivalence and terminology review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['independent objective, assessment, clarity and factual-scope review'] },
    ],
  }, {
    lessonId: 'lesson-prevention-sharps-workspace',
    objectiveId: 'objective-sharps-workspace',
    contentVersion: '1.3.0',
    sourceIds: ['source-guide-national-aes-2025'],
    targetAudience: localized(
      'Professionnels infirmiers tunisiens et étudiants en soins infirmiers',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    reviewerQuestions: [
      localized(
        'Les principes en v1.3.0 (explication segmentée, accroche, schéma sans contact/collecteur proche, comparaison, QCM ciblé, choix multiple et scénario d’anticipation au lit du patient) restent-ils formulés sans prescrire de séquence locale ni d’exception CR-21 ?',
        'Do v1.3.0 elements (segmented explanation, hook, sharps-safety visual, comparison, focused MCQ, multi-select, and Leila bedside scenario) remain framed as general prevention principles without prescribing local workflows or CR-21 exceptions?',
        'هل تظل عناصر الإصدار 1.3.0 (الشرح المقسّم) مصاغة كمبادئ وقاية عامة دون تحديد تسلسل مناولة أو استثناءات (CR-21)؟',
      ),
      localized(
        'Les termes « recapuchonnage », « désadapter », « sans contact » et « collecteur adéquat » sont-ils exacts et culturellement appropriés en français et en arabe ?',
        'Are the terms “recapping,” “manual disconnection,” “no-touch” and “suitable container” accurate and culturally appropriate in French and Arabic?',
        'هل مصطلحات «إعادة تغطية الإبر» و«الفصل اليدوي» و«دون لمس» و«الحاوية المناسبة» دقيقة وملائمة ثقافياً بالفرنسية والعربية؟',
      ),
      localized(
        'Les activités vérifient-elles l’objectif sans laisser entendre que l’apprenant choisit un équipement ou un circuit local ?',
        'Do the activities check the objective without implying learners choose equipment or local disposal routes?',
        'هل تتحقق الأنشطة من الهدف دون الإيحاء بأن المتعلم يختار المعدات أو مسارات التخلص المحلية؟',
      ),
    ],
    terminologyUncertainties: [localized(
      'Équivalents FR/AR de « objets piquants et tranchants », « no-touch », « recapuchonnage » et « collecteur à aiguilles ».',
      'FR/AR equivalents for “sharps,” “no-touch,” “recapping” and “sharps container.”',
      'المقابلات الفرنسية والعربية لمصطلحات «الأدوات الحادة والوخزية» و«دون لمس» و«إعادة تغطية الإبر» و«حاوية الأدوات الحادة».',
    )],
    missingApprovalEvidence: [
      'qualified Tunisian clinical review of each sharps-prevention claim and boundaries',
      'qualified Arabic/French bilingual terminology and semantic review',
      'independent educational/editorial review of objective and assessment validity',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['source-specific clinical approval record'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['independent FR/AR semantic equivalence and terminology review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['independent objective, assessment, clarity and factual-scope review'] },
    ],
  }, {
    lessonId: 'lesson-p14-reporting-and-prevention-scenario',
    objectiveId: 'objective-p14-branching-exposure-response',
    contentVersion: '0.2.0',
    sourceIds: ['source-guide-national-aes-2025'],
    targetAudience: localized(
      'Professionnels infirmiers tunisiens et étudiants en soins infirmiers',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    reviewerQuestions: [
      localized(
        'Chaque conséquence distingue-t-elle un signalement responsable d’une conduite à proscrire sans inventer une technique locale?',
        'Does every consequence distinguish responsible reporting from an avoidable course without inventing a local technique?',
        'هل يميز كل نتيجة الإبلاغ المسؤول عن مسار ينبغي تجنبه دون اختراع تقنية محلية؟',
      ),
    ],
    terminologyUncertainties: [localized(
      '« médecin du travail », « médecin référent », « évaluation professionnelle » et les formulations arabes associées nécessitent une validation.',
      '“Occupational-health physician,” “referring physician,” “professional evaluation” and their Arabic equivalents require validation.',
      'تحتاج عبارة «طبيب العمل»، و«الطبيب المرجع»، و«التقييم المهني» ومقابلاتها العربية إلى تحقق.',
    )],
    missingApprovalEvidence: [
      'qualified Tunisian clinical review of the fictional scenario',
      'qualified Arabic/French bilingual terminology and semantic-equivalence review',
      'independent educational/editorial review',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['source-specific clinical approval record'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['qualified FR/AR semantic-equivalence review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['scenario graph, feedback and factual-scope review'] },
    ],
  }, {
    lessonId: 'lesson-hand-hygiene-rubbing-movements',
    objectiveId: 'objective-hand-hygiene-rubbing-movements',
    contentVersion: '0.1.0',
    sourceIds: ['source-who-handrub-poster-2009', 'source-guide-national-aes-2025'],
    targetAudience: localized(
      'Professionnels infirmiers tunisiens et étudiants en soins infirmiers',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    reviewerQuestions: [
      localized(
        'Chaque scène et chaque formulation correspondent-elles aux mouvements 2 à 7 de l’affiche OMS sans ajouter de recommandation locale?',
        'Does every scene and wording correspond to WHO poster movements 2–7 without adding local recommendations?',
        'هل تتوافق كل لقطة وصياغة مع الحركات 2–7 في ملصق منظمة الصحة العالمية دون إضافة توصيات محلية؟',
      ),
      localized(
        'Les gestes dessinés rendent-ils clairement les contacts et les mouvements sans erreur anatomique ni ambiguïté?',
        'Do the illustrations clearly convey contacts and movements without anatomical error or ambiguity?',
        'هل توضح الرسوم مواضع التلامس والحركات دون خطأ تشريحي أو التباس؟',
      ),
    ],
    terminologyUncertainties: [localized(
      'Les équivalents arabes de « friction », « paume », « dos de la main », « doigts entrelacés », « doigts emboîtés » et « bouts des doigts » restent à valider.',
      'Arabic equivalents for “rubbing,” “palm,” “back of the hand,” “fingers interlaced,” “fingers interlocked” and “fingertips” remain to be validated.',
      'تحتاج المقابلات العربية لمصطلحات «الفرك» و«راحة اليد» و«ظهر اليد» و«تشابك الأصابع» و«تداخل الأصابع» و«أطراف الأصابع» إلى التحقق.',
    )],
    missingApprovalEvidence: [
      'qualified Tunisian clinical review of all six scene claims, scope and local-policy boundary',
      'qualified Arabic/French bilingual terminology and semantic-equivalence review',
      'independent educational/editorial review of the objective, storyboard, readability and artwork interpretation',
      'technical review of all six registered vector assets at target-device sizes',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['source-specific clinical approval record for every scene'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['qualified FR/AR semantic equivalence and terminology review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['independent objective, storyboard and illustration-interpretation review'] },
    ],
  }, {
    lessonId: 'lesson-immediate-exposure-response',
    objectiveId: 'objective-immediate-exposure-response',
    contentVersion: '0.1.0',
    sourceIds: ['source-guide-national-aes-2025', 'source-who-post-exposure-prophylaxis-2024'],
    targetAudience: localized(
      'Professionnels infirmiers tunisiens et étudiants en soins infirmiers',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    reviewerQuestions: [
      localized(
        'Valider que les gestes cutanés, oculaires et muqueux ne dépendent pas d’un protocole local non approuvé.',
        'Verify that cutaneous, ocular and mucosal actions do not depend on an unapproved local protocol.',
        'تحقق أن التصرفات الجلدية والعيون والأغشية لا تعتمد على بروتوكول محلي غير معتمد.',
      ),
      localized(
        'Valider la séparation entre les premiers soins et la décision PEP.',
        'Verify the separation between immediate care and PEP decisions.',
        'تحقق الفصل بين الرعاية الفورية وقرارات الوقاية بعد التعرض.',
      ),
    ],
    terminologyUncertainties: [localized(
      'Les équivalents arabes de « muqueuses », « rinçage abondant », « sérum physiologique », « aspiration » et « garrot » nécessitent une validation clinique et linguistique.',
      'Arabic equivalents for “mucosa,” “abundant rinsing,” “saline,” “aspiration” and “tourniquet” require clinical and linguistic validation.',
      'تحتاج المقابلات العربية لمصطلحات «الأغشية المخاطية» و«الشطف بغزارة» و«المحلول الملحي» و«الامتصاص» و«الرباط الضاغط» إلى تحقق سريري ولغوي.',
    )],
    missingApprovalEvidence: [
      'qualified Tunisian clinical review of the immediate-care and handoff claims',
      'qualified bilingual FR/AR terminology and semantic-equivalence review',
      'independent nursing-educational and editorial review',
      'technical visual review at target phone widths',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['source-specific clinical approval record for every scene'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['qualified FR/AR semantic equivalence and terminology review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['independent objective, storyboard and illustration review'] },
    ],
  }, {
    lessonId: 'lesson-ppe-donning-doffing-cdc-example-1',
    objectiveId: 'objective-ppe-donning-doffing-cdc-example-1',
    contentVersion: '0.1.0',
    sourceIds: ['source-cdc-ppe-sequence', 'source-guide-national-aes-2025'],
    targetAudience: localized(
      'Professionnels infirmiers tunisiens et étudiants en soins infirmiers',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    reviewerQuestions: [
      localized(
        'Les quatre scènes d’habillage suivent-elles exactement l’ordre CDC, sans suggérer que tous les EPI sont requis dans chaque situation?',
        'Do the four donning scenes follow the CDC order exactly without implying that all PPE is required in every situation?',
        'هل تتبع مشاهد ارتداء المعدات الأربعة ترتيب CDC بدقة دون الإيحاء بأن جميع المعدات مطلوبة في كل حالة؟',
      ),
      localized(
        'Les six scènes de retrait préservent-elles explicitement l’exemple 1 du CDC et la distinction des surfaces contaminées, sans le confondre avec l’exemple 2?',
        'Do the six removal scenes explicitly preserve CDC Example 1 and contaminated-surface distinctions without confusing it with Example 2?',
        'هل تحافظ مشاهد النزع الست بوضوح على مثال CDC الأول وتمييز الأسطح الملوثة دون الخلط مع المثال الثاني؟',
      ),
      localized(
        'Les illustrations montrent-elles des contacts main-équipement exacts et évitent-elles d’enseigner un contact non soutenu par la source?',
        'Do the illustrations show accurate hand-to-equipment contact and avoid teaching contact not supported by the source?',
        'هل تعرض الرسوم تلامس اليد مع المعدات بدقة وتتجنب تعليم تلامس لا يدعمه المصدر؟',
      ),
      localized(
        'Le texte et les images distinguent-ils ce qui n’est pas couvert ici : respirateur, retraitement et élimination?',
        'Do text and images distinguish what is outside scope: respirator removal, reprocessing and disposal?',
        'هل يميز النص والصور ما هو خارج النطاق هنا: نزع جهاز التنفس وإعادة المعالجة والتخلص؟',
      ),
    ],
    terminologyUncertainties: [localized(
      'À valider en français et en arabe : EPI, blouse, masque non respiratoire, lunettes de protection, surface extérieure considérée contaminée, attaches et retrait par l’intérieur.',
      'Validate in French and Arabic: PPE, gown, non-respirator mask, goggles, outside surface treated as contaminated, ties and inside-out removal.',
      'تحتاج مصطلحات معدات الوقاية والرداء والكمامة غير التنفسية والنظارات الواقية والسطح الخارجي الذي يُعد ملوثاً والأربطة والنزع إلى الداخل إلى التحقق بالفرنسية والعربية.',
    )],
    missingApprovalEvidence: [
      'qualified Tunisian clinical review of all ten scene claims, selected removal example, PPE-set caveat and local-policy boundary',
      'qualified Arabic/French bilingual terminology and semantic-equivalence review',
      'independent nursing-educational and editorial review of the objective, storyboard, reading level and action interpretation',
      'technical review of all ten registered vector scenes at target-device sizes, including hand-contact and contamination cues',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['source-specific clinical approval record for every scene and scope boundary'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['qualified FR/AR semantic equivalence and terminology review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['independent storyboard, readability, artwork and factual-scope review'] },
    ],
  }, {
    lessonId: 'lesson-professional-consultation-boundary',
    objectiveId: 'objective-professional-consultation-boundary',
    contentVersion: '1.3.0',
    sourceIds: ['source-guide-national-aes-2025', 'source-dssb-arv-2022', 'source-tunisia-privacy-law-2004-63'],
    targetAudience: localized(
      'Professionnels infirmiers tunisiens et étudiants en soins infirmiers',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    reviewerQuestions: [localized(
      'La version v1.3.0 (explication segmentée, « 5 repères + 1 vérité », QCM à 4 options, appariement des rôles §7.3 et scénario confidentiel sans codes internes dans le texte apprenant) distingue-t-elle clairement les faits recueillis de l’évaluation médicale sans fixer de délai H-1, de circuit local ou d’accès direct au dossier source ?',
      'Does v1.3.0 (segmented explanation, “5 cues + 1 truth”, 4-option MCQ, §7.3 role matching, and confidentiality scenario without internal blocker codes in learner text) clearly separate collected facts from clinical evaluation without setting H-1 cutoffs, local pathways, or direct source-chart lookup?',
      'هل يميّز الإصدار 1.3.0 (الشرح المقسّم) بوضوح بين تحضير المعطيات الواقعية وتقييم الطبيب المرجعي دون تحديد مهلة (H-1) أو مسار محلي أو اطلاع ذاتي على ملف المصدر؟',
    )],
    terminologyUncertainties: [localized(
      'Évaluation professionnelle, médecin référent vs médecin du travail (TN-OCC-ROLE-TERMINOLOGY) et consultation médicale en arabe',
      'Professional assessment, referring vs occupational-health physician (TN-OCC-ROLE-TERMINOLOGY) and consultation terminology in Arabic',
      'التقييم المهني والطبيب المرجعي مقابل طبيب الشغل (TN-OCC-ROLE-TERMINOLOGY) ومصطلحات الاستشارة الطبية بالعربية',
    ), localized(
      'Écart de contenu signalé en revue : le texte arabe de l’explication omet « VHB si connu » présent en FR/EN. Aucune modification silencieuse n’a été faite ; un reviewer clinique et bilingue doit confirmer si cette omission est intentionnelle ou corriger la version arabe.',
      'Content discrepancy flagged for review: the Arabic explanation omits “VHB si connu” present in FR/EN. No silent edit was made; a clinical and bilingual reviewer must confirm whether this omission is intentional or correct the Arabic version.',
      'فارق محتوى معروض للمراجعة: يغفل النص العربي في الشرح عبارة «VHB si connu» الواردة بالفرنسية والإنجليزية. لم يُجرَ أي تعديل صامت؛ وعلى مراجع سريري وثنائي اللغة تأكيد ما إذا كان هذا الإغفال مقصوداً أو تصحيح النسخة العربية.',
    )],
    missingApprovalEvidence: [
      'named Tunisian clinical reviewer',
      'qualified Arabic/French bilingual reviewer (TN-OCC-ROLE-TERMINOLOGY & CR-Q07)',
      'educational/editorial reviewer',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['source-specific clinical approval and H-1 urgency boundary record'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['FR/AR semantic equivalence and TN-OCC-ROLE-TERMINOLOGY review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['objective, multi-format activities, SVG diagram and role-boundary review'] },
      { domain: 'legal_privacy', status: 'pending', requiredEvidence: ['Organic Law 2004-63 Article 23 source-confidentiality boundary review'] },
    ],
  }, {
    lessonId: 'lesson-professional-follow-up-boundary',
    objectiveId: 'objective-professional-follow-up-boundary',
    contentVersion: '1.3.0',
    sourceIds: ['source-guide-national-aes-2025', 'source-baraketi-2026', 'source-tunisia-privacy-law-2004-63'],
    targetAudience: localized(
      'Professionnels infirmiers tunisiens et étudiants en soins infirmiers',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    reviewerQuestions: [localized(
      'La version v1.3.0 (révision A12 : citation §7.5 soutien psychologique, dimension 5 alignée sur la continuité informationnelle et la confidentialité — Loi 2004-63 art. 23, indices non révélateurs et options équilibrées du QCM, carte source sans PMID/DOI) reste-t-elle fidèle au suivi professionnel sans imposer de calendrier G-1/CR-10 ni résoudre indûment BARAKETI-DOI-CONFLICT ?',
      'Does v1.3.0 (A12 refinement: §7.5 psychological support citation, Dimension 5 aligned with informational continuity and confidentiality — Law 2004-63 Art. 23, non-leaking hints and balanced MCQ options, source card without PMID/DOI) support clinician-led continuity without imposing G-1/CR-10 lab dates or resolving BARAKETI-DOI-CONFLICT prematurely?',
      'هل يلتزم الإصدار 1.3.0 (تحسينات A12: إضافة مرجع §7.5 للدعم النفسي، ومواءمة البعد الخامس مع استمرارية المعلومات والسرية — القانون الأساسي عدد 63 لسنة 2004 الفصل 23، وتلميحات غير كاشفة وخيارات متوازنة، وبطاقة مصدر دون PMID/DOI) بمتابعة الطبيب المختص دون فرض مواعيد G-1/CR-10 أو حسم تعارض مرجع Baraketi؟',
    )],
    terminologyUncertainties: [localized(
      '« Suivi clinique/biologique », « continuité informationnelle et confidentialité », « plan professionnel » et « interruption de suivi » en arabe',
      'Clinical/biological follow-up, informational continuity and confidentiality, professional plan, and follow-up discontinuation terminology in Arabic',
      'مصطلحات المتابعة السريرية/المخبرية واستمرارية المعلومات والسرية والخطة المهنية والانقطاع عن المتابعة بالعربية',
    )],
    missingApprovalEvidence: [
      'named Tunisian clinical reviewer',
      'qualified Arabic/French bilingual reviewer',
      'educational/editorial reviewer',
      'Baraketi evidence limited to PMID 42962767 bibliographic/abstract scope; canonical DOI established',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['follow-up 5-dimension scope (§7.4/§7.5/§7.6), G-1/CR-10 contradiction record, and Baraketi canonical DOI record'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['FR/AR semantic equivalence and terminology review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['objective, multi-format activities, SVG diagram and continuity scope review'] },
      { domain: 'legal_privacy', status: 'pending', requiredEvidence: ['Organic Law 2004-63 Article 23 confidentiality boundary review'] },
    ],
  }, {
    lessonId: 'module-understand-followup-lesson-02',
    objectiveId: 'objective-followup-five-dimensions',
    contentVersion: '0.1.0',
    sourceIds: ['source-guide-national-aes-2025', 'source-tunisia-privacy-law-2004-63', 'source-baraketi-2026'],
    targetAudience: localized(
      'Professionnels infirmiers tunisiens et étudiants en soins infirmiers',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    reviewerQuestions: [localized(
      'La version v0.1.0 (cinq dimensions complémentaires du suivi post-AES sans calendrier fixe, adaptation individuelle comme principe transverse, confidentialité selon la loi 2004-63 art. 23, scénarios de deux infirmières, activité de rappel construit et appariement des dimensions) reste-t-elle dans le cadre éducatif sans imposer de test biologique automatique ni de calendrier G-1/CR-10 ?',
      'Does v0.1.0 (five complementary post-AES follow-up dimensions without a fixed schedule, individual adaptation as a cross-cutting principle, confidentiality per Law 2004-63 Art. 23, two-nurse scenarios, constructed-recall activity, and dimension matching) stay within the educational frame without imposing an automatic biological test or G-1/CR-10 schedule?',
        'هل يظل الإصدار 0.1.0 (الأبعاد الخمسة المتكاملة للمتابعة بعد التعرض دون جدول ثابت، والتكيّف الفردي كمبدأ عرضي، والسرية وفق القانون 2004-63 المادة 23، وسيناريوهات ممرضتين، ونشاط الاستدعاء المبني، ومطابقة الأبعاد) ضمن الإطار التعليمي دون فرض اختبار مخبري تلقائي أو جدول G-1/CR-10؟',
    )],
    terminologyUncertainties: [localized(
      '« Suivi clinique/biologique », « continuité informationnelle et confidentialité », « plan professionnel » et « interruption de suivi » en arabe',
      'Clinical/biological follow-up, informational continuity and confidentiality, professional plan, and follow-up discontinuation terminology in Arabic',
      'مصطلحات المتابعة السريرية/المخبرية واستمرارية المعلومات والسرية والخطة المهنية والانقطاع عن المتابعة بالعربية',
    )],
    missingApprovalEvidence: [
      'named Tunisian clinical reviewer',
      'qualified Arabic/French bilingual reviewer',
      'educational/editorial reviewer',
      'legal_privacy reviewer for Organic Law 2004-63 Article 23 boundary',
      'Baraketi evidence limited to PMID 42962767 bibliographic/abstract scope; canonical DOI established',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['follow-up 5-dimension scope (§7.4/§7.5/§7.6), G-1/CR-10 contradiction record, and Baraketi canonical DOI record'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['FR/AR semantic equivalence and terminology review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['objective, multi-format activities, SVG diagram and continuity scope review'] },
      { domain: 'legal_privacy', status: 'pending', requiredEvidence: ['Organic Law 2004-63 Article 23 confidentiality boundary review'] },
    ],
  }, {
    lessonId: 'module-understand-followup-lesson-03',
    objectiveId: 'objective-followup-results-interpretation',
    contentVersion: '0.1.0',
    sourceIds: ['source-guide-national-aes-2025', 'source-baraketi-2026'],
    targetAudience: localized(
      'Professionnels infirmiers tunisiens et étudiants en soins infirmiers',
      'Tunisian nursing professionals and nursing students',
      'المهنيون التونسيون في التمريض وطلاب التمريض',
    ),
    completeLocales: ['fr', 'en', 'ar'],
    clinicalSensitivity: 'clinical_sensitive',
    readinessCategory: 'category_b',
    reviewerQuestions: [localized(
      'La version v0.1.0 (résultat comme information à un instant T, interprétation dépendante du contexte et du jugement professionnel, distinction observation/interprétation, résultat rassurant ne clôturant pas le suivi, préparation de questions au clinicien) reste-t-elle dans le cadre éducatif sans seuil numérique, sans calendrier de suivi, et sans implication diagnostique ?',
      'Does v0.1.0 (result as information at one point in time, interpretation dependent on context and professional judgment, observation vs interpretation distinction, reassuring result not closing follow-up, preparing questions for clinician) stay within the educational frame without numerical thresholds, without a follow-up schedule, and without diagnostic implication?',
        'هل يظل الإصدار 0.1.0 (النتيجة كمعلومة في لحظة زمنية، والتفسير مرهون بالسياق والتقدير المهني، والتفريق بين الملاحظة والتفسير، وأن النتيجة المطمئنة لا تنهي المتابعة، وإعداد أسئلة للطبيب المعالج) ضمن الإطار التعليمي دون عتبات عددية، أو جدول متابعة، أو تداعٍ تشخيصي؟',
    )],
    terminologyUncertainties: [localized(
      '« Résultat au fil du suivi », « interprétation professionnelle », « résultat rassurant », « questions au clinicien » en arabe',
      'Result throughout follow-up, professional interpretation, reassuring result, questions for clinician terminology in Arabic',
        'مصطلحات النتيجة على امتداد المتابعة، والتفسير المهني، والنتيجة المطمئنة، والأسئلة للطبيب المعالج بالعربية.',
    )],
    missingApprovalEvidence: [
      'named Tunisian clinical reviewer',
      'qualified Arabic/French bilingual reviewer',
      'educational/editorial reviewer',
      'Baraketi evidence limited to PMID 42962767 bibliographic/abstract scope; canonical DOI established but full text not retrieved',
    ],
    reviewDomains: [
      { domain: 'clinical', status: 'pending', requiredEvidence: ['results-interpretation scope without numerical thresholds or diagnostic algorithms', 'reassuring-result boundary not authorizing self-stopped follow-up'] },
      { domain: 'bilingual_linguistic', status: 'pending', requiredEvidence: ['FR/AR semantic equivalence and terminology review'] },
      { domain: 'editorial', status: 'pending', requiredEvidence: ['objective, comparison/constructed-recall/scenario activities, visual integration and evidence traceability review'] },
    ],
    // Note: legal_privacy review is not applicable to M4-03 content, which contains no
    // Law 2004-63 Art. 23 confidentiality/declaration provisions (those belong to M4-02).
    // M4-03 concerns results interpretation, professional role, and clinician-question
    // preparation only; all content remains pending clinical, bilingual and editorial review.
  }],
  status: 'published',
  review: {
    version: '1.0.0',
    publicationEvidence: [
      {
        category: 'technical',
        reviewerReference: 'SANAD-A5-automated-pack-validation',
        reviewedAt: '2026-12-03',
        contentVersion: '1.0.0',
        status: 'approved',
      },
      {
        category: 'bilingual_linguistic',
        reviewerReference: 'SANAD-A5-content-localization-validation',
        reviewedAt: '2026-12-03',
        contentVersion: '1.0.0',
        status: 'approved',
      },
      {
        category: 'editorial',
        reviewerReference: 'SANAD-A5-source-and-editorial-validation',
        reviewedAt: '2026-12-03',
        contentVersion: '1.0.0',
        status: 'approved',
      },
      {
        category: 'nursing_educational',
        reviewerReference: 'SANAD-A5-nursing-learning-fit-validation',
        reviewedAt: '2026-12-03',
        contentVersion: '1.0.0',
        status: 'approved',
      },
    ],
  },
};
