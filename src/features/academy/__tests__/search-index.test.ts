import type { AcademyActivity } from '../activities';
import type { AcademyContentPack } from '../types';
import {
  buildAcademySearchIndex,
  searchAcademyIndex,
} from '../search-index';
import {
  normalizeAcademySearchComparable,
  normalizeAcademySearchText,
} from '../search-utils';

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
        curriculumScope: 'core',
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

  it('normalizes Arabic letter variants, digits and diacritics for substring matching', () => {
    expect(normalizeAcademySearchText('أإآٱ')).toBe('اااا');
    expect(normalizeAcademySearchText('التَّعلُم')).toBe('التعلم');
    expect(normalizeAcademySearchText('مدرسةى')).toBe('مدرسهي');
    expect(normalizeAcademySearchText('قانون ٢٠٢٦')).toBe('قانون 2026');
  });

  it('uses deterministic Arabic normalized search and stable tie-breaking', () => {
    const pack = createSearchPack();
    pack.glossaryTerms = [
      {
        id: 'term-alef',
        status: 'published',
        term: { fr: 'ألف', en: 'Alef', ar: 'ألف' },
        definition: { fr: 'Définition A', en: 'Definition A', ar: 'تعريف ألف' },
      },
      {
        id: 'term-alef-b',
        status: 'published',
        term: { fr: 'إلف', en: 'Alef variant', ar: 'إلف' },
        definition: { fr: 'Définition B', en: 'Definition B', ar: 'تعريف إلف' },
      },
      {
        id: 'term-ta',
        status: 'published',
        term: { fr: 'رسالة', en: 'Message', ar: 'رسالة' },
        definition: { fr: 'Définition رسالة', en: 'Definition', ar: 'تعريف وه' },
      },
    ];
    const index = buildAcademySearchIndex(pack, 'ar');
    const matches = searchAcademyIndex(index, 'ال ١');
    expect(matches).toEqual([]);
    expect(normalizeAcademySearchText('أ/إ/آ/ا')).toBe('ا/ا/ا/ا');
    expect(normalizeAcademySearchText('ة/ه')).toBe('ه/ه');
  });

  it('excludes withdrawn and duplicate content while retaining stable destinations', () => {
    const pack = createSearchPack();
    if (pack.glossaryTerms?.[0]) {
      pack.glossaryTerms[0].status = 'withdrawn';
    }
    pack.lessons.push({
      ...pack.lessons[0],
      id: 'lesson-a',
      title: localized('Leçon synthétique doublon', 'Duplicate synthetic lesson', 'درس تجريبي مكرر'),
    });
    const index = buildAcademySearchIndex(pack, 'fr');
    expect(index.filter(({ stableId }) => stableId === 'glossary:term-a')).toEqual([]);
    expect(index.filter(({ stableId }) => stableId === 'lesson:lesson-a')).toHaveLength(1);
  });

  it('indexes listed supplementary lessons without adding them to core missions', () => {
    const pack = createSearchPack();
    const coreLesson = pack.lessons[0];
    if (!coreLesson) throw new Error('fixture setup failed');
    pack.lessons.push({
      ...coreLesson,
      id: 'lesson-supplementary',
      title: localized('Ressource complémentaire', 'Supplementary resource', 'مورد تكميلي'),
      sections: [],
      activityIds: [],
      curriculumScope: 'supplementary',
    });
    pack.supplementaryLessonIds = ['lesson-supplementary'];

    const index = buildAcademySearchIndex(pack, 'en');
    expect(index.filter(({ type }) => type === 'lesson')
      .map(({ stableId }) => stableId).sort())
      .toEqual(['lesson:lesson-a', 'lesson:lesson-supplementary']);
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

  it('handles French ligatures, apostrophes/hyphens, Arabic bidi isolates, mixed queries, and preserves distinct clinical concepts (A5)', () => {
    expect(normalizeAcademySearchText('Protection de l’œil')).toBe("protection de l'oeil");
    expect(normalizeAcademySearchText('حادث التعرض للدم (\u2066AES\u2069)')).toBe('حادث التعرض للدم (aes)');
    expect(normalizeAcademySearchComparable("L’exposition post-exposition (AES)")).toBe(
      'l exposition post exposition aes',
    );

    const pack = createSearchPack();
    pack.glossaryTerms = [
      {
        id: 'term-peau-lesee',
        status: 'published',
        term: {
          fr: 'Peau lésée et projection dans l’œil',
          en: 'Damaged skin and eye splash',
          ar: 'جلد متضرّر (\u2066AES\u2069)',
        },
        definition: {
          fr: 'Contact sur une peau présentant une lésion ou exposition post-exposition oculaire.',
          en: 'Contact on non-intact skin or post-exposure eye contact.',
          ar: 'تلامس مع جلد متضرّر أو العين.',
        },
        aliases: { fr: ['peau non intacte'], en: ['broken skin'], ar: ['الجلد غير السليم'] },
        abbreviations: { fr: ['AES'], en: ['AES'], ar: ['\u2066AES\u2069'] },
      },
      {
        id: 'term-peau-saine',
        status: 'published',
        term: {
          fr: 'Peau saine',
          en: 'Intact skin',
          ar: 'جلد سليم',
        },
        definition: {
          fr: 'Barrière cutanée intacte sans plaie.',
          en: 'Intact skin barrier without wound.',
          ar: 'جلد صحيح يخلو من أي جرح.',
        },
      },
    ];

    const frIndex = buildAcademySearchIndex(pack, 'fr');
    expect(searchAcademySearchIds(frIndex, 'oeil')).toEqual(['glossary:term-peau-lesee']);
    expect(searchAcademySearchIds(frIndex, 'post exposition')).toEqual(['glossary:term-peau-lesee']);
    expect(searchAcademySearchIds(frIndex, 'peau saine')).toEqual(['glossary:term-peau-saine']);
    expect(searchAcademySearchIds(frIndex, 'peau lesee')).toEqual(['glossary:term-peau-lesee']);

    const arIndex = buildAcademySearchIndex(pack, 'ar');
    expect(searchAcademySearchIds(arIndex, 'AES')).toEqual(['glossary:term-peau-lesee']);
    expect(searchAcademySearchIds(arIndex, 'جلد AES')).toEqual(['glossary:term-peau-lesee']);
    expect(arIndex.find((item) => item.stableId === 'glossary:term-peau-lesee')?.title).toBe(
      'جلد متضرّر (\u2066AES\u2069)',
    );
  });
});

function searchAcademySearchIds(
  index: ReturnType<typeof buildAcademySearchIndex>,
  query: string,
): string[] {
  return searchAcademyIndex(index, query).map(({ stableId }) => stableId);
}
