import React from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
  useAnimatedStyle,
} from 'react-native-reanimated';
import AppText from '../../../components/AppText';
import { SanadPressable } from '../../../components/SanadPressable';
import { t, useLocale } from '../../../localization';
import { spacing } from '../../../theme/tokens';
import { useTheme } from '../../../theme/ThemeContext';
import { motionDuration } from '../../../hooks/useMotion';
import { triggerTactileFeedback } from '../../../utils/haptics';
import {
  AcademyFavoriteTarget,
  useAcademyFavoritesStore,
} from '../favorites';

interface AcademyFavoriteToggleProps {
  target: AcademyFavoriteTarget;
  testID?: string;
}

export const AcademyFavoriteToggle: React.FC<AcademyFavoriteToggleProps> = ({
  target,
  testID = 'academy-favorite-toggle',
}) => {
  const locale = useLocale();
  const { colors } = useTheme();
  const isFavorite = useAcademyFavoritesStore((state) =>
    state.favorites.some((favorite) =>
      favorite.type === target.type && favorite.id === target.id,
    ),
  );
  const toggleFavorite = useAcademyFavoritesStore((state) => state.toggleFavorite);
  const labelKey = isFavorite ? 'academy.favorites.remove' : 'academy.favorites.add';
  const reducedMotion = useReducedMotion();
  const feedbackScale = useSharedValue(1);

  const feedbackStyle = useAnimatedStyle(() => ({
    transform: [{ scale: feedbackScale.value }],
  }));

  const handleToggle = () => {
    const wasFavorite = useAcademyFavoritesStore.getState().favorites.some(
      (favorite) => favorite.type === target.type && favorite.id === target.id,
    );
    toggleFavorite(target);
    const isFavoriteNow = useAcademyFavoritesStore.getState().favorites.some(
      (favorite) => favorite.type === target.type && favorite.id === target.id,
    );
    if (wasFavorite !== isFavoriteNow) {
      triggerTactileFeedback('favorite');
      if (!reducedMotion) {
        feedbackScale.value = withSequence(
          withTiming(1.04, { duration: motionDuration.pressIn }),
          withTiming(1, { duration: motionDuration.pressOut }),
        );
      }
    }
  };

  return (
    <Animated.View style={[styles.feedbackContainer, feedbackStyle]}>
      <SanadPressable
        accessibilityRole="button"
        accessibilityLabel={t(labelKey, locale)}
        accessibilityState={{ selected: isFavorite }}
        onPress={handleToggle}
        pressedOpacity={0.86}
        rippleTone={isFavorite ? 'inverse' : 'surface'}
        clipRipple
        style={[
          styles.button,
          {
            backgroundColor: isFavorite ? colors.primary : colors.card,
            borderColor: colors.primary,
          },
        ]}
        testID={testID}
      >
        <AppText
          style={[
            styles.label,
            { color: isFavorite ? colors.primaryForeground : colors.primary },
          ]}
        >
          {t(labelKey, locale)}
        </AppText>
      </SanadPressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  feedbackContainer: {},
  button: {
    minHeight: spacing.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
  },
});
