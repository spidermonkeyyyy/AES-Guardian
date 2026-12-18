import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { spacing } from '../theme/tokens';
import { useTheme } from '../theme/ThemeContext';
import { AppIcon } from './AppIcon';
import { AppText } from './AppText';
import { SanadPressable } from './SanadPressable';
import { isRTL, useLocale, t } from '../localization';

/**
 * Shared compact navigation bar header.
 * Workflow and Academy screens canonically use `AesScreenHeader`.
 */
export interface AppHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBackPress?: () => void;
  rightAction?: React.ReactNode;
  style?: ViewStyle;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  onBackPress,
  rightAction,
  style,
}) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const rtl = isRTL(locale);

  return (
    <View
      style={[
        styles.headerContainer,
        {
          backgroundColor: colors.background,
          borderBottomColor: colors.border,
          flexDirection: rtl ? 'row-reverse' : 'row',
        },
        style,
      ]}
    >
      <View style={[styles.leftRow, { flexDirection: rtl ? 'row-reverse' : 'row' }]}>
        {showBack && (
          <SanadPressable
            style={styles.backButton}
            onPress={onBackPress}
            accessibilityRole="button"
            accessibilityLabel={t('app.back', locale)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            rippleBorderless
            rippleRadius={24}
            pressedOpacity={0.78}
          >
            <AppIcon name={rtl ? 'arrow-right' : 'arrow-left'} size={22} />
          </SanadPressable>
        )}
        <View style={styles.titleContainer}>
          <AppText
            variant="title"
            numberOfLines={2}
            style={[
              styles.title,
              { textAlign: rtl ? 'right' : 'left', writingDirection: rtl ? 'rtl' : 'ltr' },
            ]}
          >
            {title}
          </AppText>
          {subtitle && (
            <AppText
              variant="caption"
              tone="muted"
              numberOfLines={2}
              style={[
                styles.subtitle,
                { textAlign: rtl ? 'right' : 'left', writingDirection: rtl ? 'rtl' : 'ltr' },
              ]}
            >
              {subtitle}
            </AppText>
          )}
        </View>
      </View>
      {rightAction && <View style={styles.rightContainer}>{rightAction}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screenPadding,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    width: spacing.minTouchTarget,
    height: spacing.minTouchTarget,
    marginEnd: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    flexShrink: 1,
  },
  subtitle: {
    marginTop: 2,
  },
  rightContainer: {
    marginStart: spacing.sm,
  },
});
