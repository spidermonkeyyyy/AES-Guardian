import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { FlatList, StyleSheet, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AcademyFavoritesScreen } from '../screens/AcademyFavoritesScreen';
import {
  AcademyGlossaryWithFavoriteScreen,
  AcademyLandingWithFavoritesScreen,
  AcademyLessonWithFavoriteScreen,
} from '../screens/AcademyFavoritesEntryScreens';
import { getVisibleAcademyFavorites, type VisibleAcademyFavorite } from '../favorite-eligibility';
import {
  sortAcademyFavoritesByRecency,
  useAcademyFavoritesStore,
} from '../favorites';
import { getPublishedEligibleAcademyLessons } from '../usePublishedAcademy';
import * as AcademyLoader from '../loader';
import * as UsePublishedAcademy from '../usePublishedAcademy';
import { loadBundledAcademy } from '../loader';
import { BUNDLED_ACADEMY_CONTENT } from '../modules';
import { useAcademyProgressStore } from '../learner-progress';
import { getLocale, setLocale, SUPPORTED_LOCALES, t, translations } from '../../../localization';
import { THEME_STORAGE_KEY, ThemeProvider } from '../../../theme/ThemeContext';
import { getThemeColors } from '../../../theme/tokens/colors';
import { canGuestEnterRoute, canRoleEnterRoute, isPublicAcademyRoute } from '../../../navigation/academy-access';
import { AcademyLocale } from '../types';
import { triggerTactileFeedback } from '../../../utils/haptics';
import { AcademyContentLoadError, loadPublishedAcademyContent } from '../loader';
import type { AcademyContentPack } from '../types';
import { AcademyFavoriteToggle } from '../components/AcademyFavoriteToggle';

jest.mock('../../../utils/haptics', () => ({
  triggerTactileFeedback: jest.fn(),
}));

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.useReducedMotion = () => mockReducedMotion;
  Reanimated.withSequence = jest.fn((...values: unknown[]) => values[values.length - 1]);
  Reanimated.withTiming = jest.fn((value: unknown) => value);
  return Reanimated;
});

const mockNavigate = jest.fn();
const mockGoBack = jest.fn();
let mockRouteParams: Record<string, unknown> = {};
let mockReducedMotion = false;

jest.mock('@react-navigation/native', () => {
  const actualNavigation = jest.requireActual('@react-navigation/native');
  return {
    ...actualNavigation,
    useNavigation: () => ({
      navigate: mockNavigate,
      goBack: mockGoBack,
      canGoBack: () => true,
    }),
    useRoute: () => ({ params: mockRouteParams }),
  };
});

jest.mock('../../aes-guardian/screens/AcademyLandingScreen', () => {
  const { View } = require('react-native');
  return { AcademyLandingScreen: () => <View testID="mock-academy-landing" /> };
});

jest.mock('../screens/AcademyLessonReaderScreen', () => {
  const { View } = require('react-native');
  return { AcademyLessonReaderScreen: () => <View testID="mock-academy-lesson" /> };
});

jest.mock('../screens/AcademyGlossaryScreen', () => {
  const { View } = require('react-native');
  return { AcademyGlossaryScreen: () => <View testID="mock-academy-glossary" /> };
});

function renderFavorites() {
  return render(
    <ThemeProvider>
      <AcademyFavoritesScreen />
    </ThemeProvider>,
  );
}

