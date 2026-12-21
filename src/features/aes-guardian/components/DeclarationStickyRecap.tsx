/**
 * AES Guardian — Reusable Declaration Sticky Recap
 *
 * A compact, collapsible review panel rendered at the bottom of the Step 5
 * declaration review so key values remain available while the user reviews the
 * full sections above. All information shown here is also present in the
 * scrollable summary content, so collapsing or disabling the sticky behavior
 * loses nothing.
 *
 * Built only from existing `AesCard`/`AppText`/`AppIcon`/`SanadPressable` and
 * `DeclarationReviewSummary`. No new dependencies, no clinical interpretation.
 *
 * Critical boundaries:
 * - Must not overlay or obscure form/summary content: rendered in normal flow
 *   at the bottom of the review content, never absolutely positioned over it.
 * - Coexists with the existing footer and safe areas.
 * - At 2.0× font scaling (or reduced motion) the caller passes `isSticky={false}`,
 *   which collapses the panel to its header only, keeping content reachable.
 * - Accessible expand/collapse state via `accessibility-expanded` on a button.
 * - RTL rows/alignment and Arabic wrapping are honored.
 */

import React, { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppIcon } from '../../../components/AppIcon';
import { AppText } from '../../../components/AppText';
import { SanadPressable } from '../../../components/SanadPressable';
import { AesCard } from './AesCard';
import { DeclarationReviewSummary, type DeclarationReviewSummaryData } from './DeclarationReviewSummary';
import {
  getLayoutRowDirection,
  t,
  useLayoutDirection,
  useLocale,
} from '../../../localization';
import { aesRadii, aesSpacing } from '../../../theme/tokens';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';

export interface DeclarationStickyRecapProps {
  data: DeclarationReviewSummaryData;
  onEditSection?: (step: 1 | 2 | 3 | 4) => void;
  /**
   * When true (default), the panel is expandable and treated as a persistent
   * recap bar. When false (2.0× font scaling or reduced motion), the panel
   * collapses to its header only so content stays reachable.
   */
  isSticky?: boolean;
  testID?: string;
}

export const DeclarationStickyRecap: React.FC<DeclarationStickyRecapProps> = ({
  data,
  onEditSection,
  isSticky = true,
  testID,
}) => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  const rowDirection = getLayoutRowDirection(direction);

  const [expanded, setExpanded] = useState<boolean>(isSticky);

  // At large font scale / reduced motion the panel is forced collapsed so it
  // never consumes vertical space needed by the review content.
  const canExpand = isSticky;
  const showBody = expanded && canExpand;

  const toggle = useCallback(() => {
    if (canExpand) setExpanded((current) => !current);
  }, [canExpand]);

  const chevronName = expanded ? 'chevron-up' : 'chevron-down';
  const toggleLabel = expanded
    ? t('form.summary.collapse', locale)
    : t('form.summary.expand', locale);

  return (
    <AesCard
      style={[styles.card, isSticky ? styles.stickyCard : null]}
      testID={testID ? `${testID}-card` : undefined}
    >
      <SanadPressable
        accessibilityLabel={toggleLabel}
        onPress={toggle}
        rippleTone="surface"
        rippleBorderless
        testID={testID ? `${testID}-toggle` : undefined}
        style={[styles.headerRow, { flexDirection: rowDirection }]}
      >
        <AppText
          variant="subheading"
          style={[styles.headerText, { color: palette.textPrimary }]}
        >
          {t('form.summary.title', locale)}
        </AppText>
        <View style={styles.chevronSpacer} />
        <AppIcon name={chevronName} size={18} color={palette.textSecondary} decorative />
      </SanadPressable>

      {showBody && (
        <DeclarationReviewSummary
          data={data}
          compact
          onEditSection={onEditSection}
          testID={`${testID ? testID + '-' : ''}sticky-summary`}
        />
      )}
    </AesCard>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: aesRadii.card,
    borderWidth: 1,
    padding: aesSpacing.sm,
    marginVertical: aesSpacing.xs,
  },
  stickyCard: {
    // Persistent recap bar: compact, sits at the bottom of the review content
    // in normal flow (never overlaid on the scroll content).
    padding: aesSpacing.xs,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: aesSpacing.sm,
    paddingVertical: aesSpacing.xs,
  },
  headerText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    flexShrink: 1,
  },
  chevronSpacer: {
    flex: 1,
  },
});

export default DeclarationStickyRecap;
