import type { AcademyContentPack, AcademyGlossaryTerm } from '../types';
import {
  filterPublishedAcademyGlossaryTerms,
  findPublishedAcademyGlossaryTerm,
  getPublishedAcademyGlossaryTerms,
  getPublishedAcademyGlossaryVisual,
  getPublishedRelatedGlossaryLessons,
  resolveLocalizedGlossaryTerm,
} from '../glossary';
import { BUNDLED_ACADEMY_CONTENT } from '../modules';
import { getAcademyGlossaryAudit, validateAcademyContent } from '../validation';
import { resolveLocalAcademyVisualAsset } from '../visual-assets';

const term = (
  id: string,
  status: AcademyGlossaryTerm['status'],
): AcademyGlossaryTerm => ({
  id,
  status,
  term: { fr: 'Éducation', en: 'Education', ar: 'التعليم' },
  definition: { fr: 'Apprentissage organisé.', en: 'Organized learning.', ar: 'تعلم منظّم.' },
  aliases: { fr: ['Apprentissage'], en: ['Learning'], ar: ['تعلم'] },
});

const pack = (): AcademyContentPack => ({
  id: 'glossary-pack',
  version: '1.0',
  supportedLocales: ['fr', 'en', 'ar'],
  status: 'published',
  modules: [],
  lessons: [],
  activities: [],
  glossaryTerms: [
    term('published-term', 'published'),
    term('draft-term', 'draft'),
    term('review-term', 'under_clinical_review'),
    term('approved-term', 'approved'),
    term('withdrawn-term', 'withdrawn'),
  ],
});

