import React, { useCallback, useState } from 'react';
import Animated from 'react-native-reanimated';
import {
  Pressable,
  StyleSheet,
  View,
  ViewStyle,
  type StyleProp,
} from 'react-native';
import { AnimatedAppIcon } from './AnimatedAppIcon';
import { AppText } from './AppText';
import {
  getLayoutRowDirection,
  t,
  useLayoutDirection,
  useLocale,
} from '../localization';
import { useTheme } from '../theme/ThemeContext';
import { shapes, spacing } from '../theme/tokens';
import { usePressFeedback } from '../hooks/usePressFeedback';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface SanadAccordionProps {
  /** Visible header title. */
  title: string;
  /** Content shown when expanded, hidden when collapsed. */
  children: React.ReactNode;
  /** Controlled expansion state. When omitted, the component manages its own state. */
  expanded?: boolean;
  /** Initial expansion state for uncontrolled mode. Defaults to false. */
  defaultExpanded?: boolean;
  /** Disables toggling and marks the header as disabled. */
  disabled?: boolean;
  /** Callback fired when the expansion state changes. */
  onExpandChange?: (expanded: boolean) => void;
  /** Optional test ID prefix. */
  testID?: string;
  /** Accessibility label for the header button. Defaults to the title. */
  accessibilityLabel?: string;
  /** Accessibility hint for the header button. Defaults to expand/collapse hint. */
  accessibilityHint?: string;
  /** Additional container styles. */
  style?: StyleProp<ViewStyle>;
}

export const SanadAccordion: React.FC<SanadAccordionProps> = ({
  title,
  children,
  expanded: expandedProp,
  defaultExpanded = false,
  disabled = false,
  onExpandChange,
  testID = 'sanad-accordion',
  accessibilityLabel,
  accessibilityHint,
  style,
}) => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const { colors } = useTheme();
  const pressFeedback = usePressFeedback(disabled);

  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const expanded = expandedProp !== undefined ? expandedProp : internalExpanded;

  const handlePress = useCallback(() => {
    if (disabled) return;
    const next = !expanded;
    if (expandedProp !== undefined) {
      onExpandChange?.(next);
    } else {
      setInternalExpanded((prev) => {
        const n = !prev;
        onExpandChange?.(n);
        return n;
      });
    }
  }, [disabled, expanded, expandedProp, onExpandChange]);

  const hint = accessibilityHint
    ?? (expanded ? t('sanad.accordion.collapse', locale) : t('sanad.accordion.expand', locale));

  return (
    <View style={[styles.container, style]} testID={testID}>
      <AnimatedPressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? title}
        accessibilityHint={hint}
        accessibilityState={{ expanded, disabled }}
        disabled={disabled}
        onPress={handlePress}
        onPressIn={pressFeedback.onPressIn}
        onPressOut={pressFeedback.onPressOut}
        testID={`${testID}-header`}
        style={[
          styles.header,
          { flexDirection: getLayoutRowDirection(direction) },
          pressFeedback.animatedStyle,
        ]}
      >
        <View style={styles.titleRow}>
          <AppText
            variant="label"
            style={[styles.title, { color: colors.foreground }]}
            numberOfLines={2}
          >
            {title}
          </AppText>
        </View>
        <AnimatedAppIcon
          name="chevron-down"
          animationName="chevron-rotate"
          active={expanded}
          size={20}
          color={colors.foreground}
          decorative
          testID={`${testID}-chevron`}
        />
      </AnimatedPressable>
      {expanded && (
        <View style={styles.content} testID={`${testID}-content`}>
          {children}
        </View>
      )}
    </View>
  );
};

SanadAccordion.displayName = 'SanadAccordion';

const styles = StyleSheet.create({
  container: {
    borderRadius: shapes.card,
    borderWidth: 1,
    borderColor: '#e0d6c9',
    overflow: 'hidden',
    marginVertical: spacing.xs,
  },
  header: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    minHeight: spacing.minTouchTarget,
    backgroundColor: '#f8f5f0',
  },
  titleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontWeight: '600',
    flexShrink: 1,
    marginEnd: spacing.sm,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
});
