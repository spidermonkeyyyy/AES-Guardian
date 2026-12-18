import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AppText from '../../../components/AppText';
import { AppIcon } from '../../../components/AppIcon';
import { SanadPressable } from '../../../components/SanadPressable';
import { AesScreenHeader } from '../../aes-guardian/components';
import { getLayoutRowDirection, t, useLayoutDirection, useLocale } from '../../../localization';
import { RootStackParamList } from '../../../navigation/routes';
import { spacing } from '../../../theme/tokens';
import { useTheme } from '../../../theme/ThemeContext';
import { AcademyFavoriteToggle } from '../components/AcademyFavoriteToggle';
import { useAcademyFavoritesStore } from '../favorites';
import { getPublishedAcademyGlossaryTerms, findPublishedAcademyGlossaryTerm } from '../glossary';
import { PREVIEW_ACADEMY_CONTENT } from '../preview';
import { getAcademyTextLayout, getPublishedEligibleAcademyLessons, usePublishedAcademy } from '../usePublishedAcademy';
import { AcademyLandingScreen } from '../../aes-guardian/screens/AcademyLandingScreen';
import { AcademyLoadStateView } from './AcademyLoadStateView';
import { AcademyLessonReaderScreen } from './AcademyLessonReaderScreen';
import { AcademyGlossaryScreen } from './AcademyGlossaryScreen';
import { AcademyLocale } from '../types';

type AcademyNavigation = NativeStackNavigationProp<RootStackParamList>;

function navigateBackToAcademy(navigation: AcademyNavigation, previewMode = false): void {
  if (typeof navigation.canGoBack === 'function' ? navigation.canGoBack() : false) {
    navigation.goBack();
  } else {
    navigation.navigate('academy', previewMode ? { preview: true } : undefined);
  }
}

interface AcademyEntryLoadFallbackProps {
  title: string;
  state: 'loading' | 'error';
  onRetry: () => void;
  onBack: () => void;
  testID: string;
}

const AcademyEntryLoadFallback: React.FC<AcademyEntryLoadFallbackProps> = ({
  title,
  state,
  onRetry,
  onBack,
  testID,
}) => {
  const { colors } = useTheme();
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      <AesScreenHeader title={title} wrapText onBack={onBack} />
      <AcademyLoadStateView state={state} onRetry={onRetry} testID={testID} />
    </SafeAreaView>
  );
};

const AcademyFavoritesAction: React.FC = () => {
  const locale = useLocale();
  const direction = useLayoutDirection();
  const navigation = useNavigation<AcademyNavigation>();
  const { colors } = useTheme();
  return (
    <SanadPressable
      accessibilityRole="button"
      accessibilityLabel={t('academy.favorites.homeShortcut', locale)}
      onPress={() => navigation.navigate('academyFavorites')}
      pressedOpacity={0.86}
      rippleTone="surface"
      clipRipple
      style={[
        styles.homeShortcut,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          flexDirection: getLayoutRowDirection(direction),
        },
      ]}
      testID="academy-home-favorites-shortcut"
    >
      <AppIcon name="heart" size={18} color={colors.primary} decorative />
      <AppText style={[styles.homeShortcutText, { color: colors.primary }, getAcademyTextLayout(direction)]}>
        {t('academy.favorites.homeShortcut', locale)}
      </AppText>
    </SanadPressable>
  );
};

export const AcademyLandingWithFavoritesScreen: React.FC = () => {
  const { colors } = useTheme();
  const route = useRoute<import('@react-navigation/native').RouteProp<RootStackParamList, 'academy'>>();
  const locale = useLocale() as AcademyLocale;
  const previewMode = route.params?.preview === true;
  const favoritesCount = useAcademyFavoritesStore((value) => value.favorites.length);
  const { state } = usePublishedAcademy({
    previewPack: previewMode ? PREVIEW_ACADEMY_CONTENT : undefined,
  });
  const pack = state.status === 'ready' ? state.content.pack : undefined;
  const hasFavoriteTargets = useMemo(() => {
    if (!pack || previewMode) return false;
    return (
      favoritesCount > 0 ||
      getPublishedEligibleAcademyLessons(pack).length > 0 ||
      getPublishedAcademyGlossaryTerms(pack, locale).length > 0
    );
  }, [favoritesCount, locale, pack, previewMode]);

  return (
    <SafeAreaView edges={['bottom']} style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={styles.innerScreen}>
        <AcademyLandingScreen />
      </View>
      {state.status === 'ready' && !previewMode && hasFavoriteTargets ? (
        <View style={styles.contentActionPosition}>
          <AcademyFavoritesAction />
        </View>
      ) : null}
    </SafeAreaView>
  );
};

