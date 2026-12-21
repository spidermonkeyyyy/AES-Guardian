/**
 * SANAD — Accessible Chip Group Primitive
 *
 * Consolidates duplicated chip treatments across DeclarationListScreen,
 * AcademyReferencesScreen, and AcademySearchScreen into one accessible,
 * reduced-motion-safe disclosure primitive. Supports single and multiple
 * selection, disabled options, optional leading icons, stable values and
 * change callbacks.
 *
 * Selection state does not rely on color alone: selected chips show a visible
 * check indicator alongside the label.
 */

import React, { useCallback, useMemo } from 'react';
import Animated from 'react-native-reanimated';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { AppIcon } from './AppIcon';
import { AppText } from './AppText';
import {
  getLayoutRowDirection,
  useLayoutDirection,
} from '../localization';
import { useTheme } from '../theme/ThemeContext';
import { aesSpacing, shapes } from '../theme/tokens';
import { usePressFeedback } from '../hooks/usePressFeedback';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const DEFAULT_CHIP_MIN_HEIGHT = 48;
const CHECK_ICON_SIZE = 16;

export interface SanadChipOption {
  /** Stable selection value. */
  value: string;
  /** Visible chip label (pre-translated by the caller). */
  label: string;
  /** Optional leading icon. */
  icon?: React.ReactNode;
  /** Disables this individual chip. */
  disabled?: boolean;
}

export interface SanadChipGroupProps {
  /** Selection mode: single (one active chip) or multiple (any number active). */
  mode: 'single' | 'multiple';
  /** Controlled selected value(s). */
  value: string | string[];
  /** Callback fired when selection changes. */
  onValueChange: (value: string | string[]) => void;
  /** Chip options. */
  options: SanadChipOption[];
  /** Disables every chip in the group. */
  disabled?: boolean;
  /** Container test ID. Chip test IDs are derived as `${testID}-${value}`. */
  testID?: string;
  /** Layout orientation. Defaults to horizontal. */
  orientation?: 'horizontal' | 'vertical';
}

function chipTestId(groupTestId: string | undefined, value: string): string | undefined {
  if (!groupTestId) return undefined;
  return `${groupTestId}-${value}`;
}

/** Individual chip rendered inside SanadChipGroup. */
function SanadChipItem({
  option,
  selected,
  disabled,
  onValueChange,
  groupTestId,
  direction,
  colors,
}: {
  option: SanadChipOption;
  selected: boolean;
  disabled: boolean;
  onValueChange: (value: string) => void;
  groupTestId: string | undefined;
  direction: 'ltr' | 'rtl';
  colors: ReturnType<typeof useTheme>['colors'];
}) {
  const chipDisabled = Boolean(disabled || option.disabled);
  const pressFeedback = usePressFeedback(chipDisabled);
  const chipId = chipTestId(groupTestId, option.value);

  const handlePress = useCallback(() => {
    if (chipDisabled) return;
    onValueChange(option.value);
  }, [chipDisabled, onValueChange, option.value]);

  const baseStyle: ViewStyle = {
    minHeight: DEFAULT_CHIP_MIN_HEIGHT,
    flexShrink: 0,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: direction === 'rtl' ? 'row-reverse' : 'row',
    borderWidth: 1,
    borderRadius: shapes.pill,
    paddingHorizontal: aesSpacing.sm,
    paddingVertical: aesSpacing.xs,
  };

  const activeStyle: ViewStyle = {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  };

  const inactiveStyle: ViewStyle = {
    backgroundColor: colors.card,
    borderColor: colors.border,
  };

  const textColor = selected ? colors.primaryForeground : colors.foreground;

  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityLabel={
        option.icon && !option.label ? option.value : option.label
      }
      accessibilityState={{ selected, disabled: chipDisabled }}
      disabled={chipDisabled}
      onPress={handlePress}
      onPressIn={pressFeedback.onPressIn}
      onPressOut={pressFeedback.onPressOut}
      testID={chipId}
      style={[
        styles.chip,
        baseStyle,
        selected ? activeStyle : inactiveStyle,
        pressFeedback.animatedStyle,
      ]}
    >
      {option.icon && direction === 'ltr' ? (
        <View style={styles.iconLeading}>{option.icon}</View>
      ) : null}
      <AppText
        variant="label"
        style={[
          styles.chipText,
          { color: textColor },
          direction === 'rtl' && styles.textRtl,
        ]}
        numberOfLines={1}
        allowFontScaling
      >
        {option.label}
      </AppText>
      {option.icon && direction === 'rtl' ? (
        <View style={styles.iconTrailing}>{option.icon}</View>
      ) : null}
      {selected && !chipDisabled && (
        <AppIcon
          name="check"
          size={CHECK_ICON_SIZE}
          color={colors.primaryForeground}
          decorative
          testID={chipId ? `${chipId}-check` : undefined}
          style={styles.checkIcon}
        />
      )}
    </AnimatedPressable>
  );
}

