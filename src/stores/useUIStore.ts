import {create} from 'zustand';
import {devtools, persist, createJSONStorage} from 'zustand/middleware';

import type {ViewMode} from '@/types';
import {zustandStorage} from '@/lib/storage';

interface UIState {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  dayColumnCount: number;
  setDayColumnCount: (count: number) => void;
  dayColumnShowNames: boolean;
  setDayColumnShowNames: (show: boolean) => void;
}

export const useUIStore = create<UIState>()(
  devtools(
    persist(
      set => ({
        viewMode: 'yearHeatmap',

        setViewMode: (mode: ViewMode): void => {
          set({viewMode: mode}, false, 'setViewMode');
        },

        isLoading: false,

        setIsLoading: (loading: boolean): void => {
          set({isLoading: loading}, false, 'setIsLoading');
        },

        dayColumnCount: 5,

        setDayColumnCount: (count: number): void => {
          set({dayColumnCount: count}, false, 'setDayColumnCount');
        },

        dayColumnShowNames: true,

        setDayColumnShowNames: (show: boolean): void => {
          set({dayColumnShowNames: show}, false, 'setDayColumnShowNames');
        },
      }),
      {
        name: 'ui-store',
        storage: createJSONStorage(() => zustandStorage),
        partialize: (state) => ({
          viewMode: state.viewMode,
          dayColumnCount: state.dayColumnCount,
          dayColumnShowNames: state.dayColumnShowNames,
        }),
      },
    ),
    {name: 'UIStore'},
  ),
);
