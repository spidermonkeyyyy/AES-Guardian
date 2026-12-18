import React from 'react';
import { StyleSheet } from 'react-native';
import AppText from '../../../components/AppText';
import { SanadPressable } from '../../../components/SanadPressable';
import { getLayoutRowDirection, useLayoutDirection } from '../../../localization';
import { useAesThemePalette } from '../../../theme/useAesThemePalette';
import { getAcademyTextLayout } from '../usePublishedAcademy';

interface ActivityChoiceProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  testID: string;
  accessibilityRole?: 'radio' | 'checkbox' | 'button';
  accessibilityLabel?: string;
  disabled?: boolean;
}

export const ActivityChoice: React.FC<ActivityChoiceProps> = ({
  label,
  selected,
  onPress,
  testID,
  accessibilityRole = 'radio',
  accessibilityLabel = label,
  disabled = false,
}) => {
  const direction = useLayoutDirection();
  const palette = useAesThemePalette();
  return (
    <SanadPressable
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected, disabled }}
      onPress={onPress}
      disabled={disabled}
      disabledOpacity={0.6}
      pressedOpacity={0.86}
      rippleTone="surface"
      clipRipple
      style={[
        styles.choice,
        {
          flexDirection: getLayoutRowDirection(direction),
          backgroundColor: selected ? palette.banners.info.bg : palette.surface,
          borderColor: selected ? palette.primaryAction : palette.borderSubdued,
        },
      ]}
      testID={testID}
    >
      <AppText style={[styles.text, getAcademyTextLayout(direction)]}>{label}</AppText>
      {selected ? <AppText variant="label" tone="secondary">✓</AppText> : null}
    </SanadPressable>
  );
};

const styles = StyleSheet.create({
  choice: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  text: { flex: 1, lineHeight: 24 },
});