export const AcademyLessonWithFavoriteScreen: React.FC = () => {
  const { colors } = useTheme();
  const navigation = useNavigation<AcademyNavigation>();
  const route = useRoute<import('@react-navigation/native').RouteProp<RootStackParamList, 'academyLesson'>>();
  const locale = useLocale() as AcademyLocale;
  const previewMode = route.params?.preview === true;
  const { state, retry } = usePublishedAcademy({
    previewPack: previewMode ? PREVIEW_ACADEMY_CONTENT : undefined,
  });
  const pack = state.status === 'ready' ? state.content.pack : undefined;
  const favoriteTarget = useMemo(() => {
    if (!pack || previewMode || route.params?.revision) return undefined;
    const lesson = getPublishedEligibleAcademyLessons(pack).find((item) =>
      item.id === route.params?.lessonId && item.moduleId === route.params?.moduleId,
    );
    return lesson
      ? { type: 'lesson' as const, id: lesson.id, moduleId: lesson.moduleId }
      : undefined;
  }, [pack, previewMode, route.params?.lessonId, route.params?.moduleId, route.params?.revision]);

  if (state.status !== 'ready') {
    return (
      <AcademyEntryLoadFallback
        title={t('academy.title', locale)}
        state={state.status}
        onRetry={retry}
        onBack={() => navigateBackToAcademy(navigation, previewMode)}
        testID="academy-lesson-load-state"
      />
    );
  }

  return (
    <SafeAreaView edges={['bottom']} style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={styles.innerScreen}>
        <AcademyLessonReaderScreen />
      </View>
      {favoriteTarget ? (
        <View style={styles.contentActionPosition}>
          <AcademyFavoriteToggle target={favoriteTarget} testID="academy-lesson-favorite-toggle" />
        </View>
      ) : null}
    </SafeAreaView>
  );
};

export const AcademyGlossaryWithFavoriteScreen: React.FC = () => {
  const { colors } = useTheme();
  const navigation = useNavigation<AcademyNavigation>();
  const route = useRoute<import('@react-navigation/native').RouteProp<RootStackParamList, 'academyGlossary'>>();
  const locale = useLocale() as AcademyLocale;
  const { state, retry } = usePublishedAcademy();
  const pack = state.status === 'ready' ? state.content.pack : undefined;
  const favoriteTarget = useMemo(() => {
    if (!pack || !route.params?.termId) return undefined;
    const term = findPublishedAcademyGlossaryTerm(pack, route.params.termId, locale);
    if (!term || !getPublishedAcademyGlossaryTerms(pack, locale).some((item) => item.id === term.id)) {
      return undefined;
    }
    return { type: 'glossaryTerm' as const, id: term.id };
  }, [locale, pack, route.params?.termId]);

  if (state.status !== 'ready') {
    return (
      <AcademyEntryLoadFallback
        title={t('academy.glossary.title', locale)}
        state={state.status}
        onRetry={retry}
        onBack={() => navigateBackToAcademy(navigation)}
        testID="academy-glossary-load-state"
      />
    );
  }

  return (
    <SafeAreaView edges={['bottom']} style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={styles.innerScreen}>
        <AcademyGlossaryScreen />
      </View>
      {favoriteTarget ? (
        <View style={styles.contentActionPosition}>
          <AcademyFavoriteToggle target={favoriteTarget} testID="academy-glossary-favorite-toggle" />
        </View>
      ) : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  innerScreen: { flex: 1 },
  homeShortcut: {
    minHeight: spacing.minTouchTarget,
    borderWidth: 1,
    gap: spacing.xs,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
    paddingHorizontal: spacing.md,
  },
  homeShortcutText: { fontSize: 15, fontWeight: '700', lineHeight: 21 },
  contentActionPosition: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
  },
});
