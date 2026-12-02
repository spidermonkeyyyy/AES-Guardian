import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import AppText from '../../../components/AppText';
import { useLayoutDirection } from '../../../localization';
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
    <TouchableOpacity
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected, disabled }}
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.choice,
        {
          backgroundColor: selected ? palette.banners.info.bg : palette.surface,
          borderColor: selected ? palette.primaryAction : palette.borderSubdued,
        },
      ]}
      testID={testID}
    >
      <AppText style={[styles.text, getAcademyTextLayout(direction)]}>{label}</AppText>
      {selected ? <AppText variant="label" tone="secondary">✓</AppText> : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  choice: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  text: { flex: 1, lineHeight: 24 },
});
