import React, { useMemo, useState } from 'react';
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { AppIcon } from '../AppIcon';
import { AppText } from '../AppText';
import {
  formatIsoDateForLocale,
  formatIsoDateParts,
  formatIsoMonthForLocale,
  getIsoWeekday,
  parseIsoDate,
} from './dateOnly';
import {
  getLayoutRowDirection,
  getLayoutTextAlign,
  t,
  useLayoutDirection,
  useLocale,
} from '../../localization';
import { useTheme } from '../../theme/ThemeContext';
import { aesRadii, aesSpacing } from '../../theme/tokens';

export interface AesCalendarProps {
  value?: string;
  onSelect: (isoDate: string) => void;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

const LOCALE_TAG = { fr: 'fr-FR', en: 'en-GB', ar: 'ar' } as const;

export const AesCalendar: React.FC<AesCalendarProps> = ({
  value,
  onSelect,
  style,
  testID,
}) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const direction = useLayoutDirection();
  const validValue = value && parseIsoDate(value) ? parseIsoDate(value) : null;
  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    return {
      year: validValue?.year ?? now.getFullYear(),
      month: (validValue?.month ?? now.getMonth() + 1) - 1,
    };
  });

  const monthLabel = formatIsoMonthForLocale(cursor.year, cursor.month, locale);
  const weekdayLabels = useMemo(() => {
    const monday = new Date(Date.UTC(2024, 0, 1));
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(monday);
      date.setUTCDate(monday.getUTCDate() + index);
      return new Intl.DateTimeFormat(LOCALE_TAG[locale], {
        weekday: 'short',
        timeZone: 'UTC',
      }).format(date);
    });
  }, [locale]);

  const cells = useMemo(() => {
    const daysInMonth = new Date(Date.UTC(cursor.year, cursor.month + 1, 0)).getUTCDate();
    const mondayOffset = (getIsoWeekday(cursor.year, cursor.month + 1, 1) + 6) % 7;
    const count = Math.ceil((mondayOffset + daysInMonth) / 7) * 7;
    return Array.from({ length: count }, (_, index) => {
      const day = index - mondayOffset + 1;
      return day < 1 || day > daysInMonth
        ? null
        : { day, iso: formatIsoDateParts({ year: cursor.year, month: cursor.month + 1, day }) };
    });
  }, [cursor]);

  const shiftMonth = (delta: number) => {
    const next = new Date(Date.UTC(cursor.year, cursor.month + delta, 1));
    setCursor({ year: next.getUTCFullYear(), month: next.getUTCMonth() });
  };

  const previousMonthLabel = t('datePicker.previousMonth', locale);
  const nextMonthLabel = t('datePicker.nextMonth', locale);
  const previousIcon = direction === 'rtl' ? 'forward-chevron' : 'back-chevron';
  const nextIcon = direction === 'rtl' ? 'back-chevron' : 'forward-chevron';
  const rowDirection = getLayoutRowDirection(direction);

  return (
    <View
      style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }, style]}
      testID={testID}
      accessibilityRole="none"
    >
      <View style={[styles.header, { flexDirection: rowDirection }]}>
        <Pressable
          onPress={() => shiftMonth(-1)}
          accessibilityRole="button"
          accessibilityLabel={previousMonthLabel}
          style={[styles.navButton, { backgroundColor: colors.muted }]}
          testID={testID ? `${testID}-previous-month` : undefined}
        >
          <AppIcon name={previousIcon} size={20} color={colors.foreground} decorative />
        </Pressable>
        <AppText
          variant="subheading"
          accessibilityRole="header"
          style={[styles.monthLabel, { color: colors.foreground, textAlign: getLayoutTextAlign(direction) }]}
        >
          {monthLabel}
        </AppText>
        <Pressable
          onPress={() => shiftMonth(1)}
          accessibilityRole="button"
          accessibilityLabel={nextMonthLabel}
          style={[styles.navButton, { backgroundColor: colors.muted }]}
          testID={testID ? `${testID}-next-month` : undefined}
        >
          <AppIcon name={nextIcon} size={20} color={colors.foreground} decorative />
        </Pressable>
      </View>

      <View style={[styles.weekRow, { flexDirection: rowDirection }]}>
        {weekdayLabels.map((label, index) => (
          <View key={`${label}-${index}`} style={styles.weekdayCell}>
            <AppText variant="caption" tone="muted" style={styles.weekdayText}>
              {label}
            </AppText>
          </View>
        ))}
      </View>

      <View style={[styles.grid, { flexDirection: rowDirection }]}>
        {cells.map((cell, index) => {
          if (!cell) {
            return <View key={`empty-${index}`} style={styles.dayCell} />;
          }
          const selected = value === cell.iso;
          const announcement = formatIsoDateForLocale(cell.iso, locale) ?? cell.iso;
          return (
            <Pressable
              key={cell.iso}
              onPress={() => onSelect(cell.iso)}
              hitSlop={{ top: 2, bottom: 2, left: 2, right: 2 }}
              accessibilityRole="button"
              accessibilityLabel={announcement}
              accessibilityState={{ selected }}
              style={[
                styles.dayCell,
                styles.dayButton,
                selected && { backgroundColor: colors.primary },
              ]}
              testID={testID ? `${testID}-day-${cell.iso}` : undefined}
            >
              <AppText
                variant="body"
                style={{
                  color: selected ? colors.primaryForeground : colors.foreground,
                  writingDirection: 'ltr',
                  fontVariant: ['tabular-nums'],
                }}
              >
                {cell.day}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: aesRadii.card,
    borderWidth: 1,
    padding: aesSpacing.xs,
    gap: aesSpacing.sm,
  },
  header: {
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: aesSpacing.xs,
  },
  navButton: {
    minWidth: 48,
    minHeight: 48,
    borderRadius: aesRadii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthLabel: { flex: 1, textAlign: 'center' },
  weekRow: { justifyContent: 'space-between' },
  weekdayCell: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekdayText: { textAlign: 'center' },
  grid: { flexWrap: 'wrap' },
  dayCell: {
    width: '14.2857%',
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayButton: { borderRadius: aesRadii.pill },
});
