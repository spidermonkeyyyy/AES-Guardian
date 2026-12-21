import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { AppIcon, type AppIconName } from '../AppIcon';
import AppText from '../AppText';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  t,
  useLayoutDirection,
  useLocale,
} from '../../localization';
import { useTheme } from '../../theme/ThemeContext';
import { aesRadii, aesSpacing } from '../../theme/tokens';

export interface AesTimelineEntry {
  id: string;
  title: string;
  subtitle?: string;
  dateLabel: string;
  tone?: 'neutral' | 'info' | 'success' | 'warning';
  icon?: AppIconName;
}

export interface AesEventTimelineProps {
  items: AesTimelineEntry[];
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export const AesEventTimeline: React.FC<AesEventTimelineProps> = ({ items, style, testID }) => {
  const { colors } = useTheme();
  const direction = useLayoutDirection();
  const locale = useLocale();
  const rowDirection = getLayoutRowDirection(direction);
  const textAlign = getLayoutTextAlign(direction);

  return (
    <View style={[styles.root, style]} testID={testID} accessibilityRole="none">
      {items.map((item, index) => {
        const dotColor =
          item.tone === 'success'
            ? colors.success
            : item.tone === 'warning'
              ? colors.warning
              : item.tone === 'info'
                ? colors.info
                : colors.primary;
        const toneLabel = t(`timeline.tone.${item.tone}`, locale);
        const accessibleLabel = [item.title, toneLabel, item.dateLabel, item.subtitle]
          .filter(Boolean)
          .join(', ');

        return (
          <View
            key={item.id}
            style={[styles.row, { flexDirection: rowDirection }]}
            accessible
            accessibilityRole="text"
            accessibilityLabel={accessibleLabel}
            testID={testID ? `${testID}-entry-${item.id}` : undefined}
          >
            <View style={styles.rail} accessible={false}>
              <View style={[styles.dot, { backgroundColor: dotColor }]}>
                <AppIcon
                  name={item.icon ?? 'clock'}
                  size={12}
                  color={colors.primaryForeground}
                  decorative
                />
              </View>
              {index < items.length - 1 ? (
                <View style={[styles.line, { backgroundColor: colors.border }]} />
              ) : null}
            </View>
            <View
              style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
              testID={testID ? `${testID}-card-${item.id}` : undefined}
            >
              <View style={[styles.topLine, { flexDirection: rowDirection }]}>
                <AppText variant="bodyEmphasis" style={{ flex: 1, textAlign }}>
                  {item.title}
                </AppText>
                <AppText
                  variant="caption"
                  tone="muted"
                  style={{ writingDirection: direction, fontVariant: ['tabular-nums'] }}
                >
                  {item.dateLabel}
                </AppText>
              </View>
              {item.subtitle ? (
                <AppText variant="caption" tone="muted" style={{ textAlign }}>
                  {item.subtitle}
                </AppText>
              ) : null}
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  root: { gap: aesSpacing.xs },
  row: { gap: aesSpacing.md, alignItems: 'stretch' },
  rail: { alignItems: 'center', width: 24 },
  dot: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  line: { flex: 1, width: 2, marginVertical: 4 },
  card: {
    flex: 1,
    borderWidth: 1,
    borderRadius: aesRadii.input,
    padding: aesSpacing.md,
    gap: 4,
    marginBottom: aesSpacing.sm,
  },
  topLine: { alignItems: 'center', justifyContent: 'space-between', gap: aesSpacing.sm },
});
