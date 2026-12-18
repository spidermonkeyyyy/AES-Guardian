import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/AppText';
import { AppIcon } from '../../../components/AppIcon';
import { getLayoutRowDirection, getLayoutTextAlign, t, useLayoutDirection, useLocale } from '../../../localization';
import type { AcademyGlossaryTerm, AcademyGlossaryVisual } from '../types';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { localizedAcademyText } from '../usePublishedAcademy';
import { resolveLocalAcademyVisualAsset } from '../visual-assets';

interface AcademyGlossaryVisualProps {
  term: AcademyGlossaryTerm;
  visual: AcademyGlossaryVisual;
  testID?: string;
}

export const AcademyGlossaryVisualView: React.FC<AcademyGlossaryVisualProps> = ({
  term,
  visual,
  testID = 'academy-glossary-visual',
}) => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const rowDirection = getLayoutRowDirection(direction);
  const textAlign = getLayoutTextAlign(direction);
  const resolvedAsset = resolveLocalAcademyVisualAsset(visual.assetReference);
  const title = localizedAcademyText(visual.title, locale);
  const caption = localizedAcademyText(visual.caption, locale);
  const altText = localizedAcademyText(visual.altText, locale)
    ?? localizedAcademyText(term.term, locale)
    ?? t('academy.glossary.visual.title', locale);
  const labels = visual.labels?.[locale] ?? [];

  if (!resolvedAsset) {
    return (
      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel={altText}
        style={[styles.fallback, { backgroundColor: palette.surfaceSubdued, borderColor: palette.borderSubdued }]}
        testID={`${testID}-missing`}
      >
        <AppIcon name="help-circle" size={24} color={palette.textSecondary} decorative />
        <AppText tone="secondary" style={[styles.fallbackText, { textAlign }]}>
          {t('academy.glossary.visualUnavailable', locale)}
        </AppText>
      </View>
    );
  }

  const visualLabels = labels.length > 0
    ? labels
    : resolvedAsset.kind === 'ppe-components'
      ? [t('academy.glossary.visual.ppe', locale)]
      : resolvedAsset.kind === 'sharps-container'
        ? [t('academy.glossary.visual.sharps', locale)]
        : resolvedAsset.kind === 'exposure-routes'
          ? [t('academy.glossary.visual.routes', locale)]
          : [t('academy.glossary.visual.hygiene', locale)];

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={altText}
      style={[styles.visual, { backgroundColor: palette.surfaceSubdued, borderColor: palette.borderSubdued }]}
      testID={`${testID}-${resolvedAsset.kind}`}
    >
      {title ? (
        <AppText variant="card" style={{ textAlign }}>
          {title}
        </AppText>
      ) : null}
      <View style={[styles.diagram, { flexDirection: rowDirection }]}>
        {resolvedAsset.kind === 'ppe-components'
          ? ['PPE 1', 'PPE 2', 'PPE 3'].map((label, index) => (
            <View key={`${label}-${index}`} style={[styles.diagramNode, { borderColor: palette.primaryAction }]}>
              <AppIcon name={index === 0 ? 'shield-check' : index === 1 ? 'heart' : 'activity'} size={22} color={palette.primaryAction} decorative />
            </View>
          ))
          : resolvedAsset.kind === 'sharps-container'
            ? (
              <View style={[styles.sharpsContainer, { borderColor: palette.primaryAction }]}>
                <AppIcon name="package" size={28} color={palette.primaryAction} decorative />
              </View>
            )
            : resolvedAsset.kind === 'exposure-routes'
              ? ['A', 'B', 'C'].map((label) => (
                <View key={label} style={[styles.routeNode, { borderColor: palette.primaryAction }]}>
                  <AppText variant="label" style={{ textAlign: 'center' }}>{label}</AppText>
                </View>
              ))
              : (
                <View style={[styles.hygieneNode, { borderColor: palette.primaryAction }]}>
                  <AppIcon name="activity" size={28} color={palette.primaryAction} decorative />
                </View>
              )}
      </View>
      {visualLabels.map((label, index) => (
        <AppText key={`${label}-${index}`} variant="caption" tone="secondary" style={{ textAlign }}>
          {label}
        </AppText>
      ))}
      {caption ? (
        <AppText variant="caption" tone="secondary" style={[styles.caption, { textAlign }]}>
          {caption}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  visual: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    gap: 10,
  },
  diagram: {
    minHeight: 96,
    alignItems: 'center',
    justifyContent: 'space-around',
    gap: 8,
  },
  diagramNode: {
    width: 64,
    height: 64,
    borderWidth: 2,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sharpsContainer: {
    width: 96,
    height: 72,
    borderWidth: 2,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeNode: {
    width: 56,
    height: 56,
    borderWidth: 2,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hygieneNode: {
    width: 72,
    height: 72,
    borderWidth: 2,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  caption: { lineHeight: 20 },
  fallback: {
    minHeight: 96,
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  fallbackText: { lineHeight: 20 },
});
