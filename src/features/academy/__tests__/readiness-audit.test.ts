import {
  ACADEMY_19_CORE_SLOT_READINESS_RECORDS,
  BUNDLED_ACADEMY_CONTENT,
  CANONICAL_BLOCKER_CROSSWALK,
  CLINICAL_BLOCKED_ITEMS_REGISTER,
  META_GLOSSARY_TERM_DISPOSITIONS,
  MISSING_CLINICAL_GLOSSARY_SLOTS,
  NON_CLINICAL_CONTENT_READINESS_REGISTER,
  NON_REGISTER_GOVERNANCE_AND_SIBLING_IDENTIFIERS,
  PLANNED_CORE_SLOT_READINESS_RECORDS,
  VISUAL_ACTIVITY_ORPHAN_REGISTER,
  filterActiveAcademyContent,
  getAcademyGlossaryAudit,
  getAcademyReadinessAudit,
  getAcademySourceRegistryAudit,
  getCanonicalBlockerCrosswalk,
  getPublishedAcademyGlossaryTerms,
  isValidHttpsUrl,
  loadBundledAcademy,
  validateAcademyContent,
  validateAcademyReadinessRegisters,
} from '..';
import { t } from '../../../localization';
import { ROUTE_ACCESS_INVENTORY } from '../../../navigation/academy-access';

