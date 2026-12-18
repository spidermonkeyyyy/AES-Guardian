import React, { useCallback, useMemo } from 'react';
import { FlatList, StyleSheet, View, type ListRenderItem } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import AppText from '../../../components/AppText';
import { AppIcon } from '../../../components/AppIcon';
import { SanadPressable } from '../../../components/SanadPressable';
import { AesButton, AesScreenHeader } from '../../aes-guardian/components';
import { getLayoutRowDirection, getLayoutTextAlign, t, useLayoutDirection, useLocale } from '../../../localization';
import { RootStackParamList } from '../../../navigation/routes';
import { useTheme } from '../../../theme/ThemeContext';
import { spacing } from '../../../theme/tokens';
import { AcademyLoadStateView } from './AcademyLoadStateView';
import { usePublishedAcademy } from '../usePublishedAcademy';
import { AcademyLocale } from '../types';
import {
  AcademyFavorite,
  AcademyFavoriteTarget,
  useAcademyFavoritesStore,
} from '../favorites';
import { getVisibleAcademyFavorites, type VisibleAcademyFavorite } from '../favorite-eligibility';
import { triggerTactileFeedback } from '../../../utils/haptics';

type FavoritesNavigation = NativeStackNavigationProp<RootStackParamList>;

export const AcademyFavoritesScreen: React.FC = () => {
  const navigation = useNavigation<FavoritesNavigation>();
  const locale = useLocale() as AcademyLocale;
  const direction = useLayoutDirection();
  const { colors } = useTheme();
  const { state, retry } = usePublishedAcademy();
  const favorites = useAcademyFavoritesStore((state) => state.favorites);
  const touchFavorite = useAcademyFavoritesStore((state) => state.touchFavorite);
  const removeFavorite = useAcademyFavoritesStore((state) => state.removeFavorite);

  const pack = state.status === 'ready' ? state.content.pack : undefined;
  const visibleFavorites = useMemo(() => (
    pack ? getVisibleAcademyFavorites(pack, favorites, locale) : []
  ), [favorites, locale, pack]);

  const textStyle = useMemo(() => ({
    color: colors.foreground,
    textAlign: getLayoutTextAlign(direction),
    writingDirection: direction,
  } as const), [colors.foreground, direction]);
  const subtitleStyle = useMemo(() => ({
    ...textStyle,
    color: colors.mutedForeground,
  } as const), [colors.mutedForeground, textStyle]);

  const handleBack = useCallback(() => {
    if (typeof navigation.canGoBack === 'function' ? navigation.canGoBack() : false) {
      navigation.goBack();
    } else {
      navigation.navigate('academy');
    }
  }, [navigation]);

  const openFavorite = useCallback((favorite: AcademyFavorite) => {
    const target: AcademyFavoriteTarget = favorite.type === 'lesson'
      ? { type: 'lesson', id: favorite.id, moduleId: favorite.moduleId }
      : { type: 'glossaryTerm', id: favorite.id };
    touchFavorite(target);
    if (favorite.type === 'lesson') {
      navigation.navigate('academyLesson', {
        moduleId: favorite.moduleId,
        lessonId: favorite.id,
      });
    } else {
      navigation.navigate('academyGlossary', { termId: favorite.id });
    }
  }, [navigation, touchFavorite]);

  const removeFavoriteWithFeedback = useCallback((target: AcademyFavoriteTarget) => {
    const wasFavorite = useAcademyFavoritesStore.getState().favorites.some(
      (favorite) => favorite.type === target.type && favorite.id === target.id,
    );
    removeFavorite(target);
    const remainsFavorite = useAcademyFavoritesStore.getState().favorites.some(
      (favorite) => favorite.type === target.type && favorite.id === target.id,
    );
    if (wasFavorite && !remainsFavorite) {
      triggerTactileFeedback('favorite');
    }
  }, [removeFavorite]);

  const keyExtractor = useCallback(
    ({ favorite }: VisibleAcademyFavorite) => `${favorite.type}:${favorite.id}`,
    [],
  );

  const renderFavorite = useCallback<ListRenderItem<VisibleAcademyFavorite>>(({ item: { favorite, title, subtitle } }) => {
    const target: AcademyFavoriteTarget = favorite.type === 'lesson'
      ? { type: 'lesson', id: favorite.id, moduleId: favorite.moduleId }
      : { type: 'glossaryTerm', id: favorite.id };
    return (
      <View
        style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}
        testID={`academy-favorite-row-${favorite.type}-${favorite.id}`}
      >
        <SanadPressable
          accessibilityRole="button"
          accessibilityLabel={title}
          onPress={() => openFavorite(favorite)}
          pressedOpacity={0.86}
          rippleTone="surface"
          clipRipple
          style={[styles.openButton, { flexDirection: getLayoutRowDirection(direction) }]}
          testID={`academy-favorite-open-${favorite.type}-${favorite.id}`}
        >
          <View style={styles.copy}>
            <AppText style={[styles.rowTitle, textStyle]}>{title}</AppText>
            {favorite.type === 'glossaryTerm'
              ? <AppText style={subtitleStyle}>{t('academy.favorites.glossary', locale)}</AppText>
              : subtitle
                ? <AppText style={subtitleStyle}>{subtitle}</AppText>
                : null}
          </View>
          <AppIcon name="forward-chevron" size={18} color={colors.primary} decorative />
        </SanadPressable>
        <SanadPressable
          accessibilityRole="button"
          accessibilityLabel={t('academy.favorites.remove', locale)}
          onPress={() => removeFavoriteWithFeedback(target)}
          pressedOpacity={0.86}
          rippleTone="surface"
          clipRipple
          style={[styles.removeButton, { borderColor: colors.border }]}
          testID={`academy-favorite-remove-${favorite.type}-${favorite.id}`}
        >
          <AppText style={[styles.removeText, { color: colors.primary }]}>
            {t('academy.favorites.remove', locale)}
          </AppText>
        </SanadPressable>
      </View>
    );
  }, [colors.border, colors.card, colors.primary, direction, locale, openFavorite, removeFavoriteWithFeedback, subtitleStyle, textStyle]);

  const headerComponent = (
    <View
      style={[styles.noticeCard, { backgroundColor: colors.card, borderColor: colors.border }]}
      testID="academy-favorites-session-notice"
    >
      <AppText style={[styles.description, subtitleStyle]}>
        {t('academy.favorites.sessionNotice', locale)}
      </AppText>
    </View>
  );

  if (state.status !== 'ready') {
    return (
      <SafeAreaView
        edges={['top', 'left', 'right', 'bottom']}
        style={[styles.root, { backgroundColor: colors.background }]}
      >
        <AesScreenHeader
          title={t('academy.favorites.title', locale)}
          wrapText
          onBack={handleBack}
          testID="academy-favorites-header"
        />
        <AcademyLoadStateView
          state={state.status}
          onRetry={retry}
          testID="academy-favorites-load-state"
        />
      </SafeAreaView>
    );
  }

  const emptyComponent = (
    <View style={[styles.emptyState, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <AppText style={[styles.emptyTitle, textStyle]}>
        {t('academy.favorites.emptyTitle', locale)}
      </AppText>
      <AppText style={subtitleStyle}>
        {t('academy.favorites.emptyDescription', locale)}
      </AppText>
      <AesButton
        title={t('academy.lesson.backToAcademy', locale)}
        variant="outline"
        onPress={handleBack}
        testID="academy-favorites-empty-back"
      />
    </View>
  );

  return (
    <SafeAreaView
      edges={['top', 'left', 'right', 'bottom']}
      style={[styles.root, { backgroundColor: colors.background }]}
      testID="academy-favorites-screen"
    >
      <AesScreenHeader
        title={t('academy.favorites.title', locale)}
        wrapText
        onBack={handleBack}
        testID="academy-favorites-header"
      />
      <FlatList
        data={visibleFavorites}
        keyExtractor={keyExtractor}
        renderItem={renderFavorite}
        ListHeaderComponent={headerComponent}
        ListEmptyComponent={emptyComponent}
        contentContainerStyle={styles.content}
        initialNumToRender={12}
        maxToRenderPerBatch={10}
        windowSize={7}
        testID="academy-favorites-list"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: spacing.md, paddingBottom: spacing.xxl, gap: spacing.sm },
  noticeCard: { borderWidth: 1, borderRadius: 14, padding: spacing.sm, marginBottom: spacing.xs },
  description: { fontSize: 14, lineHeight: 21 },
  emptyState: { borderWidth: 1, borderRadius: 16, padding: spacing.md, gap: spacing.sm },
  emptyTitle: { fontSize: 17, fontWeight: '700', lineHeight: 24 },
  row: { borderWidth: 1, borderRadius: 14, padding: spacing.sm, gap: spacing.xs },
  openButton: { minHeight: spacing.minTouchTarget, alignItems: 'center', paddingHorizontal: spacing.xs },
  copy: { flex: 1, gap: 3 },
  rowTitle: { fontSize: 16, fontWeight: '700', lineHeight: 22 },
  removeButton: { minHeight: spacing.minTouchTarget, borderWidth: 1, borderRadius: 10, paddingHorizontal: spacing.sm, justifyContent: 'center', alignSelf: 'flex-start' },
  removeText: { fontSize: 13, fontWeight: '700', lineHeight: 18 },
});
