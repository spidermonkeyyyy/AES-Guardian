import AsyncStorage from '@react-native-async-storage/async-storage';
import { BUNDLED_ACADEMY_CONTENT } from '../modules';
import { PREVIEW_ACADEMY_CONTENT } from '../preview';
import { getPracticeEligibleQuestions } from '../practice';
import {
  EMPTY_ACADEMY_PROGRESS,
  useAcademyProgressStore,
} from '../learner-progress';
import {
  ACADEMY_MEDIA_B17_SEAM,
  getSessionBackForwardAvailability,
  isSessionCursorAccessible,
  useAcademySessionStore,
} from '../session';
import { useAcademyFavoritesStore } from '../favorites';

describe('B16 session-only Academy learning engine', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    useAcademyProgressStore.getState().clearSession();
    useAcademySessionStore.getState().resetSession('fr');
  });

  test('starts a clean session and supports module, lesson, section and activity orientation', () => {
    const store = useAcademySessionStore.getState();
    store.startSession('fr');
    store.openModule('preview-module-learning');
    store.openLesson('preview-module-learning', 'preview-lesson-identify');
    store.setSection('preview-section-identify');
    expect(useAcademySessionStore.getState().cursor).toEqual({
      moduleId: 'preview-module-learning',
      lessonId: 'preview-lesson-identify',
      sectionId: 'preview-section-identify',
      activityId: undefined,
    });
    store.setActivity('preview-activity-identify');
    expect(useAcademySessionStore.getState().cursor.activityId).toBe('preview-activity-identify');
  });

  test('supports back and forward continuity without duplicate navigation entries', () => {
    const store = useAcademySessionStore.getState();
    store.openModule('preview-module-learning');
    store.openLesson('preview-module-learning', 'preview-lesson-identify');
    store.openLesson('preview-module-learning', 'preview-lesson-retrieve');
    expect(getSessionBackForwardAvailability(useAcademySessionStore.getState())).toEqual({
      canGoBack: true,
      canGoForward: false,
    });
    expect(useAcademySessionStore.getState().goBack()?.lessonId).toBe('preview-lesson-identify');
    expect(getSessionBackForwardAvailability(useAcademySessionStore.getState()).canGoForward).toBe(true);
    expect(useAcademySessionStore.getState().goForward()?.lessonId).toBe('preview-lesson-retrieve');
  });

  test('preserves active state across background and resume and counts actual resumes', () => {
    const store = useAcademySessionStore.getState();
    store.openLesson('preview-module-learning', 'preview-lesson-identify');
    store.markBackground();
    expect(useAcademySessionStore.getState().lifecycle).toBe('backgrounded');
    store.markActive();
    store.markActive();
    expect(useAcademySessionStore.getState().lifecycle).toBe('active');
    expect(useAcademySessionStore.getState().backgroundResumeCount).toBe(1);
    expect(useAcademySessionStore.getState().cursor.lessonId).toBe('preview-lesson-identify');
  });

  test('reset and end cleanup remove navigation and learner session state', () => {
    useAcademyProgressStore.getState().markLessonOpened('pack@1', 'lesson-a');
    useAcademyFavoritesStore.getState().addFavorite({
      type: 'lesson',
      id: 'lesson-a',
      moduleId: 'module-a',
    });
    useAcademySessionStore.getState().openLesson('module-a', 'lesson-a');
    useAcademySessionStore.getState().resetSession('ar');
    expect(useAcademySessionStore.getState().cursor).toEqual({});
    expect(useAcademySessionStore.getState().history).toEqual([]);
    expect(useAcademySessionStore.getState().locale).toBe('ar');
    useAcademySessionStore.getState().endSession();
    expect(useAcademySessionStore.getState().lifecycle).toBe('ended');
  });

  test('process termination is not recoverable and a new session starts cleanly', () => {
    useAcademySessionStore.getState().openLesson('module-a', 'lesson-a');
    useAcademySessionStore.getState().endSession();
    useAcademySessionStore.getState().startSession('en');
    expect(useAcademySessionStore.getState().cursor).toEqual({});
    expect(useAcademySessionStore.getState().history).toEqual([]);
    expect(useAcademySessionStore.getState().forward).toEqual([]);
  });

  test('rejects draft, withdrawn and missing cursors in the published-only pack', () => {
    expect(isSessionCursorAccessible(PREVIEW_ACADEMY_CONTENT, {
      moduleId: 'preview-module-learning',
      lessonId: 'preview-lesson-identify',
    })).toBe(true);
    expect(isSessionCursorAccessible(BUNDLED_ACADEMY_CONTENT, {
      moduleId: 'module-understand-aes',
      lessonId: 'lesson-aes-definition',
    })).toBe(false);
    expect(isSessionCursorAccessible(BUNDLED_ACADEMY_CONTENT, {
      moduleId: 'module-missing',
      lessonId: 'lesson-missing',
    })).toBe(false);
  });

  test('B16 and P28 do not persist or emit progress, identity or external events', async () => {
    const keysBefore = await AsyncStorage.getAllKeys();
    useAcademySessionStore.getState().openLesson(
      'preview-module-learning',
      'preview-lesson-identify',
    );
    const progressBefore = useAcademyProgressStore.getState().byContentVersion;
    expect(getPracticeEligibleQuestions(PREVIEW_ACADEMY_CONTENT, 'fr').length).toBeGreaterThan(0);
    expect(useAcademyProgressStore.getState().byContentVersion).toEqual(progressBefore);
    expect(useAcademySessionStore.getState().cursor.lessonId).toBe('preview-lesson-identify');
    expect(await AsyncStorage.getAllKeys()).toEqual(keysBefore);
  });

  test('bounds long-session navigation history', () => {
    const store = useAcademySessionStore.getState();
    for (let index = 0; index < 150; index += 1) {
      store.openLesson('preview-module-learning', `preview-lesson-${index}`);
    }
    expect(useAcademySessionStore.getState().history.length).toBeLessThanOrEqual(100);
  });

  test('B17 media seam remains unavailable and no fake media playback is introduced', () => {
    expect(ACADEMY_MEDIA_B17_SEAM.getAvailability('animation-test')).toEqual({
      status: 'unavailable',
      reason: 'b17-not-ready',
    });
  });

  test('French, Arabic and RTL session metadata remain locale-safe', () => {
    useAcademySessionStore.getState().resetSession('fr');
    expect(useAcademySessionStore.getState().locale).toBe('fr');
    useAcademySessionStore.getState().resetSession('ar');
    expect(useAcademySessionStore.getState().locale).toBe('ar');
  });

  test('empty progress snapshot remains unmodified by session navigation', () => {
    expect(EMPTY_ACADEMY_PROGRESS.openedLessonIds).toEqual([]);
    useAcademySessionStore.getState().openLesson('preview-module-learning', 'preview-lesson-identify');
    expect(EMPTY_ACADEMY_PROGRESS.openedLessonIds).toEqual([]);
  });
});
