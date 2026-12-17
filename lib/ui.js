'use client';

import { create } from 'zustand';

// Non-persisted UI state (home game category selector shared with header nav).
export const useUI = create((set) => ({
  homeCat: 'popular',
  setHomeCat: (c) => set({ homeCat: c }),
}));