describe('SANAD A6 non-clinical readiness & structural preparation', () => {
  it('validates readiness registers against live BUNDLED_ACADEMY_CONTENT with zero issues', () => {
    expect(validateAcademyContent(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    expect(validateAcademyReadinessRegisters(BUNDLED_ACADEMY_CONTENT)).toEqual([]);

    const audit = getAcademyReadinessAudit(BUNDLED_ACADEMY_CONTENT);
    expect(audit.validationIssueCount).toBe(0);
    expect(audit.educationalContentCount).toBe(43);
    expect(audit.coveredEducationalIds).toHaveLength(43);
    expect(audit.missingEducationalFromRegisterIds).toEqual([]);
    expect(audit.extraRegisterEducationalIds).toEqual([]);
    expect(audit.dispositionCounts).toEqual({
      ready_for_editorial_review: 19,
      needs_bilingual_review: 3,
      needs_source_verification: 0,
      needs_revision: 3,
      blocked: 0,
      withdrawal_candidate: 18,
    });
  });

  it('audits all ten educational metadata terms without deleting or modifying them', () => {
    const audit = getAcademyReadinessAudit(BUNDLED_ACADEMY_CONTENT);
    expect(audit.metaGlossaryTermIds).toHaveLength(10);
    expect(META_GLOSSARY_TERM_DISPOSITIONS).toHaveLength(10);
    expect(audit.metaGlossaryDispositionsCount).toBe(10);

    const retrievalDisposition = META_GLOSSARY_TERM_DISPOSITIONS.find(
      (item) => item.termId === 'term-retrieval',
    );
    expect(retrievalDisposition?.recommendedOption).toBe('retain');
    expect(retrievalDisposition?.readinessDisposition).toBe('ready_for_editorial_review');

    const withdrawalMetaIds = META_GLOSSARY_TERM_DISPOSITIONS
      .filter((item) => item.readinessDisposition === 'withdrawal_candidate')
      .map((item) => item.termId);
    expect(withdrawalMetaIds).toHaveLength(9);

    const glossaryIds = new Set((BUNDLED_ACADEMY_CONTENT.glossaryTerms ?? []).map((tItem) => tItem.id));
    for (const entry of META_GLOSSARY_TERM_DISPOSITIONS) {
      expect(glossaryIds.has(entry.termId)).toBe(true);
    }
  });

  it('tracks clinical blockers, 17 missing glossary slots without inserting definitions, and 7 core slots', () => {
    const audit = getAcademyReadinessAudit(BUNDLED_ACADEMY_CONTENT);

    expect(CLINICAL_BLOCKED_ITEMS_REGISTER.map((item) => item.blockerId)).toEqual(
      expect.arrayContaining([
        'CR-Q07',
        'C-1',
        'CR-Q02',
        'CR-21 / CR-Q08',
        'G-1 / CR-10 & G-2',
        'H-1',
        'M2-AR-SEMANTIC',
        'PEAU-SAINE-LESEE',
        'TN-OCC-ROLE-TERMINOLOGY',
        'BARAKETI-DOI-CONFLICT',
      ]),
    );

    expect(MISSING_CLINICAL_GLOSSARY_SLOTS).toHaveLength(17);
    expect(audit.missingClinicalGlossaryIdsPresentInPack).toEqual([]);
    const occupationalPhysicianSlot = MISSING_CLINICAL_GLOSSARY_SLOTS.find(
      (slot) => slot.proposedTermId === 'term-occupational-physician',
    );
    expect(occupationalPhysicianSlot?.uncontroversialCandidateLabels.ar).toBeUndefined();
    expect(occupationalPhysicianSlot?.unresolvedLabelQuestions).toContain('CR-Q07');

    expect(PLANNED_CORE_SLOT_READINESS_RECORDS).toHaveLength(7);
    expect(audit.plannedLessonSlotIdsInPack).toEqual([
      'module-react-immediately-lesson-03',
      'module-consult-promptly-lesson-02',
      'module-consult-promptly-lesson-03',
      'module-consult-promptly-lesson-04',
      'module-understand-followup-lesson-02',
      'module-understand-followup-lesson-03',
      'module-understand-followup-lesson-04',
    ]);
    expect(audit.missingPlannedSlotReadinessIds).toEqual([]);
    for (const slot of PLANNED_CORE_SLOT_READINESS_RECORDS) {
      expect(slot.readinessDisposition).toBe('blocked');
      expect(BUNDLED_ACADEMY_CONTENT.lessons.some((lesson) => lesson.id === slot.slotId)).toBe(false);
    }
  });

  it('confirms M1 clinical-boundary alignment while preserving M2 Arabic semantic defect notice without premature auto-publish', () => {
    const audit = getAcademyReadinessAudit(BUNDLED_ACADEMY_CONTENT);

    expect(audit.m1BoundaryMismatches).toEqual([]);
    expect(
      NON_CLINICAL_CONTENT_READINESS_REGISTER.some((entry) =>
        entry.contentId.includes('aes-definition') ||
        entry.contentId.includes('aes-routes') ||
        entry.contentId.includes('aes-fluids')),
    ).toBe(false);

    expect(audit.m2ArabicDefect.lessonId).toBe('lesson-immediate-response-boundary');
    expect(audit.m2ArabicDefect.sectionId).toBe('lesson-immediate-response-boundary-explanation');
    expect(audit.m2ArabicDefect.lifecycleStatus).toBe('draft');
    expect(audit.m2ArabicDefect.defectDetected).toBe(true);
    expect(audit.m2ArabicDefect.observedArabicPhrase).toBe('هذه المتابعة');
    expect(audit.m2ArabicDefect.unappliedCandidateRecordedInReviewPackage).toBe(true);
  });

  it('preserves publication boundaries, A1/A2/A4/A5 guarantees, and separate Help Glossary strings', () => {
    const audit = getAcademyReadinessAudit(BUNDLED_ACADEMY_CONTENT);

    expect(audit.publishedOnlyBoundaryIntact).toBe(true);
    expect(audit.publishedLessonIds).toEqual([]);
    expect(audit.publishedGlossaryIds).toEqual([]);
    expect(BUNDLED_ACADEMY_CONTENT.lessons.some((lesson) =>
      lesson.status === 'published' || lesson.sections.some((section) => section.status === 'published'))).toBe(false);
    expect(BUNDLED_ACADEMY_CONTENT.activities.some((activity) => activity.status === 'published')).toBe(false);
    expect((BUNDLED_ACADEMY_CONTENT.objectives ?? []).some((objective) => objective.status === 'published')).toBe(false);
    expect(audit.lifecycleSummary.modulesByStatus).toEqual({
      draft: 5,
      under_clinical_review: 0,
      approved: 0,
      published: 0,
      withdrawn: 0,
    });
    expect(audit.lifecycleSummary.lessonsByStatus).toEqual({
      draft: 15,
      under_clinical_review: 5,
      approved: 0,
      published: 0,
      withdrawn: 0,
    });
    expect(audit.lifecycleSummary.glossaryByStatus).toEqual({
      draft: 14,
      under_clinical_review: 14,
      approved: 0,
      published: 0,
      withdrawn: 0,
    });
    expect(audit.lifecycleSummary.animationsByStatus).toEqual({
      draft: 0,
      under_clinical_review: 3,
      approved: 0,
      published: 0,
      withdrawn: 0,
    });

    // A1 / A4 / A5 live contract continuity & P6-OQ-021 parent-module gate
    expect(isValidHttpsUrl('https://pubmed.ncbi.nlm.nih.gov/42962767/')).toBe(true);
    expect(filterActiveAcademyContent(BUNDLED_ACADEMY_CONTENT).supplementaryLessonIds).toEqual([]);
    expect(loadBundledAcademy({ locale: 'fr' }).pack.lessons).toEqual([]);
    expect(getPublishedAcademyGlossaryTerms(BUNDLED_ACADEMY_CONTENT, 'fr')).toEqual([]);
    expect(getAcademySourceRegistryAudit(BUNDLED_ACADEMY_CONTENT).declaredReserveSourceIds).toEqual([
      'source-braiki-2019',
      'source-tlili-aouicha-2020',
      'source-tlili-aouicha-2022',
      'source-manuel-pci-tunisie-2022',
    ]);
    expect(audit.sourceConflictIds).toEqual(['source-baraketi-2026']);
    expect(audit.glossaryEquivalenceCounts).toEqual({
      aligned: 12,
      needs_expert_review: 13,
      disputed_regional_variant: 3,
    });
    expect(getAcademyGlossaryAudit(BUNDLED_ACADEMY_CONTENT).totalTerms).toBe(28);
    expect(ROUTE_ACCESS_INVENTORY.academyRevision).toBe('PUBLIC_ACADEMY');

    // Help Glossary remains strictly unchanged and separated from Academy Glossary
    expect(t('glossary.term5.term', 'ar')).toBe('البلاغ (Déclaration)');
    expect(t('glossary.term8.term', 'ar')).toBe('الفحص المصلي (Sérologie)');
    expect(t('academy.glossary.title', 'ar')).toBe('مسرد الأكاديمية');
  });

  it('flags premature clinical glossary insertion and M1 clinical categorization without boundary copy', () => {
    const withUnapprovedTerm = structuredClone(BUNDLED_ACADEMY_CONTENT);
    withUnapprovedTerm.glossaryTerms = [
      ...(withUnapprovedTerm.glossaryTerms ?? []),
      {
        id: 'term-pep',
        term: { fr: 'PEP', en: 'PEP', ar: 'الوقاية' },
        definition: { fr: 'Unapproved test stub', en: 'Unapproved test stub', ar: 'تجريبي' },
        status: 'draft',
        contentCategory: 'clinical',
        clinicalSensitivity: 'clinical_sensitive',
        review: { version: '0.1.0', sourceReferences: ['source-guide-national-aes-2025'] },
        terminologyDomain: 'exposure_clinical',
        relatedLessonIds: ['lesson-immediate-exposure-response'],
        relatedObjectiveIds: ['objective-immediate-exposure-response'],
        sourceReferenceIds: ['source-guide-national-aes-2025'],
        aliases: { fr: ['TPE'], en: ['PEP'], ar: ['PEP'] },
      },
    ];
    expect(validateAcademyReadinessRegisters(withUnapprovedTerm)).toEqual(
      expect.arrayContaining([
        expect.stringContaining('unapproved clinical glossary stubs present in pack: term-pep'),
      ]),
    );

    const brokenM1Pack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const actDef = brokenM1Pack.activities.find((a) => a.id === 'activity-aes-definition');
    if (!actDef) throw new Error('fixture missing activity-aes-definition');
    actDef.contentCategory = 'clinical';
    delete actDef.feedbackSpec;
    expect(validateAcademyContent(brokenM1Pack)).toEqual(
      expect.arrayContaining([
        expect.stringContaining('activity-aes-definition'),
      ]),
    );
  });

  it('keeps Track A sensitivity classifications and all claimMappingIds aligned with BUNDLED_ACADEMY_CONTENT', () => {
    const m104 = BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.find(
      (pkg) => pkg.lessonId === 'lesson-aes-exposure-and-reporting',
    );
    const m501 = BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.find(
      (pkg) => pkg.lessonId === 'lesson-prevention-system-safety',
    );
    expect(m104?.clinicalSensitivity).toBe('non_clinical');
    expect(m501?.clinicalSensitivity).toBe('non_clinical');

    const audit = getAcademyReadinessAudit(BUNDLED_ACADEMY_CONTENT);
    const slotById = new Map(audit.coreSlotRecords.map((record) => [record.slotId, record]));
    expect(slotById.get('lesson-aes-exposure-and-reporting')?.clinicalSensitivity).toBe('non_clinical');
    expect(slotById.get('lesson-aes-exposure-and-reporting')?.claimMappingIds).toEqual(['claim-aes-factual-reporting']);
    expect(slotById.get('lesson-prevention-system-safety')?.clinicalSensitivity).toBe('non_clinical');
    expect(slotById.get('lesson-prevention-system-safety')?.claimMappingIds).toEqual(['claim-system-level-prevention']);
    expect(slotById.get('module-react-immediately-lesson-02')?.claimMappingIds).toEqual(['claim-skin-percutaneous-wash']);
    expect(slotById.get('module-react-immediately-lesson-04')?.claimMappingIds).toEqual(['claim-prohibited-gestures']);
    expect(audit.coreSlotReadinessCategoryCounts).toEqual({
      category_a: 1,
      category_b: 11,
      category_c: 7,
    });
    expect(audit.m104ReadinessSummary).toMatchObject({
      lessonId: 'lesson-aes-exposure-and-reporting',
      readinessCategory: 'category_b',
      readinessDisposition: 'needs_bilingual_review',
      clinicalSensitivity: 'non_clinical',
      blockerIds: ['CR-Q07'],
      claimCategory: 'category_b',
      reviewPackageCategory: 'category_b',
      consistent: true,
    });

    const downgradedM104Pack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const m104Lesson = downgradedM104Pack.lessons.find(
      (item) => item.id === 'lesson-aes-exposure-and-reporting',
    );
    if (!m104Lesson) throw new Error('Expected M1-04 lesson.');
    m104Lesson.readinessCategory = 'category_a';
    expect(validateAcademyReadinessRegisters(downgradedM104Pack)).toEqual(
      expect.arrayContaining([
        expect.stringContaining('core slot lesson-aes-exposure-and-reporting: lesson.readinessCategory (category_a) mismatches register (category_b)'),
      ]),
    );

    const mismatchedSensitivityPack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const pkg = mismatchedSensitivityPack.lessonReviewPackages?.find(
      (item) => item.lessonId === 'lesson-aes-exposure-and-reporting',
    );
    if (!pkg) throw new Error('Expected M1-04 review package.');
    pkg.clinicalSensitivity = 'clinical_sensitive';
    expect(validateAcademyReadinessRegisters(mismatchedSensitivityPack)).toEqual(
      expect.arrayContaining([
        expect.stringContaining('clinicalSensitivity (non_clinical) mismatches review package (clinical_sensitive)'),
      ]),
    );
  });

  it('reconciles blocker grouping, bidirectional blocker mapping, and activity feedback/hint audits (A4)', () => {
    const audit = getAcademyReadinessAudit(BUNDLED_ACADEMY_CONTENT);

    expect(audit.blockerRegisterSummary).toEqual({
      registerEntryCount: 10,
      atomicBlockerCodeCount: 13,
      groupedEntryIds: ['CR-21 / CR-Q08', 'G-1 / CR-10 & G-2'],
    });
    expect(audit.activityQualitySummary.totalActivities).toBe(47);
    expect(audit.activityQualitySummary.withHintCount).toBe(38);
    expect(audit.activityQualitySummary.withoutHintIds).toHaveLength(9);
    expect(audit.activityQualitySummary.withFeedbackSpecCount).toBe(46);
    expect(audit.activityQualitySummary.withoutFeedbackSpecIds).toEqual([
      'activity-active-retrieval',
    ]);
    expect(audit.activityQualitySummary.clinicalBoundaryOnlyActivityIds).toEqual([
      'activity-p25-hand-rub-palm',
      'activity-p25-ppe-cuff',
      'activity-p25-exposure-wash',
    ]);

    const crq07 = CLINICAL_BLOCKED_ITEMS_REGISTER.find((item) => item.blockerId === 'CR-Q07');
    if (!crq07) throw new Error('Expected CR-Q07 blocker record.');
    const originalAffectedIds = [...crq07.affectedContentIds];
    try {
      crq07.affectedContentIds = originalAffectedIds.filter(
        (id) => id !== 'lesson-aes-routes-categories',
      );
      expect(validateAcademyReadinessRegisters(BUNDLED_ACADEMY_CONTENT)).toEqual(
        expect.arrayContaining([
          expect.stringContaining('core slot lesson-aes-routes-categories: blocker CR-Q07 omits lesson-aes-routes-categories from affectedContentIds'),
        ]),
      );
    } finally {
      crq07.affectedContentIds = originalAffectedIds;
    }
  });

  it('reconciles canonical blocker crosswalk, reverse slot symmetry, blocker lifecycles, and Track A non-bypass gates (A5)', () => {
    const crosswalk = getCanonicalBlockerCrosswalk();
    expect(crosswalk).toHaveLength(CLINICAL_BLOCKED_ITEMS_REGISTER.length);
    expect(CANONICAL_BLOCKER_CROSSWALK.flatMap((entry) => entry.atomicBlockerCodes)).toHaveLength(13);
    expect(crosswalk.find((e) => e.registerEntryId === 'CR-21 / CR-Q08')?.aliasesAndHistoricalRefs).toEqual(
      expect.arrayContaining(['CR-15', 'CR-16']),
    );
    expect(crosswalk.find((e) => e.registerEntryId === 'G-1 / CR-10 & G-2')?.aliasesAndHistoricalRefs).toEqual(
      expect.arrayContaining(['F-1', 'CR-11']),
    );
    expect(crosswalk.find((e) => e.registerEntryId === 'PEAU-SAINE-LESEE')?.aliasesAndHistoricalRefs).toContain(
      'CR-22',
    );
    expect(NON_REGISTER_GOVERNANCE_AND_SIBLING_IDENTIFIERS.map((entry) => entry.identifier)).toEqual(
      expect.arrayContaining(['OWN-TRACK-A-GATE', 'OWN-META-GLOSSARY', 'OWN-A40-LEGACY', 'CR-08', 'CR-19']),
    );

    const m301 = ACADEMY_19_CORE_SLOT_READINESS_RECORDS.find(
      (record) => record.slotId === 'lesson-professional-consultation-boundary',
    );
    if (!m301) throw new Error('Expected M3-01 core slot record.');
    const originalM301Blockers = [...m301.blockerIds];
    try {
      m301.blockerIds = originalM301Blockers.filter((id) => id !== 'CR-Q07');
      expect(validateAcademyReadinessRegisters(BUNDLED_ACADEMY_CONTENT)).toContain(
        'clinical blocker CR-Q07: affected core slot lesson-professional-consultation-boundary omits CR-Q07 from blockerIds',
      );
    } finally {
      m301.blockerIds = originalM301Blockers;
    }

    const h1 = CLINICAL_BLOCKED_ITEMS_REGISTER.find((item) => item.blockerId === 'H-1');
    if (!h1) throw new Error('Expected H-1 blocker record.');
    const originalH1Statuses = [...h1.currentLifecycleStatuses];
    try {
      h1.currentLifecycleStatuses = ['draft'];
      expect(validateAcademyReadinessRegisters(BUNDLED_ACADEMY_CONTENT)).toContain(
        'clinical blocker H-1: currentLifecycleStatuses omits live status under_clinical_review',
      );
    } finally {
      h1.currentLifecycleStatuses = originalH1Statuses;
    }

    const strippedLegalPack = {
      ...BUNDLED_ACADEMY_CONTENT,
      lessonReviewPackages: (BUNDLED_ACADEMY_CONTENT.lessonReviewPackages ?? []).map((pkg) =>
        pkg.lessonId === 'lesson-aes-exposure-and-reporting'
          ? { ...pkg, reviewDomains: pkg.reviewDomains.filter((d) => d.domain !== 'legal_privacy') }
          : pkg),
    };
    expect(validateAcademyReadinessRegisters(strippedLegalPack)).toContain(
      'core slot lesson-aes-exposure-and-reporting: reviewPackage omits required legal_privacy domain declared in readiness register',
    );

    const a40Active = BUNDLED_ACADEMY_CONTENT.lessons.find((l) => l.id === 'lesson-active-retrieval-v1-3');
    const m501 = BUNDLED_ACADEMY_CONTENT.lessons.find((l) => l.id === 'lesson-prevention-system-safety');
    expect(a40Active?.status).toBe('draft');
    expect(a40Active?.review?.version).toBe('1.3.3');
    expect(m501?.status).toBe('draft');
    expect(m501?.review?.version).toBe('1.2.1');
    expect(loadBundledAcademy({ locale: 'fr' }).pack.lessons).toEqual([]);
  });

  it('enforces A7 educational reconstruction, bilingual fixes, clean learner text, and frozen invariants', () => {
    const collectLocalizedStrings = (
      text: { fr?: string; en?: string; ar?: string } | undefined,
    ): string[] => [text?.fr, text?.en, text?.ar].filter((value): value is string => Boolean(value));

    const learnerFacingStrings: string[] = [];
    for (const lesson of BUNDLED_ACADEMY_CONTENT.lessons) {
      learnerFacingStrings.push(...collectLocalizedStrings(lesson.title));
      for (const section of lesson.sections) {
        if ('title' in section) {
          learnerFacingStrings.push(...collectLocalizedStrings(section.title));
        }
        if ('body' in section) {
          learnerFacingStrings.push(...collectLocalizedStrings(section.body));
        }
        if ('caption' in section) {
          learnerFacingStrings.push(...collectLocalizedStrings(section.caption));
        }
        if ('altText' in section) {
          learnerFacingStrings.push(...collectLocalizedStrings(section.altText));
        }
      }
    }

    const collectFeedbackSpecStrings = (
      spec:
        | {
            outcome?: { fr?: string; en?: string; ar?: string };
            rationale?: { fr?: string; en?: string; ar?: string };
            distractorExplanation?: { fr?: string; en?: string; ar?: string };
            correctiveTakeaway?: { fr?: string; en?: string; ar?: string };
            clinicalBoundary?: { fr?: string; en?: string; ar?: string };
            retryGuidance?: { fr?: string; en?: string; ar?: string };
          }
        | undefined,
    ): string[] => [
      ...collectLocalizedStrings(spec?.outcome),
      ...collectLocalizedStrings(spec?.rationale),
      ...collectLocalizedStrings(spec?.distractorExplanation),
      ...collectLocalizedStrings(spec?.correctiveTakeaway),
      ...collectLocalizedStrings(spec?.clinicalBoundary),
      ...collectLocalizedStrings(spec?.retryGuidance),
    ];

    for (const activity of BUNDLED_ACADEMY_CONTENT.activities) {
      learnerFacingStrings.push(
        ...collectLocalizedStrings(activity.prompt),
        ...collectLocalizedStrings(activity.feedback),
        ...collectLocalizedStrings(activity.hint),
        ...collectFeedbackSpecStrings(activity.feedbackSpec),
      );
      if (activity.type === 'mcq' || activity.type === 'multi_select') {
        for (const option of activity.options) {
          learnerFacingStrings.push(...collectLocalizedStrings(option.text));
        }
        for (const optionFb of activity.optionFeedback ?? []) {
          learnerFacingStrings.push(...collectLocalizedStrings(optionFb.explanation));
        }
      } else if (activity.type === 'matching') {
        for (const item of [...activity.leftItems, ...activity.rightItems]) {
          learnerFacingStrings.push(...collectLocalizedStrings(item.text));
        }
      } else if (activity.type === 'ordering') {
        for (const item of activity.items) {
          learnerFacingStrings.push(...collectLocalizedStrings(item.text));
        }
      } else if (activity.type === 'constructed_recall') {
        learnerFacingStrings.push(
          ...collectLocalizedStrings(activity.modelAnswer),
          ...collectLocalizedStrings(activity.comparisonGuidance),
          ...collectLocalizedStrings(activity.reflectionPrompt),
        );
      } else if (activity.type === 'scenario_branch') {
        learnerFacingStrings.push(...collectLocalizedStrings(activity.scenarioLabel));
        for (const branch of activity.branches) {
          learnerFacingStrings.push(
            ...collectLocalizedStrings(branch.label),
            ...collectLocalizedStrings(branch.outcomeText),
          );
        }
        for (const node of activity.nodes ?? []) {
          learnerFacingStrings.push(
            ...collectLocalizedStrings(node.text),
            ...collectLocalizedStrings(node.terminal?.debrief),
          );
          for (const choice of node.choices) {
            learnerFacingStrings.push(
              ...collectLocalizedStrings(choice.text),
              ...collectFeedbackSpecStrings(choice.feedback),
            );
          }
        }
      }
    }

    const leakedInternalCodePattern =
      /\b(PEAU-SAINE-LESEE|BARAKETI-DOI-CONFLICT|TN-OCC-ROLE-TERMINOLOGY|M2-AR-SEMANTIC|CR-Q07|CR-Q08|CR-21|CR-10|C-1|H-1|G-1|G-2)\b|10\.1016\/j\.ajic\./;
    for (const text of learnerFacingStrings) {
      expect(text).not.toMatch(leakedInternalCodePattern);
    }

    // Internal governance/source registers continue tracking blockers and Baraketi conflict explicitly
    const registerIds = CLINICAL_BLOCKED_ITEMS_REGISTER.map((item) => item.blockerId);
    expect(registerIds).toEqual(
      expect.arrayContaining(['PEAU-SAINE-LESEE', 'BARAKETI-DOI-CONFLICT', 'CR-Q07', 'C-1', 'H-1']),
    );
    expect(
      BUNDLED_ACADEMY_CONTENT.sourceReferences?.find((src) => src.id === 'source-baraketi-2026')?.limitations,
    ).toContain('10.1016/j.ajic.');

    // Bilingual fixes & protected Arabic clinical hold
    expect(t('pillarB.percutaneous', 'fr')).toBe('Percutanée');
    const m102 = BUNDLED_ACADEMY_CONTENT.lessons.find((l) => l.id === 'lesson-aes-routes-categories');
    const m102Activities = BUNDLED_ACADEMY_CONTENT.activities.filter((a) => m102?.activityIds.includes(a.id));
    const m102Strings = [
      ...collectLocalizedStrings(m102?.title),
      ...(m102?.sections.flatMap((s) => ('body' in s ? collectLocalizedStrings(s.body) : [])) ?? []),
      ...m102Activities.flatMap((a) => [
        ...collectLocalizedStrings(a.prompt),
        ...collectLocalizedStrings(a.feedback),
        ...collectFeedbackSpecStrings(a.feedbackSpec),
      ]),
    ];
    expect(m102Strings.join('\n')).not.toContain('للطبيب المقيم');
    expect(m102Strings.join('\n')).toContain('للطبيب المرجعي');

    const m201 = BUNDLED_ACADEMY_CONTENT.lessons.find((l) => l.id === 'lesson-immediate-response-boundary');
    const m201Explanation = m201?.sections.find((s) => s.id === 'lesson-immediate-response-boundary-explanation');
    expect(m201Explanation && 'body' in m201Explanation ? m201Explanation.body.ar : '').toContain('هذه المتابعة');

    const m201Scenario = BUNDLED_ACADEMY_CONTENT.activities.find((a) => a.id === 'activity-m201-route-handover-scenario');
    expect(m201Scenario?.type).toBe('scenario_branch');
    if (m201Scenario?.type === 'scenario_branch') {
      const startNode = (m201Scenario.nodes ?? []).find((n) => n.id === 'm201-scenario-start');
      expect(startNode?.text.fr).toContain('Salma');
      expect(startNode?.text.ar).toContain('سلمى');
    }

    const m301Scenario = BUNDLED_ACADEMY_CONTENT.activities.find((a) => a.id === 'activity-m301-consultation-prep-scenario');
    if (m301Scenario?.type === 'scenario_branch') {
      const prepChoice = (m301Scenario.nodes ?? [])[0]?.choices.find((c) => c.id === 'm301-choice-prep-and-refer');
      expect(prepChoice?.text.fr).toContain('Rassembler les');
      expect(prepChoice?.text.fr).not.toContain('Rassemblement des');
    }

    const m401Lesson = BUNDLED_ACADEMY_CONTENT.lessons.find((l) => l.id === 'lesson-professional-follow-up-boundary');
    const m401Summary = m401Lesson?.sections.find((s) => s.id === 'lesson-professional-follow-up-summary');
    expect((m401Summary && 'body' in m401Summary ? m401Summary.body.fr : '')?.toLowerCase()).toContain('se sentir bien');
    const m401Activity = BUNDLED_ACADEMY_CONTENT.activities.find((a) => a.id === 'activity-professional-follow-up-boundary');
    if (m401Activity?.type === 'mcq') {
      expect(m401Activity.options).toHaveLength(4);
      const optionTexts = m401Activity.options.flatMap((opt) => collectLocalizedStrings(opt.text)).join('\n');
      expect(optionTexts).not.toContain('Se fühlen');
    }

    // Core curriculum activity quality & prerequisite chain
    const coreLessons = BUNDLED_ACADEMY_CONTENT.lessons.filter((l) => l.curriculumScope === 'core');
    const coreActivityIds = new Set(coreLessons.flatMap((l) => l.activityIds));
    const coreActivities = BUNDLED_ACADEMY_CONTENT.activities.filter((a) => coreActivityIds.has(a.id));
    expect(coreActivities.some((a) => a.type === 'true_false')).toBe(false);

    const objM201 = BUNDLED_ACADEMY_CONTENT.objectives?.find((o) => o.id === 'objective-exposure-route-boundary');
    const objM202 = BUNDLED_ACADEMY_CONTENT.objectives?.find((o) => o.id === 'objective-skin-percutaneous-wash');
    const objM204 = BUNDLED_ACADEMY_CONTENT.objectives?.find((o) => o.id === 'objective-prohibited-gestures');
    expect(objM201?.prerequisiteObjectiveIds).toContain('objective-aes-routes');
    expect(objM202?.prerequisiteObjectiveIds).toContain('objective-exposure-route-boundary');
    expect(objM204?.prerequisiteObjectiveIds).toContain('objective-exposure-route-boundary');
    const objM104 = BUNDLED_ACADEMY_CONTENT.objectives?.find((o) => o.id === 'objective-aes-factual-reporting');
    expect(objM104?.prerequisiteObjectiveIds).toEqual(['objective-aes-definition', 'objective-aes-routes']);

    for (const enrichedId of ['activity-skin-percutaneous-wash', 'activity-p14-workplace-exposure-scenario']) {
      const enriched = BUNDLED_ACADEMY_CONTENT.activities.find((a) => a.id === enrichedId);
      expect(enriched?.hint?.fr && enriched.hint.en && enriched.hint.ar).toBeTruthy();
      expect(enriched?.feedbackSpec?.rationale?.fr).toBeTruthy();
      expect(enriched?.feedbackSpec?.correctiveTakeaway?.fr).toBeTruthy();
      expect(enriched?.feedbackSpec?.retryGuidance?.fr).toBeTruthy();
    }

    for (const [lessonId, objectiveId, scenarioId] of [
      ['lesson-prevention-standard-precautions', 'objective-standard-precautions', 'activity-prevention-standard-precautions-scenario'],
      ['lesson-prevention-sharps-workspace', 'objective-sharps-workspace', 'activity-prevention-sharps-workspace-scenario'],
    ] as const) {
      const lesson = BUNDLED_ACADEMY_CONTENT.lessons.find((l) => l.id === lessonId);
      const objective = BUNDLED_ACADEMY_CONTENT.objectives?.find((o) => o.id === objectiveId);
      expect(lesson?.activityIds).toContain(scenarioId);
      expect(objective?.assessmentActivityIds).not.toContain(scenarioId);
    }

    // Frozen A7 invariants: 19 core slots, 7 placeholders, M5-01 v1.2.1 & A40 v1.3.3 intact, P25 excluded, 0 published
    expect(ACADEMY_19_CORE_SLOT_READINESS_RECORDS).toHaveLength(19);
    expect(PLANNED_CORE_SLOT_READINESS_RECORDS).toHaveLength(7);
    expect(
      BUNDLED_ACADEMY_CONTENT.activities
        .filter((a) => a.type === 'image_hotspot')
        .map((a) => a.id)
        .sort(),
    ).toEqual([
      'activity-p25-exposure-wash',
      'activity-p25-hand-rub-palm',
      'activity-p25-ppe-cuff',
    ]);
    expect(getAcademyReadinessAudit(BUNDLED_ACADEMY_CONTENT).m104ReadinessSummary.consistent).toBe(true);
    expect(getAcademySourceRegistryAudit(BUNDLED_ACADEMY_CONTENT).reviewPackagesWithVersionMismatch).toEqual([]);

    // A8 safe remediations & governance audits
    const a8Audit = getAcademyReadinessAudit(BUNDLED_ACADEMY_CONTENT);
    expect(a8Audit.unregisteredSupplementaryLessonIds).toEqual([
      'lesson-active-retrieval-v1-1',
      'lesson-active-retrieval-v1-2',
      'lesson-active-retrieval-v1-3',
    ]);
    const m401OptText = (m401Activity?.type === 'mcq' ? m401Activity.options : [])
      .flatMap((opt) => collectLocalizedStrings(opt.text))
      .join('\n');
    expect(m401OptText).not.toContain('ne concerne uniquement que');
    const m301Mcq = BUNDLED_ACADEMY_CONTENT.activities.find((a) => a.id === 'activity-professional-consultation-boundary');
    if (m301Mcq?.type === 'mcq') {
      const m301OptText = m301Mcq.options.flatMap((opt) => collectLocalizedStrings(opt.text)).join('\n');
      expect(m301OptText).not.toContain('(§7.3)');
    }
    expect(t('academy.search.type.glossary', 'ar')).toBe('مسرد');
  });

  it('validates readiness-register versions against live lesson/objective versions and reconciles A9 metadata', () => {
    expect(validateAcademyReadinessRegisters(BUNDLED_ACADEMY_CONTENT)).toEqual([]);
    const m104LessonEntry = NON_CLINICAL_CONTENT_READINESS_REGISTER.find(
      (entry) => entry.contentId === 'lesson-aes-exposure-and-reporting',
    );
    const m104ObjectiveEntry = NON_CLINICAL_CONTENT_READINESS_REGISTER.find(
      (entry) => entry.contentId === 'objective-aes-factual-reporting',
    );
    expect(m104LessonEntry?.version).toBe('1.2.3');
    expect(m104ObjectiveEntry?.version).toBe('1.2.3');
    expect(m104LessonEntry?.baselineFreezeNote).toContain('A7 v1.2.2');
    expect(m104LessonEntry?.remainingBlockers.join(' ')).not.toContain('A7 v1.2.2');
    expect(m104ObjectiveEntry?.remainingBlockers.join(' ')).not.toContain('A7 v1.2.2');

    const m104Lesson = BUNDLED_ACADEMY_CONTENT.lessons.find(
      (lesson) => lesson.id === 'lesson-aes-exposure-and-reporting',
    );
    const m104Objective = BUNDLED_ACADEMY_CONTENT.objectives?.find(
      (objective) => objective.id === 'objective-aes-factual-reporting',
    );
    const m104Package = BUNDLED_ACADEMY_CONTENT.lessonReviewPackages?.find(
      (pkg) => pkg.lessonId === 'lesson-aes-exposure-and-reporting',
    );
    const m104ObjectiveSection = m104Lesson?.sections.find(
      (section) => section.id === 'lesson-aes-reporting-objective',
    );
    expect(m104Lesson?.review?.version).toBe('1.2.3');
    expect(m104Objective?.review?.version).toBe('1.2.3');
    expect(m104Package?.contentVersion).toBe('1.2.3');
    expect(m104ObjectiveSection?.review?.version).toBe('1.2.3');

    const mismatchedPack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const mismatchedLesson = mismatchedPack.lessons.find(
      (lesson) => lesson.id === 'lesson-aes-exposure-and-reporting',
    );
    if (!mismatchedLesson?.review) throw new Error('Expected M1-04 lesson review metadata');
    mismatchedLesson.review.version = '1.2.4';
    expect(validateAcademyReadinessRegisters(mismatchedPack)).toEqual(expect.arrayContaining([
      expect.stringContaining(
        'lesson-aes-exposure-and-reporting: readiness register version 1.2.3 does not match live review.version 1.2.4',
      ),
    ]));

    const missingLiveVersionPack = structuredClone(BUNDLED_ACADEMY_CONTENT);
    const missingVersionLesson = missingLiveVersionPack.lessons.find(
      (lesson) => lesson.id === 'lesson-aes-exposure-and-reporting',
    );
    if (!missingVersionLesson) throw new Error('Expected M1-04 lesson');
    missingVersionLesson.review = undefined;
    expect(validateAcademyReadinessRegisters(missingLiveVersionPack)).toEqual(expect.arrayContaining([
      expect.stringContaining(
        'lesson-aes-exposure-and-reporting: live review.version is missing; readiness register version 1.2.3 cannot be verified',
      ),
    ]));

    const coreSlotById = new Map(
      ACADEMY_19_CORE_SLOT_READINESS_RECORDS.map((record) => [record.slotId, record]),
    );
    for (const slotId of [
      'lesson-aes-definition',
      'lesson-aes-routes-categories',
      'lesson-aes-fluids-and-risk',
      'lesson-professional-consultation-boundary',
      'lesson-professional-follow-up-boundary',
    ]) {
      const record = coreSlotById.get(slotId);
      expect(record?.remainingBlockers.join(' ')).toContain('current v1.3.0');
      expect(record?.remainingBlockers.join(' ')).toContain('A7 v1.2.0 historical baseline');
    }
    const m104Slot = coreSlotById.get('lesson-aes-exposure-and-reporting');
    expect(m104Slot?.remainingBlockers.join(' ')).toContain('current v1.2.3');
    expect(m104Slot?.remainingBlockers.join(' ')).not.toContain('A7 v1.2.2');

    const orphan = VISUAL_ACTIVITY_ORPHAN_REGISTER.find(
      (record) => record.activityId === 'activity-p25-exposure-wash',
    );
    expect(orphan?.blockingMissingDecisions.join(' ')).toContain('v1.2.0');
    expect(orphan?.blockingMissingDecisions.join(' ')).not.toContain('v1.1.0');

    for (const locale of ['fr', 'en', 'ar'] as const) {
      const loaded = loadBundledAcademy({ locale });
      expect(loaded.pack.lessons).toEqual([]);
      expect(loaded.pack.activities).toEqual([]);
      expect(loaded.pack.modules).toEqual([]);
    }
  });
});
