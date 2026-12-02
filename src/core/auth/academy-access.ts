import { create } from 'zustand';

export interface AcademyAccessState {
  isGuest: boolean;
  enterGuest: () => void;
  exitGuest: () => void;
}

export const useAcademyAccessStore = create<AcademyAccessState>((set) => ({
  isGuest: false,
  enterGuest: () => set({ isGuest: true }),
  exitGuest: () => set({ isGuest: false }),
}));