function makePublishedParentFavoritesPack(): AcademyContentPack {
  const publishedParentId = 'module-supplementary-published';
  return {
    ...BUNDLED_ACADEMY_CONTENT,
    supportedLocales: ['fr', 'en', 'ar'],
    modules: [
      ...BUNDLED_ACADEMY_CONTENT.modules,
      {
        id: publishedParentId,
        title: { fr: 'Méthode d’apprentissage', en: 'Learning method', ar: 'منهجية التعلم' },
        description: { fr: 'Module parent publié synthétique.', en: 'Synthetic published parent module.', ar: 'وحدة أب منشورة.' },
        learningObjectives: [],
        objectiveIds: ['objective-active-retrieval'],
        lessonIds: [],
        plannedLessonIds: [],
        status: 'published',
        contentCategory: 'educational',
        review: {
          version: '1.0.0',
          publicationEvidence: [
            { category: 'technical', reviewerReference: 'FAV-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
            { category: 'editorial', reviewerReference: 'FAV-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
            { category: 'bilingual_linguistic', reviewerReference: 'FAV-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
            { category: 'nursing_educational', reviewerReference: 'FAV-TEST', reviewedAt: '2026-12-11', contentVersion: '1.0.0', status: 'approved' },
          ],
        },
      },
    ],
    lessons: BUNDLED_ACADEMY_CONTENT.lessons.map((item) =>
      item.id === 'lesson-active-retrieval'
        ? {
          ...item,
          moduleId: publishedParentId,
          status: 'published',
          sections: item.sections.map((section) => ({ ...section, status: 'published' as const })),
        }
        : item),
    activities: BUNDLED_ACADEMY_CONTENT.activities.map((item) =>
      item.id === 'activity-active-retrieval'
        ? { ...item, status: 'published' as const }
        : item),
    objectives: (BUNDLED_ACADEMY_CONTENT.objectives ?? []).map((item) =>
      item.id === 'objective-active-retrieval'
        ? { ...item, moduleId: publishedParentId, status: 'published' as const }
        : item),
  };
}

describe('Academy favorites', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    useAcademyFavoritesStore.getState().clearSession();
    useAcademyProgressStore.getState().clearSession();
    mockNavigate.mockClear();
    mockGoBack.mockClear();
    mockRouteParams = {};
    setLocale('fr');
    jest.clearAllMocks();
  });

  it('adds and removes a unique favorite without persistent storage', async () => {
    const target = { type: 'lesson' as const, id: 'lesson-1', moduleId: 'module-1' };
    const { addFavorite, removeFavorite } = useAcademyFavoritesStore.getState();
    addFavorite(target);
    addFavorite(target);
    expect(useAcademyFavoritesStore.getState().favorites).toHaveLength(1);

    removeFavorite(target);
    expect(useAcademyFavoritesStore.getState().favorites).toHaveLength(0);
    expect(await AsyncStorage.getAllKeys()).toEqual([]);
  });

  it('toggles a favorite and orders by latest favorite or access', () => {
    const first = { type: 'lesson' as const, id: 'lesson-a', moduleId: 'module-a' };
    const second = { type: 'lesson' as const, id: 'lesson-b', moduleId: 'module-b' };
    const store = useAcademyFavoritesStore.getState();
    store.toggleFavorite(first);
    store.toggleFavorite(second);
    expect(sortAcademyFavoritesByRecency(useAcademyFavoritesStore.getState().favorites).map(({ id }) => id))
      .toEqual(['lesson-b', 'lesson-a']);

    useAcademyFavoritesStore.getState().touchFavorite(first);
    expect(sortAcademyFavoritesByRecency(useAcademyFavoritesStore.getState().favorites).map(({ id }) => id))
      .toEqual(['lesson-a', 'lesson-b']);
    useAcademyFavoritesStore.getState().toggleFavorite(first);
    expect(useAcademyFavoritesStore.getState().favorites.map(({ id }) => id)).toEqual(['lesson-b']);
  });

  it('does not write favorite activity into Academy learning progress', () => {
    const before = useAcademyProgressStore.getState().byContentVersion;
    useAcademyFavoritesStore.getState().addFavorite({
      type: 'lesson',
      id: 'lesson-a',
      moduleId: 'module-a',
    });
    expect(useAcademyProgressStore.getState().byContentVersion).toBe(before);
  });

  it('clears favorites when the existing Academy session is reset', () => {
    const lesson = { type: 'lesson' as const, id: 'lesson-a', moduleId: 'module-a' };
    useAcademyFavoritesStore.getState().addFavorite(lesson);
    useAcademyProgressStore.getState().markModuleViewed('pack@1', 'module-a');
    useAcademyProgressStore.getState().clearSession();

    expect(useAcademyFavoritesStore.getState().favorites).toEqual([]);
    expect(useAcademyProgressStore.getState().byContentVersion).toEqual({});
  });

  it('includes only currently published and locale-available lesson or glossary targets', () => {
    const locale: AcademyLocale = 'fr';
    expect(getPublishedEligibleAcademyLessons(loadBundledAcademy({ locale }).pack)).toEqual([]);
    const pack = loadPublishedAcademyContent(makePublishedParentFavoritesPack(), { locale }).pack;
    const lessons = getPublishedEligibleAcademyLessons(pack);
    expect(lessons.length).toBeGreaterThan(0);
    const lesson = lessons[0];
    const favorite = {
      type: 'lesson' as const,
      id: lesson.id,
      moduleId: lesson.moduleId,
      lastTouchedOrder: 1,
    };
    expect(getVisibleAcademyFavorites(pack, [favorite], locale)).toHaveLength(1);

    const withdrawnPack = {
      ...pack,
      lessons: pack.lessons.map((item) =>
        item.id === lesson.id ? { ...item, status: 'withdrawn' as const } : item,
      ),
    };
    expect(getVisibleAcademyFavorites(withdrawnPack, [favorite], locale)).toEqual([]);

    const missingFavorite = {
      type: 'lesson' as const,
      id: 'missing-lesson',
      moduleId: 'missing-module',
      lastTouchedOrder: 2,
    };
    expect(getVisibleAcademyFavorites(pack, [missingFavorite], locale)).toEqual([]);

    const unpublishedTermPack = {
      ...pack,
      glossaryTerms: [{
        id: 'draft-term',
        status: 'draft' as const,
        term: { fr: 'Terme' },
        definition: { fr: 'Définition' },
        review: { version: '1' },
      }],
    };
    expect(getVisibleAcademyFavorites(unpublishedTermPack, [{
      type: 'glossaryTerm',
      id: 'draft-term',
      lastTouchedOrder: 1,
    }], locale)).toEqual([]);
  });

  it('excludes a lesson when its parent module is no longer published', () => {
    const locale: AcademyLocale = 'fr';
    const sourcePack = BUNDLED_ACADEMY_CONTENT;
    const lesson = sourcePack.lessons.find((item) =>
      sourcePack.modules.some((module) => module.id === item.moduleId),
    );
    if (!lesson) throw new Error('Expected bundled lesson to reference a module.');
    const parentModule = sourcePack.modules.find((item) => item.id === lesson.moduleId);
    if (!parentModule) throw new Error(`Missing parent module for ${lesson.id}.`);
    const publishedPack = {
      ...sourcePack,
      modules: sourcePack.modules.map((item) =>
        item.id === parentModule.id ? { ...item, status: 'published' as const } : item,
      ),
      lessons: sourcePack.lessons.map((item) =>
        item.id === lesson.id ? { ...item, status: 'published' as const } : item,
      ),
    };
    const favorite = {
      type: 'lesson' as const,
      id: lesson.id,
      moduleId: lesson.moduleId,
      lastTouchedOrder: 1,
    };
    expect(getVisibleAcademyFavorites(publishedPack, [favorite], locale)).toHaveLength(1);

    const withdrawnParentPack = {
      ...publishedPack,
      modules: publishedPack.modules.map((item) =>
        item.id === parentModule.id ? { ...item, status: 'withdrawn' as const } : item,
      ),
    };
    expect(getVisibleAcademyFavorites(withdrawnParentPack, [favorite], locale)).toEqual([]);
  });

  it('navigates to the existing lesson or glossary route and removes items in place', async () => {
    const locale: AcademyLocale = 'fr';
    const loaded = loadPublishedAcademyContent(makePublishedParentFavoritesPack(), { locale });
    const loaderSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(loaded);
    const lesson = getPublishedEligibleAcademyLessons(loaded.pack)[0];
    useAcademyFavoritesStore.getState().addFavorite({
      type: 'lesson',
      id: lesson.id,
      moduleId: lesson.moduleId,
    });

    const screen = renderFavorites();
    const open = await screen.findByTestId(`academy-favorite-open-lesson-${lesson.id}`);
    expect(screen.getByTestId(`academy-favorite-row-lesson-${lesson.id}`)).toBeTruthy();
    fireEvent.press(open);
    expect(mockNavigate).toHaveBeenCalledWith('academyLesson', {
      moduleId: lesson.id ? lesson.moduleId : lesson.moduleId,
      lessonId: lesson.id,
    });

    fireEvent.press(screen.getByTestId(`academy-favorite-remove-lesson-${lesson.id}`));
    await waitFor(() => expect(screen.queryByTestId(`academy-favorite-row-lesson-${lesson.id}`)).toBeNull());
    expect(triggerTactileFeedback).toHaveBeenCalledTimes(1);
    expect(triggerTactileFeedback).toHaveBeenCalledWith('favorite');
    loaderSpy.mockRestore();
  });

  it('exposes a public Home shortcut and eligible published-lesson favorite control', () => {
    const loaded = loadPublishedAcademyContent(makePublishedParentFavoritesPack(), { locale: 'fr' });
    const loaderSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(loaded);
    const home = render(
      <ThemeProvider>
        <AcademyLandingWithFavoritesScreen />
      </ThemeProvider>,
    );
    expect(home.getByTestId('academy-home-favorites-shortcut')).toBeTruthy();
    fireEvent.press(home.getByTestId('academy-home-favorites-shortcut'));
    expect(mockNavigate).toHaveBeenCalledWith('academyFavorites');
    home.unmount();

    const lesson = getPublishedEligibleAcademyLessons(loaded.pack)[0];
    mockRouteParams = {
      lessonId: lesson.id,
      moduleId: lesson.moduleId,
    };
    const screen = render(
      <ThemeProvider>
        <AcademyLessonWithFavoriteScreen />
      </ThemeProvider>,
    );
    const toggle = screen.getByTestId('academy-lesson-favorite-toggle');
    fireEvent.press(toggle);
    expect(useAcademyFavoritesStore.getState().favorites).toContainEqual({
      type: 'lesson',
      id: lesson.id,
      moduleId: lesson.moduleId,
      lastTouchedOrder: 1,
    });
    expect(triggerTactileFeedback).toHaveBeenCalledTimes(1);
    expect(triggerTactileFeedback).toHaveBeenCalledWith('favorite');

    fireEvent.press(screen.getByTestId('academy-lesson-favorite-toggle'));
    expect(useAcademyFavoritesStore.getState().favorites).toHaveLength(0);
    expect(triggerTactileFeedback).toHaveBeenCalledTimes(2);
    expect(triggerTactileFeedback).toHaveBeenLastCalledWith('favorite');
    loaderSpy.mockRestore();
  });

  it('provides a localized empty state in FR, EN, and AR', async () => {
    for (const locale of SUPPORTED_LOCALES) {
      setLocale(locale);
      const screen = renderFavorites();
      expect(await screen.findByText(t('academy.favorites.title', locale))).toBeTruthy();
      expect(await screen.findByText(t('academy.favorites.sessionNotice', locale))).toBeTruthy();
      expect(await screen.findByText(t('academy.favorites.emptyDescription', locale))).toBeTruthy();
      expect(translations[locale]['academy.favorites.homeShortcut'].trim()).not.toBe('');
      screen.unmount();
    }

    setLocale('ar');
    const screen = renderFavorites();
    expect(getLocale()).toBe('ar');
    expect(await screen.findByText(t('academy.favorites.title', 'ar'))).toBeTruthy();
  });

  it('shows a retryable load error instead of crashing when published content is invalid', async () => {
    const loadError = new AcademyContentLoadError(['Invalid source URL.']);
    const loaderSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy')
      .mockImplementation(() => { throw loadError; });
    try {
      const screen = renderFavorites();
      expect(await screen.findByTestId('academy-favorites-load-state-error')).toBeTruthy();
      fireEvent.press(screen.getByTestId('academy-favorites-load-state-retry'));
      await waitFor(() => expect(loaderSpy).toHaveBeenCalledTimes(2));
    } finally {
      loaderSpy.mockRestore();
    }
  });

  it('shows a retryable load error instead of throwing on Academy lesson and glossary entry wrappers when validation fails', async () => {
    const validLoaded = loadPublishedAcademyContent(makePublishedParentFavoritesPack(), { locale: 'fr' });
    const lesson = getPublishedEligibleAcademyLessons(validLoaded.pack)[0];
    expect(lesson).toBeDefined();
    mockRouteParams = {
      lessonId: lesson.id,
      moduleId: lesson.moduleId,
    };

    const loadError = new AcademyContentLoadError(['Invalid source URL.']);
    let shouldFail = true;
    const loaderSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockImplementation(() => {
      if (shouldFail) throw loadError;
      return validLoaded;
    });

    try {
      const lessonScreen = render(
        <ThemeProvider>
          <AcademyLessonWithFavoriteScreen />
        </ThemeProvider>,
      );
      expect(await lessonScreen.findByTestId('academy-lesson-load-state-error')).toBeTruthy();
      expect(lessonScreen.queryByTestId('mock-academy-lesson')).toBeNull();

      shouldFail = false;
      fireEvent.press(lessonScreen.getByTestId('academy-lesson-load-state-retry'));
      expect(await lessonScreen.findByTestId('mock-academy-lesson')).toBeTruthy();
      expect(await lessonScreen.findByTestId('academy-lesson-favorite-toggle')).toBeTruthy();
      lessonScreen.unmount();

      shouldFail = true;
      mockRouteParams = { termId: 'term-synthetic' };
      const glossaryScreen = render(
        <ThemeProvider>
          <AcademyGlossaryWithFavoriteScreen />
        </ThemeProvider>,
      );
      expect(await glossaryScreen.findByTestId('academy-glossary-load-state-error')).toBeTruthy();
      expect(glossaryScreen.queryByTestId('mock-academy-glossary')).toBeNull();

      shouldFail = false;
      fireEvent.press(glossaryScreen.getByTestId('academy-glossary-load-state-retry'));
      expect(await glossaryScreen.findByTestId('mock-academy-glossary')).toBeTruthy();
      glossaryScreen.unmount();
    } finally {
      loaderSpy.mockRestore();
    }
  });

  it('uses logical RTL rows and the existing system/light/dark theme palettes', async () => {
    setLocale('ar');
    const loadedAr = loadPublishedAcademyContent(makePublishedParentFavoritesPack(), { locale: 'ar' });
    const loaderSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(loadedAr);
    const lesson = getPublishedEligibleAcademyLessons(loadedAr.pack)[0];
    useAcademyFavoritesStore.getState().addFavorite({
      type: 'lesson',
      id: lesson.id,
      moduleId: lesson.moduleId,
    });
    const arabic = renderFavorites();
    expect(StyleSheet.flatten(
      (await arabic.findByTestId(`academy-favorite-open-lesson-${lesson.id}`)).props.style,
    ).flexDirection).toBe('row-reverse');
    arabic.unmount();
    loaderSpy.mockRestore();

    for (const mode of ['system', 'light', 'dark'] as const) {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
      const screen = renderFavorites();
      await waitFor(() => {
        const backgroundColor = StyleSheet.flatten(
          screen.getByTestId('academy-favorites-screen').props.style,
        ).backgroundColor;
        const isDark = mode === 'dark';
        expect(backgroundColor).toBe(getThemeColors(isDark).background);
      });
      screen.unmount();
    }
  });

  it('keeps the Favorites route public for guests and all existing roles', () => {
    expect(isPublicAcademyRoute('academyFavorites')).toBe(true);
    expect(canGuestEnterRoute('academyFavorites')).toBe(true);
    for (const role of ['exposed_professional', 'oh_professional', 'admin_reviewer', 'quality_staff'] as const) {
      expect(canRoleEnterRoute('academyFavorites', role)).toBe(true);
    }
  });

  it('virtualizes growing favorites via FlatList while preserving recency order, removal, Arabic RTL, and N1 scaling', async () => {
    setLocale('ar');
    const loaded = loadPublishedAcademyContent(makePublishedParentFavoritesPack(), { locale: 'ar' });
    const seedLesson = getPublishedEligibleAcademyLessons(loaded.pack)[0];
    expect(seedLesson).toBeDefined();

    const expandedLessons = Array.from({ length: 15 }, (_, idx) => ({
      ...seedLesson,
      id: `${seedLesson.id}-n4-${idx + 1}`,
      title: {
        ...seedLesson.title,
        fr: `Leçon N4 ${idx + 1}`,
        en: `N4 Lesson ${idx + 1}`,
        ar: `درس ${idx + 1}`,
      },
    }));
    const expandedIds = expandedLessons.map((lesson) => lesson.id);
    const expandedPack = {
      ...loaded.pack,
      modules: loaded.pack.modules.map((module) =>
        module.id === seedLesson.moduleId
          ? { ...module, lessonIds: [...module.lessonIds, ...expandedIds] }
          : module,
      ),
      supplementaryLessonIds: seedLesson.curriculumScope === 'supplementary'
        ? [...(loaded.pack.supplementaryLessonIds ?? []), ...expandedIds]
        : loaded.pack.supplementaryLessonIds,
      lessons: [...loaded.pack.lessons, ...expandedLessons],
    };
    const loaderSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue({
      ...loaded,
      pack: expandedPack,
    });

    try {
      const store = useAcademyFavoritesStore.getState();
      for (const lesson of expandedLessons) {
        store.addFavorite({ type: 'lesson', id: lesson.id, moduleId: lesson.moduleId });
      }
      // Bring earliest bookmark back to top via recency touch
      store.touchFavorite({
        type: 'lesson',
        id: expandedLessons[0].id,
        moduleId: expandedLessons[0].moduleId,
      });

      const screen = renderFavorites();
      const list = await screen.findByTestId('academy-favorites-list');
      expect(screen.UNSAFE_getByType(FlatList)).toBeTruthy();
      expect(list.props.data).toHaveLength(15);
      expect(list.props.initialNumToRender).toBe(12);
      expect(list.props.getItemLayout).toBeUndefined();
      expect((list.props.data as VisibleAcademyFavorite[]).map((entry) => list.props.keyExtractor(entry, 0)).slice(0, 2)).toEqual([
        `lesson:${expandedLessons[0].id}`,
        `lesson:${expandedLessons[14].id}`,
      ]);

      for (const node of screen.UNSAFE_getAllByType(Text)) {
        expect(node.props.allowFontScaling).not.toBe(false);
      }

      fireEvent.press(screen.getByTestId(`academy-favorite-remove-lesson-${expandedLessons[0].id}`));
      await waitFor(() => {
        expect(screen.queryByTestId(`academy-favorite-row-lesson-${expandedLessons[0].id}`)).toBeNull();
        expect(screen.getByTestId(`academy-favorite-row-lesson-${expandedLessons[14].id}`)).toBeTruthy();
      });
      screen.unmount();
    } finally {
      loaderSpy.mockRestore();
    }
  });

  it('uses a consistent AesScreenHeader across loading, error, empty, and ready Favorites states', async () => {
    const usePublishedSpy = jest.spyOn(UsePublishedAcademy, 'usePublishedAcademy').mockReturnValue({
      state: { status: 'loading' },
      retry: jest.fn(),
    });
    const loadingView = renderFavorites();
    expect(loadingView.getByTestId('academy-favorites-header')).toBeTruthy();
    expect(loadingView.getByTestId('academy-favorites-load-state-loading')).toBeTruthy();
    expect(loadingView.queryByTestId('academy-favorites-back')).toBeNull();
    loadingView.unmount();
    usePublishedSpy.mockRestore();

    const errorSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockImplementation(() => {
      throw new AcademyContentLoadError(['Invalid source URL.']);
    });
    const errorView = renderFavorites();
    expect(await errorView.findByTestId('academy-favorites-header')).toBeTruthy();
    expect(await errorView.findByTestId('academy-favorites-load-state-error')).toBeTruthy();
    fireEvent.press(errorView.getByLabelText(t('app.back', 'fr')));
    expect(mockGoBack).toHaveBeenCalledTimes(1);
    errorView.unmount();
    errorSpy.mockRestore();
    mockGoBack.mockClear();

    const emptyView = renderFavorites();
    expect(await emptyView.findByTestId('academy-favorites-header')).toBeTruthy();
    expect(emptyView.getByTestId('academy-favorites-session-notice')).toBeTruthy();
    expect(emptyView.queryByTestId('academy-favorites-back')).toBeNull();
    fireEvent.press(emptyView.getByLabelText(t('app.back', 'fr')));
    expect(mockGoBack).toHaveBeenCalledTimes(1);
    emptyView.unmount();

    const loadedFr = loadPublishedAcademyContent(makePublishedParentFavoritesPack(), { locale: 'fr' });
    const readyLoaderSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(loadedFr);
    const lesson = getPublishedEligibleAcademyLessons(loadedFr.pack)[0];
    useAcademyFavoritesStore.getState().addFavorite({
      type: 'lesson',
      id: lesson.id,
      moduleId: lesson.moduleId,
    });
    const readyView = renderFavorites();
    expect(await readyView.findByTestId('academy-favorites-header')).toBeTruthy();
    expect(readyView.getByTestId('academy-favorites-session-notice')).toBeTruthy();
    expect(readyView.queryByTestId('academy-favorites-back')).toBeNull();
    readyView.unmount();
    readyLoaderSpy.mockRestore();
  });

  it('hides the landing Favorites shortcut on load errors or preview mode and keeps secondary styling when visible', async () => {
    const light = getThemeColors(false);
    const readyLoaderSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockReturnValue(
      loadPublishedAcademyContent(makePublishedParentFavoritesPack(), { locale: 'fr' }),
    );
    const readyLanding = render(
      <ThemeProvider>
        <AcademyLandingWithFavoritesScreen />
      </ThemeProvider>,
    );
    const shortcut = readyLanding.getByTestId('academy-home-favorites-shortcut');
    expect(StyleSheet.flatten(shortcut.props.style)).toMatchObject({
      backgroundColor: light.card,
      borderColor: light.border,
    });
    readyLanding.unmount();
    readyLoaderSpy.mockRestore();

    mockRouteParams = { preview: true };
    const previewLanding = render(
      <ThemeProvider>
        <AcademyLandingWithFavoritesScreen />
      </ThemeProvider>,
    );
    expect(previewLanding.queryByTestId('academy-home-favorites-shortcut')).toBeNull();
    previewLanding.unmount();

    mockRouteParams = {};
    const errorSpy = jest.spyOn(AcademyLoader, 'loadBundledAcademy').mockImplementation(() => {
      throw new AcademyContentLoadError(['Invalid source URL.']);
    });
    try {
      const errorLanding = render(
        <ThemeProvider>
          <AcademyLandingWithFavoritesScreen />
        </ThemeProvider>,
      );
      await waitFor(() => {
        expect(errorLanding.queryByTestId('academy-home-favorites-shortcut')).toBeNull();
      });
      errorLanding.unmount();
    } finally {
      errorSpy.mockRestore();
    }
  });

  describe('AcademyFavoriteToggle micro-feedback', () => {
    const target = { type: 'lesson' as const, id: 'lesson-1', moduleId: 'module-1' };

    function renderToggle() {
      return render(
        <ThemeProvider>
          <AcademyFavoriteToggle target={target} testID="academy-lesson-favorite-toggle" />
        </ThemeProvider>,
      );
    }

    beforeEach(() => {
      useAcademyFavoritesStore.getState().clearSession();
      setLocale('fr');
      mockReducedMotion = false;
      jest.clearAllMocks();
    });

    it('renders add label with selected false and no haptic on initial render', () => {
      const { getByTestId } = renderToggle();
      const toggle = getByTestId('academy-lesson-favorite-toggle');
      expect(toggle.props.accessibilityState.selected).toBe(false);
      expect(toggle.props.accessibilityLabel).toBe(t('academy.favorites.add', 'fr'));
      expect(triggerTactileFeedback).not.toHaveBeenCalled();
    });

    it('fires haptic once on real add transition and switches to remove label', () => {
      const { getByTestId } = renderToggle();
      fireEvent.press(getByTestId('academy-lesson-favorite-toggle'));
      expect(useAcademyFavoritesStore.getState().favorites).toHaveLength(1);
      expect(triggerTactileFeedback).toHaveBeenCalledTimes(1);
      expect(triggerTactileFeedback).toHaveBeenCalledWith('favorite');
      const toggle = getByTestId('academy-lesson-favorite-toggle');
      expect(toggle.props.accessibilityState.selected).toBe(true);
      expect(toggle.props.accessibilityLabel).toBe(t('academy.favorites.remove', 'fr'));
    });

    it('fires haptic once on real remove transition and switches back to add label', () => {
      const { getByTestId } = renderToggle();
      fireEvent.press(getByTestId('academy-lesson-favorite-toggle'));
      fireEvent.press(getByTestId('academy-lesson-favorite-toggle'));
      expect(useAcademyFavoritesStore.getState().favorites).toHaveLength(0);
      expect(triggerTactileFeedback).toHaveBeenCalledTimes(2);
      const toggle = getByTestId('academy-lesson-favorite-toggle');
      expect(toggle.props.accessibilityState.selected).toBe(false);
      expect(toggle.props.accessibilityLabel).toBe(t('academy.favorites.add', 'fr'));
    });

    it('rapid repeated presses end in a state consistent with the store', () => {
      const { getByTestId } = renderToggle();
      const toggle = getByTestId('academy-lesson-favorite-toggle');
      fireEvent.press(toggle);
      fireEvent.press(toggle);
      fireEvent.press(toggle);
      fireEvent.press(toggle);
      expect(useAcademyFavoritesStore.getState().favorites).toHaveLength(0);
      expect(triggerTactileFeedback).toHaveBeenCalledTimes(4);
      expect(toggle.props.accessibilityState.selected).toBe(false);
    });

    it('skips the scale animation when reduced motion is enabled while preserving state and haptics', () => {
      mockReducedMotion = true;
      const { withSequence } = require('react-native-reanimated');
      const { getByTestId } = renderToggle();
      fireEvent.press(getByTestId('academy-lesson-favorite-toggle'));
      expect(triggerTactileFeedback).toHaveBeenCalledTimes(1);
      expect(withSequence).not.toHaveBeenCalled();
      const toggle = getByTestId('academy-lesson-favorite-toggle');
      expect(toggle.props.accessibilityState.selected).toBe(true);
      expect(toggle.props.accessibilityLabel).toBe(t('academy.favorites.remove', 'fr'));
    });
  });
});
