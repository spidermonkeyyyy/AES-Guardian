/**
 * AES Guardian — Reusable Declaration Review Summary
 *
 * Renders a consistent, accessible label/value recap of a declaration's values
 * for both the wizard Step 5 review and the read-only submission confirmation.
 *
 * Built only from existing `AesCard`/`AppText` and SANAD spacing/typography.
 * No new dependencies, no clinical interpretation, no data transformation
 * beyond formatting the stored/user-entered values for display.
 *
 * Critical boundaries:
 * - Value text never truncates (no numberOfLines) so large fonts wrap cleanly.
 * - Empty values render a localized neutral placeholder instead of blank rows.
 * - Edit buttons (when supplied) carry contextual accessible labels and 48dp targets.
 * - RTL rows/alignment and Arabic wrapping are honored.
 * - Decorative content carries no accessible role; labels/values are the accessible content.
 */

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { AesButton } from './AesButton';
import { AesCard } from './AesCard';
import { AesIncidentType } from '../../../core';
import type { SupportedLocale, TranslationKey } from '../../../localization';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { aesRadii, aesSpacing } from '../../../theme/tokens';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';

export interface DeclarationReviewSummaryData {
  incidentDate: string;
  incidentType: AesIncidentType;
  departmentCode: string;
  circumstances: string;
  exposureDescription: string;
  protectiveMeasures: string;
  notes: string;
}

export interface DeclarationReviewSummaryProps {
  data: DeclarationReviewSummaryData;
  onEditSection?: (step: 1 | 2 | 3 | 4) => void;
  compact?: boolean;
  testID?: string;
}

const EDITABLE_STEPS = new Set([1, 2, 3, 4]);

const stepTitleKey = (step: 1 | 2 | 3 | 4): string => {
  switch (step) {
    case 1:
      return 'form.step1.title';
    case 2:
      return 'form.step2.title';
    case 3:
      return 'form.step3.title';
    case 4:
      return 'form.step4.title';
    default:
      return 'form.step1.title';
  }
};

const incidentTypeLabelKey = (incidentType: AesIncidentType): string => {
  switch (incidentType) {
    case 'percutaneous_exposure':
      return 'form.incidentType.percutaneous';
    case 'mucocutaneous_exposure':
      return 'form.incidentType.mucocutaneous';
    default:
      return 'form.incidentType.other';
  }
};

const neutralPlaceholder = (locale: SupportedLocale): string => t('form.departmentCode.notSpecified', locale);

function formatValue(
  field: keyof DeclarationReviewSummaryData,
  data: DeclarationReviewSummaryData,
  locale: SupportedLocale,
): string {
  const value = data[field];
  if (value) return String(value);
  if (field === 'incidentDate') return '—';
  return neutralPlaceholder(locale);
}

export const DeclarationReviewSummary: React.FC<DeclarationReviewSummaryProps> = ({
  data,
  onEditSection,
  compact = false,
  testID,
}) => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const rowDirection = getLayoutRowDirection(direction);
  const textAlign = getLayoutTextAlign(direction);

  const renderEditButton = (step: 1 | 2 | 3 | 4): React.ReactNode | null => {
    if (!onEditSection || !EDITABLE_STEPS.has(step)) return null;
    return (
      <AesButton
        title={t('action.edit', locale)}
        variant="outline"
        fullWidth={false}
        onPress={() => onEditSection(step)}
        accessibilityLabel={`${t('action.edit', locale)} — ${t(stepTitleKey(step) as TranslationKey, locale)}`}
        testID={`declaration-summary-edit-step-${step}`}
      />
    );
  };

  // Short fields render side-by-side (label | value). Long free-text fields render
  // as a block (label above value) so long values never truncate or squeeze the edit button.
  const shortFields: Array<{
    field: keyof DeclarationReviewSummaryData;
    labelKey: string;
    step?: 1 | 2 | 3 | 4;
  }> = [
    { field: 'incidentDate', labelKey: 'form.incidentDate', step: 1 },
    { field: 'incidentType', labelKey: 'form.incidentType', step: 2 },
    { field: 'departmentCode', labelKey: 'form.departmentCode' },
  ];

  const longFields: Array<{
    field: keyof DeclarationReviewSummaryData;
    labelKey: string;
    step?: 1 | 2 | 3 | 4;
  }> = [
    { field: 'circumstances', labelKey: 'form.circumstances', step: 3 },
    { field: 'exposureDescription', labelKey: 'form.exposureDescription' },
    { field: 'protectiveMeasures', labelKey: 'form.protectiveMeasures', step: 4 },
    { field: 'notes', labelKey: 'form.notes' },
  ];

  const rows: React.ReactNode[] = [];

  for (const { field, labelKey, step } of shortFields) {
    const raw = data[field];
    const isEmpty = !raw;
    const display =
      field === 'incidentType'
        ? t(incidentTypeLabelKey(data.incidentType) as TranslationKey, locale)
        : formatValue(field, data, locale);
    rows.push(
      <View key={`review-${field}`} style={[styles.row, { flexDirection: rowDirection }]}>
        <View style={styles.rowContent}>
          <AppText
            style={[
              styles.label,
              { textAlign, color: isEmpty ? palette.textSecondary : palette.textPrimary },
            ]}
          >
            {t(labelKey as TranslationKey, locale)} :
          </AppText>
          <AppText
            style={[
              styles.value,
              { textAlign, color: isEmpty ? palette.textSecondary : palette.textPrimary },
            ]}
          >
            {display}
          </AppText>
        </View>
        {renderEditButton(step as 1 | 2 | 3 | 4)}
      </View>
    );
  }

  for (const { field, labelKey, step } of longFields) {
    const isEmpty = !data[field];
    const display = formatValue(field, data, locale);
    rows.push(
      <View key={`review-${field}`} style={styles.block}>
        <AppText
          style={[
            styles.label,
            { textAlign, color: isEmpty ? palette.textSecondary : palette.textPrimary },
          ]}
        >
          {t(labelKey as TranslationKey, locale)} :
        </AppText>
        <AppText
          style={[
            styles.blockText,
            { textAlign, color: isEmpty ? palette.textSecondary : palette.textPrimary },
          ]}
        >
          {display}
        </AppText>
        {renderEditButton(step as 1 | 2 | 3 | 4)}
      </View>
    );
  }

  return (
    <AesCard
      style={compact ? styles.compactCard : styles.card}
      testID={testID ? `${testID}-card` : undefined}
    >
      {!compact && (
        <AppText
          accessibilityRole="header"
          variant="subheading"
          style={[styles.header, { textAlign, color: palette.textPrimary }]}
        >
          {t('form.summary.title', locale)}
        </AppText>
      )}
      {rows}
    </AesCard>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: aesRadii.card,
    borderWidth: 1,
    padding: aesSpacing.md,
    marginVertical: aesSpacing.xs,
  },
  compactCard: {
    borderRadius: aesRadii.card,
    borderWidth: 1,
    padding: aesSpacing.sm,
    marginVertical: aesSpacing.xs,
  },
  header: {
    marginBottom: aesSpacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: aesSpacing.sm,
    paddingVertical: aesSpacing.xs,
  },
  rowContent: {
    flex: 1,
    gap: 2,
  },
  label: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '600',
  },
  value: {
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '500',
    flexShrink: 1,
  },
  block: {
    paddingVertical: aesSpacing.xs,
    gap: 2,
  },
  blockText: {
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '500',
  },
});

export default DeclarationReviewSummary;
