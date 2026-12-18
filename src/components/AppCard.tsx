import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { shapes, spacing } from '../theme/tokens';
import { useTheme } from '../theme/ThemeContext';
import { SanadPressable } from './SanadPressable';

/**
 * Shared low-level surface card.
 * Workflow screens across AES Guardian and Academy primarily use `AesCard`.
 */
export interface AppCardProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  onPress?: () => void;
  variant?: 'elevated' | 'outlined' | 'flat';
}

export const AppCard: React.FC<AppCardProps> = ({
  children,
  style,
  onPress,
  variant = 'outlined',
}) => {
  const { colors } = useTheme();

  const cardStyle = [
    styles.card,
    { backgroundColor: variant === 'flat' ? colors.muted : colors.card },
    variant === 'outlined' && { borderWidth: 1, borderColor: colors.border },
    variant === 'elevated' && styles.elevated,
    style,
  ];

  if (onPress) {
    return (
      <SanadPressable
        accessibilityRole="button"
        style={cardStyle}
        onPress={onPress}
        rippleTone="surface"
        pressedOpacity={0.86}
      >
        {children}
      </SanadPressable>
    );
  }

  return <View style={cardStyle}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: shapes.card,
    padding: spacing.cardPadding,
    marginVertical: spacing.xs,
  },
  elevated: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
});
