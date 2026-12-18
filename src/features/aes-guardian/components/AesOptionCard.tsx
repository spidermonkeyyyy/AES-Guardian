/**
 * AES Guardian — Reusable Option Card Component
 *
 * Implements large selectable option cards with radio or checkbox indicator,
 * code badge slot, bold title, and descriptive subtitle per UI Blueprint
 * Section 5.1 & Section 5.2 (used in DemoAccountPickerScreen and form steps).
 */

import AppText from '../../../components/AppText';
import React, { useCallback, useState } from 'react';
import {
  Pressable,
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { AnimatedAppIcon } from '../../../components/AnimatedAppIcon';
import { useTriggerOnRisingEdge } from '../../../hooks/useTriggerOnRisingEdge';
import { usePressFeedback } from '../../../hooks/usePressFeedback';
import { getSanadRippleConfig } from '../../../components/SanadPressable';
import { useTheme } from '../../../theme/ThemeContext';
import {
  aesTypography,
  aesSpacing,
  aesRadii,
  aesShadows,
} from '../../../theme/tokens';
import { useAesThemePalette, type AesThemePalette } from '../../../theme/useAesThemePalette';
import {
  getLayoutTextAlign,
  useLayoutDirection,
} from '../../../localization';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type AesOptionCardVariant = 'radio' | 'checkbox';

export interface AesOptionCardProps {
  title: string;
  subtitle?: string;
  badgeCode?: string;
  selected: boolean;
  onPress: () => void;
  variant?: AesOptionCardVariant;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
}

export const AesOptionCard: React.FC<AesOptionCardProps> = ({
  title,
  subtitle,
  badgeCode,
  selected,
  onPress,
  variant = 'radio',
  disabled = false,
  style,
  testID,
  accessibilityLabel,
}) => {
  const { isDark } = useTheme();
  const aesThemeColors = useAesThemePalette();
  const styles = createStyles(aesThemeColors);
  const pressFeedback = usePressFeedback(disabled);
  const rippleConfig = getSanadRippleConfig({ isDark, tone: 'accent', disabled });
  const [checkTrigger, setCheckTrigger] = useState(0);
  const triggerCheck = useCallback(() => {
    setCheckTrigger((current) => current + 1);
  }, []);
  useTriggerOnRisingEdge(variant === 'checkbox' && selected, triggerCheck);

  const layoutDirection = useLayoutDirection();
  const rtl = layoutDirection === 'rtl';
  const textAlign = getLayoutTextAlign(layoutDirection);

  return (
    <AnimatedPressable
      style={[
        styles.container,
        rtl && styles.containerRtl,
        selected ? styles.selectedContainer : styles.unselectedContainer,
        disabled && styles.disabledContainer,
        style,
        pressFeedback.animatedStyle,
      ]}
      onPress={onPress}
      onPressIn={pressFeedback.onPressIn}
      onPressOut={pressFeedback.onPressOut}
      disabled={disabled}
      android_ripple={rippleConfig}
      testID={testID}
      accessibilityRole={variant === 'checkbox' ? 'checkbox' : 'radio'}
      accessibilityLabel={accessibilityLabel ?? `${title} - ${subtitle ?? ''}`}
      accessibilityState={{ selected, disabled }}
    >
      <View style={styles.indicatorSlot}>
        {variant === 'radio' ? (
          <View
            style={[
              styles.radioOuter,
              selected ? styles.radioOuterSelected : styles.radioOuterUnselected,
            ]}
          >
            {selected && <View style={styles.radioInner} />}
          </View>
        ) : (
          <View
            style={[
              styles.checkboxBox,
              selected ? styles.checkboxSelected : styles.checkboxUnselected,
            ]}
          >
            <AnimatedAppIcon
              name="check"
              size={14}
              color={aesThemeColors.textInverse}
              animationName="check-draw"
              active={selected}
              trigger={checkTrigger}
              style={{ opacity: selected ? 1 : 0 }}
              decorative
            />
          </View>
        )}
      </View>

      <View style={styles.contentColumn}>
        <View style={styles.titleRow}>
          {badgeCode ? (
            <View
              style={[
                styles.badge,
                selected ? styles.badgeSelected : styles.badgeUnselected,
              ]}
            >
              <AppText
                style={[
                  styles.badgeText,
                  selected && styles.badgeTextSelected,
                ]}
              >
                {badgeCode}
              </AppText>
            </View>
          ) : null}
          <AppText
            style={[
              styles.title,
              { textAlign },
              selected && styles.titleSelected,
            ]}
          >
            {title}
          </AppText>
        </View>

        {subtitle ? (
          <AppText
            style={[
              styles.subtitle,
              { textAlign },
            ]}
          >
            {subtitle}
          </AppText>
        ) : null}
      </View>
    </AnimatedPressable>
  );
};

const createStyles = (aesThemeColors: AesThemePalette) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: aesThemeColors.surface,
    borderRadius: aesRadii.card,
    borderWidth: 1.5,
    padding: aesSpacing.cardPadding,
    marginVertical: aesSpacing.xs,
    ...aesShadows.card,
  },
  containerRtl: {
    flexDirection: 'row-reverse',
  },
  unselectedContainer: {
    borderColor: aesThemeColors.borderSubdued,
  },
  selectedContainer: {
    borderColor: aesThemeColors.accentGreen,
    backgroundColor: aesThemeColors.surface,
  },
  disabledContainer: {
    opacity: 0.5,
  },
  indicatorSlot: {
    marginTop: 2,
    marginEnd: aesSpacing.md,
  },
  contentColumn: {
    flex: 1,
    gap: aesSpacing.xs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: aesSpacing.sm,
  },
  badge: {
    paddingHorizontal: aesSpacing.sm,
    paddingVertical: 2,
    borderRadius: aesRadii.chip,
  },
  badgeUnselected: {
    backgroundColor: aesThemeColors.surfaceSubdued,
  },
  badgeSelected: {
    backgroundColor: aesThemeColors.accentGreenMuted,
  },
  badgeText: {
    ...aesTypography.code,
    fontSize: 11,
    color: aesThemeColors.textSecondary,
    fontWeight: '600',
  },
  badgeTextSelected: {
    color: aesThemeColors.accentGreen,
  },
  title: {
    ...aesTypography.heading2,
    fontSize: 16,
    color: aesThemeColors.textPrimary,
  },
  titleSelected: {
    color: aesThemeColors.textPrimary,
    fontWeight: '700',
  },
  subtitle: {
    ...aesTypography.bodySmall,
    color: aesThemeColors.textSecondary,
    lineHeight: 18,
  },
  // Radio visual indicators
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterUnselected: {
    borderColor: aesThemeColors.borderStrong,
  },
  radioOuterSelected: {
    borderColor: aesThemeColors.accentGreen,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: aesThemeColors.accentGreen,
  },
  // Checkbox visual indicators
  checkboxBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxUnselected: {
    borderColor: aesThemeColors.borderStrong,
    backgroundColor: aesThemeColors.surface,
  },
  checkboxSelected: {
    borderColor: aesThemeColors.accentGreen,
    backgroundColor: aesThemeColors.accentGreen,
  },
});
