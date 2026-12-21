import React, { useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import AppText from '../../../components/AppText';
import { AppIcon } from '../../../components/AppIcon';
import { SanadPressable } from '../../../components/SanadPressable';
import { getLayoutRowDirection, t, type TranslationKey } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import type {
  AcademyLocale,
  ClaimSourceLocator,
  SourceEvidenceClassification,
  SourceProvenanceClass,
  SourceReference,
  SourceRetrievalStatus,
} from '../types';
import { getAcademyTextLayout } from '../usePublishedAcademy';
import { isValidHttpsUrl } from '../validation';

export interface LinkedPublishedLessonSummary {
  moduleId: string;
  lessonId: string;
  title: string;
}

export interface AcademySourceCardProps {
  source: SourceReference;
  locale: AcademyLocale;
  direction: 'ltr' | 'rtl';
  claimLocators?: ClaimSourceLocator[];
  relatedLessons?: LinkedPublishedLessonSummary[];
  onOpenLesson?: (moduleId: string, lessonId: string) => void;
  showNonEndorsementNotice?: boolean;
}

export function sourceClassificationKey(type: SourceEvidenceClassification): TranslationKey {
  switch (type) {
    case 'guideline': return 'academy.reference.type.guideline';
    case 'systematic_review': return 'academy.reference.type.systematicReview';
    case 'primary_study': return 'academy.reference.type.primaryStudy';
    case 'policy': return 'academy.reference.type.policy';
    case 'technical': return 'academy.reference.type.technical';
    case 'other': return 'academy.reference.type.other';
  }
}

export function sourceProvenanceKey(provenance: SourceProvenanceClass): TranslationKey {
  switch (provenance) {
    case 'tunisian_law': return 'academy.reference.provenance.tunisianLaw';
    case 'tunisian_official_guidance': return 'academy.reference.provenance.tunisianOfficialGuidance';
    case 'international_standard': return 'academy.reference.provenance.internationalStandard';
    case 'international_official_guidance': return 'academy.reference.provenance.internationalOfficialGuidance';
    case 'peer_reviewed_research': return 'academy.reference.provenance.peerReviewedResearch';
    case 'professional_recommendation': return 'academy.reference.provenance.professionalRecommendation';
    case 'institutional_procedure': return 'academy.reference.provenance.institutionalProcedure';
    case 'educational_reference': return 'academy.reference.provenance.educationalReference';
    case 'unverified': return 'academy.reference.provenance.unverified';
  }
}

export function sourceRetrievalKey(status: SourceRetrievalStatus): TranslationKey {
  switch (status) {
    case 'archived_local_artifact': return 'academy.reference.retrieval.archivedLocalArtifact';
    case 'verified_metadata_online': return 'academy.reference.retrieval.verifiedMetadataOnline';
    case 'reported_url_only': return 'academy.reference.retrieval.reportedUrlOnly';
    case 'unverified': return 'academy.reference.retrieval.unverified';
  }
}

export const AcademySourceCard: React.FC<AcademySourceCardProps> = ({
  source,
  locale,
  direction,
  claimLocators,
  relatedLessons,
  onOpenLesson,
  showNonEndorsementNotice = false,
}) => {
  const palette = useAesThemePalette();
  const [externalOpenFailed, setExternalOpenFailed] = useState(false);
  const validHttpsUrl = Boolean(source.url && isValidHttpsUrl(source.url));
  const textLayout = getAcademyTextLayout(direction);
  const rowDirection = getLayoutRowDirection(direction);

  const openExternal = async () => {
    if (!source.url || !validHttpsUrl) return;
    try {
      await Linking.openURL(source.url);
      setExternalOpenFailed(false);
    } catch {
      setExternalOpenFailed(true);
    }
  };

  return (
    <View
      style={[
        styles.referenceItem,
        { backgroundColor: palette.surface, borderColor: palette.borderSubdued },
      ]}
      testID={`academy-reference-${source.id}`}
    >
      <AppText accessibilityRole="header" variant="card" style={textLayout}>
        {source.title}
      </AppText>

      <AppText variant="metadata" tone="secondary" style={textLayout}>
        {t(sourceClassificationKey(source.evidenceClassification), locale)}
      </AppText>

      {source.provenanceClass ? (
        <AppText
          variant="metadata"
          tone="secondary"
          style={textLayout}
          testID={`academy-reference-provenance-${source.id}`}
        >
          {t('academy.reference.provenance', locale)}: {t(sourceProvenanceKey(source.provenanceClass), locale)}
        </AppText>
      ) : null}

      {source.jurisdiction ? (
        <AppText
          variant="metadata"
          tone="secondary"
          style={textLayout}
          testID={`academy-reference-jurisdiction-${source.id}`}
        >
          {t('academy.reference.jurisdiction', locale)}: {source.jurisdiction}
        </AppText>
      ) : null}

      {source.authorityOrAuthor ? (
        <AppText variant="metadata" tone="secondary" style={textLayout}>
          {source.authorityOrAuthor}
        </AppText>
      ) : null}

      {source.publisherOrJournal && source.publisherOrJournal !== source.authorityOrAuthor ? (
        <AppText variant="metadata" tone="secondary" style={textLayout}>
          {source.publisherOrJournal}
        </AppText>
      ) : null}

      {source.editionOrVersion ? (
        <AppText variant="metadata" tone="secondary" style={textLayout}>
          {source.editionOrVersion}
        </AppText>
      ) : null}

      {source.publicationDate ? (
        <AppText variant="metadata" tone="secondary" style={textLayout}>
          {source.publicationDate}
        </AppText>
      ) : source.publicationDateStatus === 'undated_primary_artifact' ? (
        <AppText
          variant="metadata"
          tone="secondary"
          style={textLayout}
          testID={`academy-reference-undated-${source.id}`}
        >
          {t('academy.reference.undatedPrimaryArtifact', locale)}
        </AppText>
      ) : null}

      {source.retrievalStatus ? (
        <AppText
          variant="metadata"
          tone="secondary"
          style={textLayout}
          testID={`academy-reference-retrieval-${source.id}`}
        >
          {t('academy.reference.retrievalStatus', locale)}: {t(sourceRetrievalKey(source.retrievalStatus), locale)}
          {source.retrievedAt ? ` (${t('academy.reference.retrievedAt', locale)}: ${source.retrievedAt})` : ''}
        </AppText>
      ) : null}

      {source.doi ? (
        <AppText variant="metadata" tone="secondary" style={textLayout}>
          {`DOI: ${source.doi}`}
        </AppText>
      ) : null}

      {source.pmid ? (
        <AppText variant="metadata" tone="secondary" style={textLayout}>
          {`PMID: ${source.pmid}`}
        </AppText>
      ) : null}

      {source.sectionOrPage ? (
        <AppText variant="metadata" tone="secondary" style={textLayout}>
          {source.sectionOrPage}
        </AppText>
      ) : null}

      {source.bibliographicDiscrepancy ? (
        <View
          style={[
            styles.discrepancyBox,
            {
              backgroundColor: palette.banners.warning.bg,
              borderColor: palette.banners.warning.border,
            },
          ]}
          accessibilityRole="summary"
          testID={`academy-reference-discrepancy-${source.id}`}
        >
          <View style={[styles.discrepancyHeader, { flexDirection: rowDirection }]}>
            <AppIcon name="warning" size={18} color={palette.banners.warning.text} decorative />
            <AppText
              variant="bodyEmphasis"
              style={[{ flex: 1, color: palette.banners.warning.text }, textLayout]}
            >
              {t(
                source.bibliographicDiscrepancy.status === 'unresolved_conflict'
                  ? 'academy.reference.discrepancyUnresolved'
                  : 'academy.reference.discrepancyTension',
                locale,
              )}
            </AppText>
          </View>
          <AppText style={[{ color: palette.banners.warning.text }, textLayout]}>
            {t('academy.reference.recordedValues', locale)}: {source.bibliographicDiscrepancy.recordedValues.join(' · ')}
          </AppText>
          <AppText style={[{ color: palette.banners.warning.text }, textLayout]}>
            {source.bibliographicDiscrepancy.summary}
          </AppText>
          <AppText variant="metadata" style={[{ color: palette.banners.warning.text }, textLayout]}>
            {t('academy.reference.requiredEvidence', locale)}: {source.bibliographicDiscrepancy.requiredEvidence}
          </AppText>
        </View>
      ) : null}

      {source.relevantContext ? (
        <AppText style={textLayout}>
          {t('academy.reference.context', locale)}: {source.relevantContext}
        </AppText>
      ) : null}

      {source.limitations ? (
        <AppText style={textLayout}>
          {t('academy.reference.limitations', locale)}: {source.limitations}
        </AppText>
      ) : null}

      {claimLocators && claimLocators.length > 0 ? (
        <View style={styles.locatorList} testID={`academy-reference-locators-${source.id}`}>
          <AppText variant="metadata" tone="secondary" style={textLayout}>
            {t('academy.references.claimLocators', locale)}
          </AppText>
          {claimLocators.map((locator, idx) => (
            <AppText
              key={`${locator.sourceId}-${locator.exactLocator}-${idx}`}
              variant="metadata"
              tone="secondary"
              style={textLayout}
            >
              {locator.exactLocator}
              {locator.supportNote ? ` — ${locator.supportNote}` : ''}
            </AppText>
          ))}
        </View>
      ) : null}

      {source.localArtifact ? (
        <AppText tone="secondary" style={textLayout}>
          {t('academy.reference.localArtifact', locale)}: {source.localArtifact}
        </AppText>
      ) : null}

      {showNonEndorsementNotice ? (
        <AppText variant="metadata" tone="secondary" style={textLayout}>
          {t('academy.reference.listed', locale)}
        </AppText>
      ) : null}

      {relatedLessons && relatedLessons.length > 0 && onOpenLesson ? (
        <View style={styles.relatedSection}>
          <AppText variant="metadata" tone="secondary" style={textLayout}>
            {t('academy.references.relatedLessons', locale)}
          </AppText>
          <View style={[styles.relatedList, { flexDirection: rowDirection }]}>
            {relatedLessons.map((lesson) => (
              <SanadPressable
                key={lesson.lessonId}
                accessibilityRole="button"
                accessibilityLabel={`${t('academy.lesson.open', locale)}: ${lesson.title}`}
                onPress={() => onOpenLesson(lesson.moduleId, lesson.lessonId)}
                pressedOpacity={0.86}
                rippleTone="surface"
                clipRipple
                hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
                style={[styles.lessonChip, { borderColor: palette.primaryAction }]}
                testID={`academy-reference-lesson-${source.id}-${lesson.lessonId}`}
              >
                <AppText variant="metadata" style={{ color: palette.primaryAction }}>
                  {lesson.title}
                </AppText>
              </SanadPressable>
            ))}
          </View>
        </View>
      ) : null}

      {validHttpsUrl ? (
        <>
          <AppText tone="secondary" style={textLayout}>
            {t('academy.reference.externalOffline', locale)}
          </AppText>
          <SanadPressable
            accessibilityRole="button"
            accessibilityLabel={t('academy.reference.external', locale)}
            onPress={() => void openExternal()}
            pressedOpacity={0.86}
            rippleTone="surface"
            clipRipple
            style={styles.externalButton}
            testID={`academy-reference-open-${source.id}`}
          >
            <AppText style={{ color: palette.primaryAction }}>
              {t('academy.reference.external', locale)}
            </AppText>
          </SanadPressable>
        </>
      ) : null}

      {externalOpenFailed ? (
        <AppText accessibilityRole="alert" style={textLayout}>
          {t('academy.reference.externalError', locale)}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  referenceItem: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    gap: 6,
  },
  discrepancyBox: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    gap: 6,
    marginVertical: 4,
  },
  discrepancyHeader: {
    alignItems: 'center',
    gap: 8,
  },
  locatorList: {
    gap: 4,
    paddingTop: 2,
  },
  relatedSection: {
    gap: 6,
    paddingTop: 4,
  },
  relatedList: {
    flexWrap: 'wrap',
    gap: 8,
  },
  lessonChip: {
    borderWidth: 1,
    borderRadius: 999,
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  externalButton: {
    minHeight: 48,
    justifyContent: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
  },
});
