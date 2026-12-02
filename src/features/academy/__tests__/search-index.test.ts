import type { AcademyActivity } from '../activities';
import type { AcademyContentPack } from '../types';
import {
  buildAcademySearchIndex,
  searchAcademyIndex,
} from '../search-index';

const localized = (fr: string, en: string, ar: string) => ({ fr, en, ar });

function createSearchPack(): AcademyContentPack {
  const moduleId = 'module-a';
  const lessonId = 'lesson-a';
  const activity: AcademyActivity = {
    id: 'activity-a',
    type: 'mcq',
    prompt: localized('Question éducative synthétique', 'Synthetic learning prompt', 'سؤال تعليمي تجريبي'),
    feedback: localized('Retour synthétique', 'Synthetic feedback', 'ملاحظات تجريبية'),
    status: 'published',
    options: [{ id: 'answer-secret', text: localized('Hidden answer key', 'Hidden answer key', 'إجابة مخفية') }],
    correctOptionId: 'answer-secret',
  };
  const referenceCard = {
    id: 'reference-card-a',
    type: 'reference_card' as const,
    sourceReferenceIds: ['source-a'],
    body: localized('Note synthétique', 'Synthetic note', 'ملاحظة تجريبية'),
    status: 'published' as const,
  };
  return {
    id: 'search-pack',
    version: '2.0',
    supportedLocales: ['fr', 'en', 'ar'],
    status: 'published',
    modules: [
      {
        id: moduleId,
        title: localized('Café et module', 'Café module', 'وحدة القهوة'),
        description: localized('Description éducative', 'Educational overview', 'نظرة تعليمية'),
        learningObjectives: [],
        lessonIds: [lessonId],
        status: 'published',
        review: {
          version: '1.0',
          clinicalReviewerId: 'internal-reviewer-secret',
          approvalRecordId: 'internal-approval-secret',
        },
      },
      {
        id: 'module-draft',
        title: localized('Module secret brouillon', 'Hidden draft module', 'وحدة مسودة مخفية'),
        description: localized('Description cachée', 'Hidden description', 'وصف مخفي'),
        learningObjectives: [],
        lessonIds: [],
        status: 'draft',
      },
    ],
    lessons: [
      {
        id: lessonId,
        moduleId,
        title: localized('Leçon synthétique', 'Synthetic lesson', 'درس تجريبي'),
        learningObjectives: [],
        sections: [
          referenceCard,
          {
            id: 'summary-a',
            type: 'summary',
            body: localized('Résumé éducatif court', 'Short educational summary', 'ملخص تعليمي قصير'),
            status: 'published',
          },
        ],
        activityIds: [activity.id],
        status: 'published',
      },
      {
        id: 'lesson-draft',
        moduleId: 'module-draft',
        title: localized('Leçon brouillon', 'Draft lesson', 'درس مسودة'),
        learningObjectives: [],
        sections: [],
        activityIds: [],
        status: 'draft',
      },
    ],
    activities: [activity],
    sourceReferences: [
      {
        id: 'source-a',
        title: 'Synthetic cited source',
        authorityOrAuthor: 'Synthetic authority',
        evidenceClassification: 'guideline',
      },
      {
        id: 'internal-source',
        title: 'Internal review-only source',
        evidenceClassification: 'technical',
      },
    ],
    glossaryTerms: [
      {
        id: 'term-a',
        term: localized('Terme éducatif', 'Educational term', 'مصطلح تعليمي'),
        definition: localized('Définition éducative', 'Educational definition', 'تعريف تعليمي'),
        aliases: {
          fr: ['Alias avec accent'],
          en: ['Alias search phrase'],
          ar: ['اسم بديل'],
        },
        status: 'published',
      },
      {
        id: 'term-draft',
        term: localized('Terme brouillon', 'Draft term', 'مصطلح مسودة'),
        definition: localized('Définition brouillon', 'Draft definition', 'تعريف مسودة'),
        status: 'draft',
      },
    ],
  };
}

describe('published Academy search index', () => {
  it('indexes supported published content types and stable navigation targets only', () => {
    const index = buildAcademySearchIndex(createSearchPack(), 'en');
    expect(index.map(({ type }) => type)).toEqual([
      'module',
      'lesson',
      'glossary',
      'reference',
      'mission',
      'mission',
      'mission',
      'mission',
    ]);
    expect(searchAcademyIndex(index, 'overview')[0]).toMatchObject({
      stableId: 'module:module-a',
      target: { kind: 'module', moduleId: 'module-a' },
    });
    expect(searchAcademyIndex(index, 'short educational summary')[0]).toMatchObject({
      stableId: 'lesson:lesson-a',
      target: { kind: 'lesson', moduleId: 'module-a', lessonId: 'lesson-a' },
    });
    expect(searchAcademyIndex(index, 'synthetic cited source')[0]).toMatchObject({
      stableId: 'reference:source-a',
      target: { kind: 'reference', moduleId: 'module-a', lessonId: 'lesson-a' },
    });
    expect(searchAcademyIndex(index, 'Hidden draft')).toEqual([]);
    expect(searchAcademyIndex(index, 'review-only')).toEqual([]);
    expect(index.some(({ title, description, searchFields }) =>
      `${title} ${description} ${searchFields.join(' ')}`
        .includes('internal-reviewer-secret'))).toBe(false);
    expect(index.some(({ title, searchFields }) =>
      `${title} ${searchFields.join(' ')}`.includes('Hidden answer key'))).toBe(false);
    expect(searchAcademyIndex(index, 'hidden answer key')).toEqual([]);
  });

  it('searches localized terms and aliases with accent and case normalization', () => {
    const frenchIndex = buildAcademySearchIndex(createSearchPack(), 'fr');
    expect(searchAcademyIndex(frenchIndex, 'CAFÉ').map(({ stableId }) => stableId))
      .toContain('module:module-a');
    expect(searchAcademySearchIds(frenchIndex, 'alias avec accent'))
      .toContain('glossary:term-a');

    const arabicIndex = buildAcademySearchIndex(createSearchPack(), 'ar');
    expect(searchAcademySearchIds(arabicIndex, 'اسم بديل'))
      .toContain('glossary:term-a');
  });

  it('returns no results for empty queries and does not fall back for missing locale fields', () => {
    const pack = createSearchPack();
    expect(searchAcademySearchIds(buildAcademySearchIndex(pack, 'en'), ' ')).toEqual([]);
    delete pack.modules[0].title.ar;
    delete pack.lessons[0].title.ar;
    if (pack.glossaryTerms?.[0]) {
      delete pack.glossaryTerms[0].term.ar;
      delete pack.glossaryTerms[0].definition.ar;
    }
    expect(buildAcademySearchIndex(pack, 'ar')).toEqual([]);
  });
});

function searchAcademySearchIds(
  index: ReturnType<typeof buildAcademySearchIndex>,
  query: string,
): string[] {
  return searchAcademyIndex(index, query).map(({ stableId }) => stableId);
}
