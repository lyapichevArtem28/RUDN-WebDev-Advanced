import { create } from "zustand";

type BoardFiltersState = {
  hideCompleted: boolean;
  toggleHideCompleted: () => void;
};

export const useBoardFilters = create<BoardFiltersState>((set) => ({
  hideCompleted: false,
  toggleHideCompleted: () => set((s) => ({ hideCompleted: !s.hideCompleted })),
}));