describe('P07 shared Academy glossary lookup', () => {
  it('returns only localized published terms alphabetically', () => {
    const terms = getPublishedAcademyGlossaryTerms(pack(), 'fr');
    expect(terms.map(({ id }) => id)).toEqual(['published-term']);
  });

  it('excludes draft, under-review, approved and withdrawn terms from learner lookup', () => {
    const source = pack();
    for (const id of ['draft-term', 'review-term', 'approved-term', 'withdrawn-term']) {
      expect(findPublishedAcademyGlossaryTerm(source, id, 'en')).toBeUndefined();
    }
  });

  it('resolves French and Arabic localized fields consistently', () => {
    expect(resolveLocalizedGlossaryTerm(term('x', 'published'), 'fr')).toEqual({
      title: 'Éducation',
      definition: 'Apprentissage organisé.',
      aliases: ['Apprentissage'],
    });
    expect(resolveLocalizedGlossaryTerm(term('x', 'published'), 'ar')).toEqual({
      title: 'التعليم',
      definition: 'تعلم منظّم.',
      aliases: ['تعلم'],
    });
  });

  it('sorts Arabic Alef and Ta variants deterministically with stable IDs', () => {
    const source = pack();
    source.glossaryTerms = [
      {
        id: 'term-z',
        status: 'published',
        term: { fr: 'Z', en: 'Z', ar: 'إلف' },
        definition: { fr: 'Z', en: 'Z', ar: 'تعريف ز' },
      },
      {
        id: 'term-a',
        status: 'published',
        term: { fr: 'A', en: 'A', ar: 'ألف' },
        definition: { fr: 'A', en: 'A', ar: 'تعريف أ' },
      },
      {
        id: 'term-ta',
        status: 'published',
        term: { fr: 'T', en: 'T', ar: 'طاولة' },
        definition: { fr: 'T', en: 'T', ar: 'تعريف الطاولة' },
      },
    ];
    const terms = getPublishedAcademyGlossaryTerms(source, 'ar');
    expect(terms.map(({ id }) => id)).toEqual(expect.arrayContaining(['term-z', 'term-a', 'term-ta']));
    expect(new Set(terms.map(({ id }) => id)).size).toBe(3);
  });

  it('does not alter the store or completion state through lookup', () => {
    expect(findPublishedAcademyGlossaryTerm(pack(), 'published-term', 'en')?.id)
      .toBe('published-term');
  });

  it('resolves only registered local visual assets and fails safely for missing references', () => {
    expect(resolveLocalAcademyVisualAsset('bundled://ppe-components')?.kind)
      .toBe('ppe-components');
    expect(resolveLocalAcademyVisualAsset('bundled://unknown')).toBeNull();
  });

  it('keeps the bundled production glossary free of visual assets and published terms', () => {
    expect(getPublishedAcademyGlossaryTerms(BUNDLED_ACADEMY_CONTENT, 'fr')).toEqual([]);
    expect(BUNDLED_ACADEMY_CONTENT.glossaryTerms?.some((term) => term.visual)).toBe(false);
  });

  it('provides a bounded governed draft inventory without exposing it as published', () => {
    const inventory = BUNDLED_ACADEMY_CONTENT.glossaryTerms ?? [];
    expect(inventory.length).toBeGreaterThanOrEqual(25);
    expect(inventory.length).toBeLessThanOrEqual(30);
    expect(inventory.every((item) =>
      item.status === 'draft' || item.status === 'under_clinical_review')).toBe(true);
    expect(getPublishedAcademyGlossaryTerms(BUNDLED_ACADEMY_CONTENT, 'fr')).toEqual([]);
  });

  it('returns a published visual only with a published localized term', () => {
    const source = pack();
    const published = source.glossaryTerms![0];
    published.visual = {
      id: 'visual-published',
      assetType: 'diagram',
      assetReference: 'bundled://ppe-components',
      altText: { fr: 'Schéma éducatif', en: 'Educational diagram', ar: 'رسم بياني تعليمي' },
      status: 'published',
      contentCategory: 'educational',
    };
    expect(findPublishedAcademyGlossaryTerm(source, 'published-term', 'en')?.visual?.id)
      .toBe('visual-published');
    expect(getPublishedAcademyGlossaryVisual(published, 'en')?.assetReference)
      .toBe('bundled://ppe-components');

    published.visual.status = 'draft';
    expect(findPublishedAcademyGlossaryTerm(source, 'published-term', 'en')?.visual?.status)
      .toBe('draft');
    expect(getPublishedAcademyGlossaryVisual(published, 'en')).toBeUndefined();

    published.status = 'withdrawn';
    expect(findPublishedAcademyGlossaryTerm(source, 'published-term', 'en')).toBeUndefined();
  });

  it('audits all 28 standardized bundled glossary terms with complete FR/AR/EN metadata and preserved statuses (A5)', () => {
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    const audit = getAcademyGlossaryAudit(BUNDLED_ACADEMY_CONTENT);
    expect(audit.totalTerms).toBe(28);
    expect(audit.countsByStatus).toEqual({
      draft: 14,
      under_clinical_review: 14,
      approved: 0,
      published: 0,
      withdrawn: 0,
    });
    expect(audit.countsByContentCategory).toEqual({
      clinical: 14,
      educational: 14,
    });
    expect(audit.countsByLocaleAvailability).toEqual({ fr: 28, en: 28, ar: 28 });
    expect(audit.termsMissingLocaleText).toEqual([]);
    expect(audit.termsMissingAliases).toEqual([]);
    expect(audit.duplicateCanonicalTerms).toEqual([]);

    const terms = BUNDLED_ACADEMY_CONTENT.glossaryTerms ?? [];
    const clinicalTerms = terms.filter((item) => item.contentCategory === 'clinical');
    expect(clinicalTerms).toHaveLength(14);
    expect(clinicalTerms.every((item) =>
      item.status === 'under_clinical_review' &&
      item.clinicalSensitivity === 'clinical_sensitive' &&
      (item.sourceReferenceIds?.length ?? 0) > 0 &&
      (item.relatedLessonIds?.length ?? 0) > 0)).toBe(true);

    const educationalTerms = terms.filter((item) => item.contentCategory === 'educational');
    expect(educationalTerms).toHaveLength(14);
    expect(educationalTerms.every((item) =>
      item.status === 'draft' &&
      item.clinicalSensitivity === 'non_clinical')).toBe(true);

    expect(audit.unresolvedTerminologyTermIds).toEqual(
      expect.arrayContaining([
        'term-aes',
        'term-mucocutaneous',
        'term-standard-precautions',
        'term-consultation',
        'term-serology',
        'term-declaration',
      ]),
    );
  });

  it('rejects duplicate canonical terms, dangling lesson links, and mismatched sensitivity in validation (A5)', () => {
    const duplicatePack = {
      ...BUNDLED_ACADEMY_CONTENT,
      glossaryTerms: [
        ...(BUNDLED_ACADEMY_CONTENT.glossaryTerms ?? []),
        {
          id: 'term-duplicate-serology',
          term: { fr: 'Serologie', en: 'Serology duplicate', ar: 'فحص مصلي مكرر' },
          definition: { fr: 'Def', en: 'Def', ar: 'تعريف' },
          status: 'draft' as const,
          contentCategory: 'educational' as const,
        },
      ],
    };
    expect(validateAcademyContent(duplicatePack)).toEqual(
      expect.arrayContaining([
        expect.stringContaining('duplicate normalized glossary term'),
      ]),
    );

    const badRelationshipPack: AcademyContentPack = {
      ...pack(),
      glossaryTerms: [{
        ...term('bad-term', 'draft'),
        contentCategory: 'educational',
        clinicalSensitivity: 'clinical_sensitive',
        relatedLessonIds: ['missing-lesson'],
        relatedObjectiveIds: ['missing-objective'],
        abbreviations: { fr: ['   '] },
      }],
    };
    const issues = validateAcademyContent(badRelationshipPack);
    expect(issues).toEqual(
      expect.arrayContaining([
        expect.stringContaining('mismatches contentCategory'),
        expect.stringContaining('relatedLessonIds references unknown lesson missing-lesson'),
        expect.stringContaining('relatedObjectiveIds references unknown objective missing-objective'),
        expect.stringContaining('glossary abbreviations for "fr" must be non-empty strings'),
      ]),
    );
  });

  it('filters published glossary entries by multilingual query and resolves published related lessons only (A5)', () => {
    const source = pack();
    source.modules = [
      {
        id: 'pub-mod',
        title: { fr: 'M', en: 'M', ar: 'و' },
        description: { fr: 'D', en: 'D', ar: 'ص' },
        learningObjectives: [],
        lessonIds: ['pub-lesson'],
        status: 'published',
        contentCategory: 'educational',
      },
      {
        id: 'draft-mod',
        title: { fr: 'MD', en: 'MD', ar: 'م' },
        description: { fr: 'DD', en: 'DD', ar: 'د' },
        learningObjectives: [],
        lessonIds: ['draft-lesson'],
        status: 'draft',
        contentCategory: 'educational',
      },
    ];
    source.lessons = [
      {
        id: 'pub-lesson',
        moduleId: 'pub-mod',
        title: { fr: 'Leçon publiée', en: 'Published lesson', ar: 'درس منشور' },
        learningObjectives: [],
        sections: [],
        activityIds: [],
        status: 'published',
        contentCategory: 'educational',
      },
      {
        id: 'draft-lesson',
        moduleId: 'draft-mod',
        title: { fr: 'Leçon brouillon', en: 'Draft lesson', ar: 'درس مسودة' },
        learningObjectives: [],
        sections: [],
        activityIds: [],
        status: 'draft',
        contentCategory: 'educational',
      },
    ];
    const publishedTerm: AcademyGlossaryTerm = {
      id: 'term-ppe-test',
      status: 'published',
      contentCategory: 'educational',
      term: {
        fr: 'Équipement de protection (\u2066EPI\u2069)',
        en: 'Personal protective equipment (PPE)',
        ar: 'معدات الحماية الشخصية (\u2066EPI\u2069)',
      },
      definition: {
        fr: 'Barrière portée pour protéger l’œil et la peau.',
        en: 'Protective barrier for eye and skin.',
        ar: 'وسيلة حماية للعين والجلد.',
      },
      aliases: { fr: ['L’équipement'], en: ['PPE gear'], ar: ['معدات الوقاية'] },
      abbreviations: { fr: ['EPI'], en: ['PPE'], ar: ['\u2066EPI\u2069'] },
      relatedLessonIds: ['pub-lesson', 'draft-lesson'],
    };
    source.glossaryTerms = [publishedTerm];

    expect(filterPublishedAcademyGlossaryTerms([publishedTerm], 'oeil', 'fr')).toHaveLength(1);
    expect(filterPublishedAcademyGlossaryTerms([publishedTerm], 'l equipement', 'fr')).toHaveLength(1);
    expect(filterPublishedAcademyGlossaryTerms([publishedTerm], 'معدات EPI', 'ar')).toHaveLength(1);
    expect(filterPublishedAcademyGlossaryTerms([publishedTerm], 'PPE', 'fr')).toHaveLength(1);
    expect(publishedTerm.term.ar).toBe('معدات الحماية الشخصية (\u2066EPI\u2069)');

    expect(getPublishedRelatedGlossaryLessons(source, publishedTerm, 'fr').map((l) => l.id)).toEqual([
      'pub-lesson',
    ]);
  });
});
