import { create } from 'zustand';

export type AcademyFavoriteTarget =
  | { type: 'lesson'; id: string; moduleId: string }
  | { type: 'glossaryTerm'; id: string };

export type AcademyFavorite = AcademyFavoriteTarget & { lastTouchedOrder: number };

interface AcademyFavoritesState {
  favorites: AcademyFavorite[];
  nextOrder: number;
  addFavorite: (target: AcademyFavoriteTarget) => void;
  toggleFavorite: (target: AcademyFavoriteTarget) => void;
  touchFavorite: (target: AcademyFavoriteTarget) => void;
  removeFavorite: (target: AcademyFavoriteTarget) => void;
  clearSession: () => void;
}

function isSameFavorite(
  favorite: AcademyFavorite,
  target: AcademyFavoriteTarget,
): boolean {
  return favorite.type === target.type && favorite.id === target.id;
}

export function sortAcademyFavoritesByRecency(
  favorites: AcademyFavorite[],
): AcademyFavorite[] {
  return [...favorites].sort(
    (left, right) =>
      right.lastTouchedOrder - left.lastTouchedOrder
      || left.type.localeCompare(right.type)
      || left.id.localeCompare(right.id),
  );
}

export const useAcademyFavoritesStore = create<AcademyFavoritesState>((set) => ({
  favorites: [],
  nextOrder: 1,
  addFavorite: (target) => set((state) => {
    if (state.favorites.some((favorite) => isSameFavorite(favorite, target))) {
      return state;
    }

    return {
      favorites: [...state.favorites, { ...target, lastTouchedOrder: state.nextOrder }],
      nextOrder: state.nextOrder + 1,
    };
  }),
  toggleFavorite: (target) => set((state) => {
    if (state.favorites.some((favorite) => isSameFavorite(favorite, target))) {
      return {
        favorites: state.favorites.filter((favorite) => !isSameFavorite(favorite, target)),
      };
    }

    return {
      favorites: [...state.favorites, { ...target, lastTouchedOrder: state.nextOrder }],
      nextOrder: state.nextOrder + 1,
    };
  }),
  touchFavorite: (target) => set((state) => {
    if (!state.favorites.some((favorite) => isSameFavorite(favorite, target))) {
      return state;
    }

    return {
      favorites: state.favorites.map((favorite) =>
        isSameFavorite(favorite, target)
          ? { ...favorite, lastTouchedOrder: state.nextOrder }
          : favorite,
      ),
      nextOrder: state.nextOrder + 1,
    };
  }),
  removeFavorite: (target) => set((state) => ({
    favorites: state.favorites.filter((favorite) => !isSameFavorite(favorite, target)),
  })),
  clearSession: () => set({ favorites: [], nextOrder: 1 }),
}));
