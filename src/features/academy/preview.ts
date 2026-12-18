import type {
  AcademyContentPack,
  PublicationReviewEvidence,
  ReviewEvidenceCategory,
} from './types';

const evidence = (
  version: string,
  categories: ReviewEvidenceCategory[],
): PublicationReviewEvidence[] =>
  categories.map((category) => ({
    category,
    reviewerReference: `SANAD-A4-SYNTHETIC-${category.toUpperCase()}`,
    reviewedAt: '2026-12-03',
    contentVersion: version,
    status: 'approved',
  }));

const educationalEvidence = (version: string) => evidence(version, [
  'technical',
  'bilingual_linguistic',
  'editorial',
  'nursing_educational',
]);

const localized = (fr: string, en: string, ar: string) => ({ fr, en, ar });

export const PREVIEW_ACADEMY_CONTENT: AcademyContentPack = {
  id: 'sanad-academy-preview',
  version: 'preview-1',
  supportedLocales: ['fr', 'en', 'ar'],
  status: 'published',
  review: {
    version: 'preview-1',
    publicationEvidence: evidence('preview-1', ['technical']),
  },
  modules: [{
    id: 'preview-module-learning',
    title: localized('Apprendre avec méthode', 'Learn with intention', 'التعلّم بمنهجية'),
    description: localized(
      'Un parcours synthétique pour tester la présentation, les exercices et la révision.',
      'A synthetic journey for testing presentation, exercises and revision.',
      'مسار تركيبي لاختبار العرض والتمارين والمراجعة.',
    ),
    learningObjectives: [],
    objectiveIds: [
      'preview-objective-identify',
      'preview-objective-retrieve',
      'preview-objective-spaced-review',
    ],
    lessonIds: [
      'preview-lesson-identify',
      'preview-lesson-retrieve',
      'preview-lesson-spaced-review',
    ],
    plannedLessonIds: [],
    estimatedMinutes: 9,
    status: 'published',
    contentCategory: 'educational',
    review: {
      version: 'preview-1',
      publicationEvidence: educationalEvidence('preview-1'),
    },
  }],
  objectives: [
    {
      id: 'preview-objective-identify',
      moduleId: 'preview-module-learning',
      lessonId: 'preview-lesson-identify',
      statement: localized(
        'Identifier précisément une difficulté d’apprentissage.',
        'Identify a learning difficulty precisely.',
        'تحديد صعوبة التعلّم بدقة.',
      ),
      cognitiveLevel: 'understand',
      prerequisiteObjectiveIds: [],
      assessmentActivityIds: ['preview-activity-identify'],
      tags: ['learning-method', 'diagnosis'],
      institutionSpecific: false,
      status: 'published',
      contentCategory: 'educational',
      review: {
        version: 'preview-1',
        publicationEvidence: educationalEvidence('preview-1'),
      },
    },
    {
      id: 'preview-objective-retrieve',
      moduleId: 'preview-module-learning',
      lessonId: 'preview-lesson-retrieve',
      statement: localized(
        'Rappeler une idée clé sans relire immédiatement.',
        'Recall a key idea without rereading immediately.',
        'استدعاء فكرة رئيسية دون إعادة القراءة فوراً.',
      ),
      cognitiveLevel: 'remember',
      prerequisiteObjectiveIds: ['preview-objective-identify'],
      assessmentActivityIds: ['preview-activity-retrieve'],
      tags: ['retrieval', 'recall'],
      institutionSpecific: false,
      status: 'published',
      contentCategory: 'educational',
      review: {
        version: 'preview-1',
        publicationEvidence: educationalEvidence('preview-1'),
      },
    },
    {
      id: 'preview-objective-spaced-review',
      moduleId: 'preview-module-learning',
      lessonId: 'preview-lesson-spaced-review',
      statement: localized(
        'Planifier une révision courte et espacée.',
        'Plan a short, spaced review.',
        'التخطيط لمراجعة قصيرة وموزعة عبر الزمن.',
      ),
      cognitiveLevel: 'apply',
      prerequisiteObjectiveIds: ['preview-objective-retrieve'],
      assessmentActivityIds: ['preview-activity-spaced-review'],
      tags: ['learning-method', 'revision'],
      institutionSpecific: false,
      status: 'published',
      contentCategory: 'educational',
      review: {
        version: 'preview-1',
        publicationEvidence: educationalEvidence('preview-1'),
      },
    },
  ],
  lessons: [
    {
      id: 'preview-lesson-identify',
      moduleId: 'preview-module-learning',
      title: localized('Identifier une difficulté', 'Identify a difficulty', 'تحديد الصعوبة'),
      learningObjectives: [],
      objectiveIds: ['preview-objective-identify'],
      activityIds: ['preview-activity-identify'],
      glossaryTermIds: [],
      estimatedMinutes: 3,
      status: 'published',
      contentCategory: 'educational',
      review: {
        version: 'preview-1',
        publicationEvidence: educationalEvidence('preview-1'),
      },
      sections: [
        {
          id: 'preview-section-identify-objective',
          type: 'learning_objective',
          objectiveId: 'preview-objective-identify',
          status: 'published',
          contentCategory: 'educational',
          review: {
            version: 'preview-1',
            publicationEvidence: educationalEvidence('preview-1'),
          },
        },
        {
          id: 'preview-section-identify-example',
          type: 'explanatory_text',
          title: localized('Une difficulté précise', 'A precise difficulty', 'صعوبة دقيقة'),
          body: localized(
            'Une difficulté est plus utile lorsqu’elle peut être formulée en une seule compétence précise.',
            'A difficulty is more useful when it can be expressed as one precise skill.',
            'تكون الصعوبة أكثر فائدة عندما يمكن التعبير عنها في مهارة دقيقة واحدة.',
          ),
          status: 'published',
          contentCategory: 'educational',
          review: {
            version: 'preview-1',
            publicationEvidence: educationalEvidence('preview-1'),
          },
        },
      ],
    },
    {
      id: 'preview-lesson-retrieve',
      moduleId: 'preview-module-learning',
      title: localized('Rappeler avant de relire', 'Retrieve before rereading', 'استدعِ قبل إعادة القراءة'),
      learningObjectives: [],
      objectiveIds: ['preview-objective-retrieve'],
      activityIds: ['preview-activity-retrieve'],
      glossaryTermIds: [],
      estimatedMinutes: 3,
      status: 'published',
      contentCategory: 'educational',
      review: {
        version: 'preview-1',
        publicationEvidence: educationalEvidence('preview-1'),
      },
      sections: [
        {
          id: 'preview-section-retrieve-objective',
          type: 'learning_objective',
          objectiveId: 'preview-objective-retrieve',
          status: 'published',
          contentCategory: 'educational',
          review: {
            version: 'preview-1',
            publicationEvidence: educationalEvidence('preview-1'),
          },
        },
        {
          id: 'preview-section-retrieve-example',
          type: 'explanatory_text',
          title: localized('Une récupération active', 'An active recall', 'استدعاء نشط'),
          body: localized(
            'Fermez brièvement le support, formulez une idée de mémoire, puis vérifiez.',
            'Briefly close the resource, state an idea from memory, then check.',
            'أغلق المورد لفترة قصيرة، وعبّر عن فكرة من الذاكرة، ثم تحقّق.',
          ),
          status: 'published',
          contentCategory: 'educational',
          review: {
            version: 'preview-1',
            publicationEvidence: educationalEvidence('preview-1'),
          },
        },
        {
          id: 'preview-section-retrieve-diagram',
          type: 'image',
          assetReference: 'bundled://educational/active-retrieval-cycle',
          altText: localized(
            'Schéma en trois étapes de la récupération active : se rappeler, vérifier, ajuster.',
            'Three-step diagram of active retrieval: recall, check, and refine.',
            'مخطط من ثلاث خطوات للاستدعاء النشط: التذكّر ثم التحقّق ثم التصحيح.',
          ),
          caption: localized(
            'Schéma pédagogique synthétique : se rappeler avant de relire.',
            'Synthetic learning diagram: recall before rereading.',
            'رسم تعليمي تركيبي: استدعِ الفكرة قبل إعادة القراءة.',
          ),
          status: 'published',
          contentCategory: 'educational',
          review: {
            version: 'preview-1',
            publicationEvidence: educationalEvidence('preview-1'),
          },
        },
      ],
    },
    {
      id: 'preview-lesson-spaced-review',
      moduleId: 'preview-module-learning',
      title: localized('Espacer une révision', 'Space a review', 'توزيع المراجعة عبر الزمن'),
      learningObjectives: [],
      objectiveIds: ['preview-objective-spaced-review'],
      activityIds: ['preview-activity-spaced-review'],
      glossaryTermIds: [],
      estimatedMinutes: 3,
      status: 'published',
      contentCategory: 'educational',
      review: {
        version: 'preview-1',
        publicationEvidence: educationalEvidence('preview-1'),
      },
      sections: [
        {
          id: 'preview-section-spaced-objective',
          type: 'learning_objective',
          objectiveId: 'preview-objective-spaced-review',
          status: 'published',
          contentCategory: 'educational',
          review: {
            version: 'preview-1',
            publicationEvidence: educationalEvidence('preview-1'),
          },
        },
        {
          id: 'preview-section-spaced-example',
          type: 'explanatory_text',
          title: localized('Un rappel simple', 'A simple cue', 'تذكير بسيط'),
          body: localized(
            'Après une difficulté, une révision courte peut être reprise après un intervalle progressif.',
            'After a difficulty, a short review can be repeated after a progressively longer interval.',
            'بعد صعوبة، يمكن تكرار مراجعة قصيرة بعد فواصل زمنية متزايدة.',
          ),
          status: 'published',
          contentCategory: 'educational',
          review: {
            version: 'preview-1',
            publicationEvidence: educationalEvidence('preview-1'),
          },
        },
      ],
    },
  ],
  activities: [
    {
      id: 'preview-activity-identify',
      type: 'true_false',
      prompt: localized(
        'Une difficulté précise est plus facile à réviser qu’une impression générale.',
        'A precise difficulty is easier to review than a general impression.',
        'الصعوبة المحددة أسهل للمراجعة من الانطباع العام.',
      ),
      instructions: localized('Choisissez vrai ou faux.', 'Choose true or false.', 'اختر صحيحاً أو خطأ.'),
      feedback: localized(
        'Une difficulté identifiable peut devenir un objectif de révision précis.',
        'An identifiable difficulty can become a precise revision objective.',
        'يمكن أن تصبح الصعوبة القابلة للتحديد هدفاً دقيقاً للمراجعة.',
      ),
      trueLabel: localized('Vrai', 'True', 'صحيح'),
      falseLabel: localized('Faux', 'False', 'خطأ'),
      correctAnswer: true,
      retryPolicy: { allowRetry: true },
      objectiveIds: ['preview-objective-identify'],
      status: 'published',
      contentCategory: 'educational',
      review: {
        version: 'preview-1',
        publicationEvidence: educationalEvidence('preview-1'),
      },
    },
    {
      id: 'preview-activity-retrieve',
      type: 'mcq',
      prompt: localized(
        'Quelle habitude favorise la récupération active?',
        'Which habit supports active retrieval?',
        'أي عادة تدعم الاستدعاء النشط؟',
      ),
      instructions: localized('Choisissez une réponse.', 'Choose one answer.', 'اختر إجابة واحدة.'),
      feedback: localized(
        'Essayer de rappeler avant de vérifier favorise une récupération active.',
        'Trying to recall before checking supports active retrieval.',
        'محاولة الاستدعاء قبل التحقق تدعم الاستدعاء النشط.',
      ),
      options: [
        { id: 'a', text: localized('Relire plusieurs fois sans se tester', 'Reread repeatedly without testing', 'إعادة القراءة عدة مرات دون اختبار الذات') },
        { id: 'b', text: localized('Formuler une réponse de mémoire puis vérifier', 'State an answer from memory, then check', 'صياغة جواب من الذاكرة ثم التحقق') },
      ],
      correctOptionId: 'b',
      optionFeedback: [],
      retryPolicy: { allowRetry: true },
      objectiveIds: ['preview-objective-retrieve'],
      status: 'published',
      contentCategory: 'educational',
      review: {
        version: 'preview-1',
        publicationEvidence: educationalEvidence('preview-1'),
      },
    },
    {
      id: 'preview-activity-spaced-review',
      type: 'mcq',
      prompt: localized(
        'Quel choix décrit une révision utile?',
        'Which choice describes useful review?',
        'أي اختيار يصف مراجعة مفيدة؟',
      ),
      instructions: localized('Choisissez une seule réponse.', 'Choose one answer.', 'اختر إجابة واحدة.'),
      feedback: localized(
        'Une courte révision ciblée est plus facile à planifier et à répéter.',
        'A short, targeted review is easier to plan and repeat.',
        'المراجعة القصيرة والمركّزة أسهل في التخطيط والتكرار.',
      ),
      options: [
        { id: 'a', text: localized('Relire toute la matière sans objectif précis', 'Reread everything without a precise objective', 'إعادة قراءة كل المحتوى دون هدف محدد') },
        { id: 'b', text: localized('Identifier une difficulté et refaire un exercice ciblé', 'Identify a difficulty and retry a targeted exercise', 'تحديد صعوبة وإعادة تمرين مركّز') },
      ],
      correctOptionId: 'b',
      optionFeedback: [
        {
          optionId: 'a',
          explanation: localized('Cette stratégie est moins ciblée.', 'This strategy is less targeted.', 'هذه الاستراتيجية أقل تركيزاً.'),
        },
        {
          optionId: 'b',
          explanation: localized('Une difficulté identifiée permet une révision mesurable.', 'An identified difficulty enables measurable review.', 'تسمح الصعوبة المحددة بمراجعة قابلة للقياس.'),
        },
      ],
      retryPolicy: { allowRetry: true },
      objectiveIds: ['preview-objective-spaced-review'],
      status: 'published',
      contentCategory: 'educational',
      review: {
        version: 'preview-1',
        publicationEvidence: educationalEvidence('preview-1'),
      },
    },
  ],
  glossaryTerms: [],
  sourceReferences: [],
};