SanadChipItem.displayName = 'SanadChipItem';

export const SanadChipGroup: React.FC<SanadChipGroupProps> = ({
  mode,
  value,
  onValueChange,
  options,
  disabled = false,
  testID,
  orientation = 'horizontal',
}) => {
  const direction = useLayoutDirection();
  const { colors } = useTheme();

  const selectedValues = useMemo(() => {
    if (Array.isArray(value)) return new Set(value);
    return value !== undefined ? new Set([value]) : new Set<string>();
  }, [value]);

  const isSelected = useCallback(
    (optionValue: string) => selectedValues.has(optionValue),
    [selectedValues],
  );

  const handleChipPress = useCallback(
    (optionValue: string) => {
      if (disabled) return;
      if (mode === 'single') {
        onValueChange(optionValue);
      } else {
        const current = Array.isArray(value) ? new Set(value) : new Set([value]);
        if (current.has(optionValue)) current.delete(optionValue);
        else current.add(optionValue);
        onValueChange(Array.from(current));
      }
    },
    [disabled, mode, onValueChange, value],
  );

  const rowDirection = getLayoutRowDirection(direction);

  const chipNodes = options.map((option) => {
    const selected = isSelected(option.value);

    return (
      <SanadChipItem
        key={option.value}
        option={option}
        selected={selected}
        disabled={disabled}
        onValueChange={handleChipPress}
        groupTestId={testID}
        direction={direction}
        colors={colors}
      />
    );
  });

  if (orientation === 'horizontal') {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[styles.container, styles.horizontalContainer]}
        contentContainerStyle={[
          styles.chipBarContent,
          { flexDirection: rowDirection, gap: aesSpacing.xs },
        ]}
        testID={testID}
      >
        {chipNodes}
      </ScrollView>
    );
  }

  return (
    <View
      style={[styles.container, styles.verticalContainer]}
      testID={testID}
    >
      <View style={styles.chipBarContent}>{chipNodes}</View>
    </View>
  );
};

SanadChipGroup.displayName = 'SanadChipGroup';

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'transparent',
  },
  horizontalContainer: {
    flexGrow: 0,
  },
  verticalContainer: {
    flexGrow: 0,
  },
  chipBarContent: {
    paddingHorizontal: aesSpacing.screenHorizontal,
    paddingVertical: aesSpacing.sm,
  },
  chip: {
    minHeight: DEFAULT_CHIP_MIN_HEIGHT,
    flexShrink: 0,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: shapes.pill,
    paddingHorizontal: aesSpacing.sm,
    paddingVertical: aesSpacing.xs,
  },
  chipText: {
    fontWeight: '600',
    flexShrink: 1,
  },
  iconLeading: {
    marginEnd: aesSpacing.xs,
  },
  iconTrailing: {
    marginStart: aesSpacing.xs,
  },
  checkIcon: {
    marginStart: aesSpacing.xs,
  },
  textRtl: {
    textAlign: 'right',
  },
});
