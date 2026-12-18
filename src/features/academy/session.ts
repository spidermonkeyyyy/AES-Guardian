import { create } from 'zustand';
import type { AcademyLocale } from './types';
import type { AcademyContentPack } from './types';

export type AcademySessionLifecycle = 'active' | 'backgrounded' | 'ended';

export interface AcademySessionCursor {
  moduleId?: string;
  lessonId?: string;
  sectionId?: string;
  activityId?: string;
}

export interface AcademySessionSnapshot {
  sessionId: number;
  lifecycle: AcademySessionLifecycle;
  locale?: AcademyLocale;
  cursor: AcademySessionCursor;
  history: AcademySessionCursor[];
  forward: AcademySessionCursor[];
  backgroundResumeCount: number;
}

interface AcademySessionState extends AcademySessionSnapshot {
  startSession: (locale?: AcademyLocale) => void;
  openModule: (moduleId: string) => void;
  openLesson: (moduleId: string, lessonId: string) => void;
  setSection: (sectionId: string) => void;
  setActivity: (activityId: string) => void;
  goBack: () => AcademySessionCursor | null;
  goForward: () => AcademySessionCursor | null;
  markBackground: () => void;
  markActive: () => void;
  endSession: () => void;
  resetSession: (locale?: AcademyLocale) => void;
}

export const EMPTY_ACADEMY_SESSION: AcademySessionSnapshot = {
  sessionId: 0,
  lifecycle: 'ended',
  locale: undefined,
  cursor: {},
  history: [],
  forward: [],
  backgroundResumeCount: 0,
};

const MAX_SESSION_HISTORY = 100;

function sameCursor(left: AcademySessionCursor, right: AcademySessionCursor): boolean {
  return left.moduleId === right.moduleId &&
    left.lessonId === right.lessonId &&
    left.sectionId === right.sectionId &&
    left.activityId === right.activityId;
}

function pushHistory(history: AcademySessionCursor[], cursor: AcademySessionCursor): AcademySessionCursor[] {
  if (!cursor.moduleId && !cursor.lessonId && !cursor.sectionId && !cursor.activityId) return history;
  if (history.length > 0 && sameCursor(history[history.length - 1], cursor)) return history;
  return [...history, cursor].slice(-MAX_SESSION_HISTORY);
}

export const useAcademySessionStore = create<AcademySessionState>((set, get) => ({
  ...EMPTY_ACADEMY_SESSION,
  sessionId: 1,
  lifecycle: 'active',
  startSession: (locale) => set((state) => ({
    sessionId: state.sessionId + 1,
    lifecycle: 'active',
    locale,
    cursor: {},
    history: [],
    forward: [],
    backgroundResumeCount: 0,
  })),
  openModule: (moduleId) => set((state) => {
    if (!moduleId.trim()) return state;
    const cursor = { moduleId };
    return {
      cursor,
      history: pushHistory(state.history, state.cursor),
      forward: [],
    };
  }),
  openLesson: (moduleId, lessonId) => set((state) => {
    if (!moduleId.trim() || !lessonId.trim()) return state;
    const cursor = { moduleId, lessonId };
    return {
      cursor,
      history: pushHistory(state.history, state.cursor),
      forward: [],
    };
  }),
  setSection: (sectionId) => set((state) => {
    if (!sectionId.trim()) return state;
    if (!state.cursor.lessonId) return state;
    const cursor = { ...state.cursor, sectionId, activityId: undefined };
    return {
      cursor,
      history: pushHistory(state.history, state.cursor),
      forward: [],
    };
  }),
  setActivity: (activityId) => set((state) => {
    if (!activityId.trim()) return state;
    if (!state.cursor.lessonId) return state;
    const cursor = { ...state.cursor, activityId, sectionId: undefined };
    return {
      cursor,
      history: pushHistory(state.history, state.cursor),
      forward: [],
    };
  }),
  goBack: () => {
    const state = get();
    if (state.history.length === 0) return null;
    const previous = state.history[state.history.length - 1];
    set({
      cursor: previous,
      history: state.history.slice(0, -1),
      forward: [state.cursor, ...state.forward].slice(0, MAX_SESSION_HISTORY),
    });
    return previous;
  },
  goForward: () => {
    const state = get();
    if (state.forward.length === 0) return null;
    const next = state.forward[0];
    set({
      cursor: next,
      history: pushHistory(state.history, state.cursor),
      forward: state.forward.slice(1),
    });
    return next;
  },
  markBackground: () => set((state) =>
    state.lifecycle === 'ended'
      ? state
      : { lifecycle: 'backgrounded' }),
  markActive: () => set((state) =>
    state.lifecycle === 'ended'
      ? state
      : {
          lifecycle: 'active',
          backgroundResumeCount: state.lifecycle === 'backgrounded'
            ? state.backgroundResumeCount + 1
            : state.backgroundResumeCount,
        }),
  endSession: () => set((state) => ({
    ...EMPTY_ACADEMY_SESSION,
    sessionId: state.sessionId,
  })),
  resetSession: (locale) => set((state) => ({
    sessionId: state.sessionId + 1,
    lifecycle: 'active',
    locale,
    cursor: {},
    history: [],
    forward: [],
    backgroundResumeCount: 0,
  })),
}));

export type AcademyMediaAvailability =
  | { status: 'unavailable'; reason: 'b17-not-ready' }
  | { status: 'available'; assetReference: string };

export interface AcademyMediaSessionSeam {
  getAvailability: (animationId: string) => AcademyMediaAvailability;
}

export const ACADEMY_MEDIA_B17_SEAM: AcademyMediaSessionSeam = {
  getAvailability: () => ({ status: 'unavailable', reason: 'b17-not-ready' }),
};

export function isSessionCursorAccessible(
  pack: AcademyContentPack,
  cursor: AcademySessionCursor,
): boolean {
  if (!cursor.moduleId) return false;
  const module = pack.modules.find((item) =>
    item.id === cursor.moduleId && item.status === 'published');
  if (!module) return false;
  if (!cursor.lessonId) return true;
  const lesson = pack.lessons.find((item) =>
    item.id === cursor.lessonId &&
    item.moduleId === cursor.moduleId);
  if (!lesson || lesson.status !== 'published') return false;
  return lesson.curriculumScope === 'supplementary'
    ? pack.supplementaryLessonIds?.includes(lesson.id) === true
    : module.lessonIds.includes(lesson.id);
}

export function getSessionBackForwardAvailability(
  snapshot: Pick<AcademySessionSnapshot, 'history' | 'forward'>,
): { canGoBack: boolean; canGoForward: boolean } {
  return {
    canGoBack: snapshot.history.length > 0,
    canGoForward: snapshot.forward.length > 0,
  };
}
