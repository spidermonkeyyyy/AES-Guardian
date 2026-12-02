import type { AcademyContentPack, AcademyModule, LocalizedText } from './types';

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

const proposedLessonIds = (
  moduleId: string,
  count: number,
): string[] =>
  Array.from({ length: count }, (_, index) =>
    `${moduleId}-lesson-${String(index + 1).padStart(2, '0')}`);

export const ACADEMY_MODULES: AcademyModule[] = [
  {
    id: ACADEMY_MODULE_IDS[0],
    title: localized('Comprendre les AES', 'Understanding blood exposure incidents', 'فهم حوادث التعرض للدم'),
    description: localized('Structure éducative en cours de préparation.', 'Educational structure under preparation.', 'هيكل تعليمي قيد الإعداد.'),
    learningObjectives: [],
    lessonIds: proposedLessonIds(ACADEMY_MODULE_IDS[0], 4),
    plannedLessonIds: proposedLessonIds(ACADEMY_MODULE_IDS[0], 4),
    status: 'draft',
  },
  {
    id: ACADEMY_MODULE_IDS[1],
    title: localized('Réagir immédiatement', 'Respond immediately', 'التصرف فوراً'),
    description: localized('Structure éducative en cours de préparation.', 'Educational structure under preparation.', 'هيكل تعليمي قيد الإعداد.'),
    learningObjectives: [],
    lessonIds: proposedLessonIds(ACADEMY_MODULE_IDS[1], 4),
    plannedLessonIds: proposedLessonIds(ACADEMY_MODULE_IDS[1], 4),
    status: 'draft',
  },
  {
    id: ACADEMY_MODULE_IDS[2],
    title: localized('Consulter sans délai', 'Seek medical consultation promptly', 'طلب الاستشارة الطبية دون تأخير'),
    description: localized('Structure éducative en cours de préparation.', 'Educational structure under preparation.', 'هيكل تعليمي قيد الإعداد.'),
    learningObjectives: [],
    lessonIds: proposedLessonIds(ACADEMY_MODULE_IDS[2], 4),
    plannedLessonIds: proposedLessonIds(ACADEMY_MODULE_IDS[2], 4),
    status: 'draft',
  },
  {
    id: ACADEMY_MODULE_IDS[3],
    title: localized('Comprendre le suivi', 'Understand follow-up', 'فهم المتابعة'),
    description: localized('Structure éducative en cours de préparation.', 'Educational structure under preparation.', 'هيكل تعليمي قيد الإعداد.'),
    learningObjectives: [],
    lessonIds: proposedLessonIds(ACADEMY_MODULE_IDS[3], 4),
    plannedLessonIds: proposedLessonIds(ACADEMY_MODULE_IDS[3], 4),
    status: 'draft',
  },
  {
    id: ACADEMY_MODULE_IDS[4],
    title: localized('Prévenir les AES', 'Prevent blood exposure incidents', 'الوقاية من حوادث التعرض للدم'),
    description: localized('Structure éducative en cours de préparation.', 'Educational structure under preparation.', 'هيكل تعليمي قيد الإعداد.'),
    learningObjectives: [],
    lessonIds: proposedLessonIds(ACADEMY_MODULE_IDS[4], 3),
    plannedLessonIds: proposedLessonIds(ACADEMY_MODULE_IDS[4], 3),
    status: 'draft',
  },
];

export const BUNDLED_ACADEMY_CONTENT: AcademyContentPack = {
  id: 'sanad-academy',
  version: '0.1.0-draft',
  supportedLocales: ['fr', 'en', 'ar'],
  modules: ACADEMY_MODULES,
  lessons: [],
  activities: [],
  status: 'draft',
};
