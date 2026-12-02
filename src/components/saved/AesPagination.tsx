import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppIcon } from '../AppIcon';
import AppText from '../AppText';
import { getLayoutRowDirection, useLayoutDirection, useLocale } from '../../localization';
import { useTheme } from '../../theme/ThemeContext';
import { aesRadii, aesSpacing } from '../../theme/tokens';

export interface AesPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  previousLabel: string;
  nextLabel: string;
  pageLabel: (page: number) => string;
  testID?: string;
}

function getVisiblePages(totalPages: number, currentPage: number): Array<number | 'ellipsis'> {
  const pages = new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1]);
  const visible = [...pages]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((left, right) => left - right);
  const result: Array<number | 'ellipsis'> = [];

  visible.forEach((page, index) => {
    if (index > 0 && page - visible[index - 1] > 1) result.push('ellipsis');
    result.push(page);
  });
  return result;
}

export const AesPagination: React.FC<AesPaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  previousLabel,
  nextLabel,
  pageLabel,
  testID,
}) => {
  const { colors } = useTheme();
  const direction = useLayoutDirection();
  const locale = useLocale();
  const rowDirection = getLayoutRowDirection(direction);
  const previousIcon = direction === 'rtl' ? 'forward-chevron' : 'back-chevron';
  const nextIcon = direction === 'rtl' ? 'back-chevron' : 'forward-chevron';
  const pages = getVisiblePages(totalPages, currentPage);
  const numberLocale = locale === 'ar' ? 'ar' : locale === 'en' ? 'en-GB' : 'fr-FR';

  if (totalPages <= 1) return null;

  return (
    <View
      style={[styles.container, { flexDirection: rowDirection }]}
      testID={testID}
      accessibilityRole="none"
    >
      <Pressable
        onPress={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        accessibilityRole="button"
        accessibilityLabel={previousLabel}
        accessibilityState={{ disabled: currentPage <= 1 }}
        style={[
          styles.button,
          { backgroundColor: colors.card, borderColor: colors.border },
          currentPage <= 1 && styles.disabledButton,
        ]}
        testID={testID ? `${testID}-previous` : undefined}
      >
        <AppIcon name={previousIcon} size={20} color={colors.foreground} decorative />
      </Pressable>

      {pages.map((page, index) =>
        page === 'ellipsis' ? (
          <View
            key={`ellipsis-${index}`}
            accessible={false}
            style={styles.ellipsis}
            testID={testID ? `${testID}-ellipsis-${index}` : undefined}
          >
            <AppText variant="body" tone="muted">…</AppText>
          </View>
        ) : (
          <Pressable
            key={page}
            onPress={() => onPageChange(page)}
            accessibilityRole="button"
            accessibilityLabel={pageLabel(page)}
            accessibilityState={{ selected: page === currentPage }}
            style={[
              styles.button,
              {
                backgroundColor: page === currentPage ? colors.primary : colors.card,
                borderColor: colors.border,
              },
            ]}
            testID={testID ? `${testID}-page-${page}` : undefined}
          >
            <AppText
              variant="bodyEmphasis"
              style={{
                color: page === currentPage ? colors.primaryForeground : colors.foreground,
                writingDirection: 'ltr',
                fontVariant: ['tabular-nums'],
              }}
            >
              {new Intl.NumberFormat(numberLocale).format(page)}
            </AppText>
          </Pressable>
        ),
      )}

      <Pressable
        onPress={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        accessibilityRole="button"
        accessibilityLabel={nextLabel}
        accessibilityState={{ disabled: currentPage >= totalPages }}
        style={[
          styles.button,
          { backgroundColor: colors.card, borderColor: colors.border },
          currentPage >= totalPages && styles.disabledButton,
        ]}
        testID={testID ? `${testID}-next` : undefined}
      >
        <AppIcon name={nextIcon} size={20} color={colors.foreground} decorative />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: aesSpacing.xs,
    paddingVertical: aesSpacing.md,
  },
  button: {
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: aesRadii.input,
    paddingHorizontal: aesSpacing.sm,
  },
  disabledButton: { opacity: 0.45 },
  ellipsis: {
    minWidth: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
