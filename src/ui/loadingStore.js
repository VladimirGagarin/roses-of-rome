import { create } from "zustand";

export const useLoadingStore = create((set) => ({
  reasons: {},
  show: (key, isFromAudio = false) =>
    set((state) => {
      const existing = state.reasons[key];
      if (existing && existing.isFromAudio === isFromAudio) return state;
      return {
        reasons: { ...state.reasons, [key]: { isFromAudio } },
      };
    }),
  hide: (key) =>
    set((state) => {
      if (!state.reasons[key]) return state;
      const reasons = { ...state.reasons };
      delete reasons[key];
      return { reasons };
    }),
}));

export const selectIsLoading = (state) => Object.keys(state.reasons).length > 0;

export const selectIsFromAudio = (state) =>
  Object.values(state.reasons).some((reason) => reason.isFromAudio);
