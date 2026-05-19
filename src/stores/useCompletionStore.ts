import {create} from 'zustand';
import {devtools, persist, createJSONStorage} from 'zustand/middleware';

import type {HabitCompletion, TrackingMode} from '@/types';
import {zustandStorage} from '@/lib/storage';
import {generateId} from '@/lib/utils';
import {getToday} from '@/lib/dateUtils';

interface CompletionState {
  /** Completions indexed by habitId for O(k) access per habit */
  completionsByHabit: Record<string, HabitCompletion[]>;
  toggleCompletion: (
    habitId: string,
    date: string,
    trackingMode: TrackingMode,
    dailyTarget: number,
  ) => void;
  setCompletionValue: (
    habitId: string,
    date: string,
    value: number,
  ) => void;
  getCompletionsForHabit: (habitId: string) => HabitCompletion[];
  getCompletionsForDate: (date: string) => HabitCompletion[];
  getAllCompletions: () => HabitCompletion[];
  getTodayCompletionValue: (habitId: string) => number;
  isDateCompleted: (
    habitId: string,
    date: string,
    dailyTarget: number,
  ) => boolean;
  deleteCompletionsForHabit: (habitId: string) => void;
}

export const useCompletionStore = create<CompletionState>()(
  devtools(
    persist(
      (set, get) => ({
        completionsByHabit: {},

        toggleCompletion: (
          habitId: string,
          date: string,
          trackingMode: TrackingMode,
          dailyTarget: number,
        ): void => {
          const habitCompletions =
            get().completionsByHabit[habitId] ?? [];
          const dateCompletions = habitCompletions.filter(
            c => c.date === date,
          );
          const currentValue = dateCompletions.reduce(
            (sum, c) => sum + c.value,
            0,
          );

          if (trackingMode === 'step') {
            if (currentValue >= dailyTarget) {
              // Reset: remove all completions for this date
              set(
                s => ({
                  completionsByHabit: {
                    ...s.completionsByHabit,
                    [habitId]: (
                      s.completionsByHabit[habitId] ?? []
                    ).filter(c => c.date !== date),
                  },
                }),
                false,
                'toggleCompletion/reset',
              );
            } else {
              // Increment by 1
              const newCompletion: HabitCompletion = {
                id: generateId(),
                habitId,
                date,
                value: 1,
                completedAt: new Date().toISOString(),
              };
              set(
                s => ({
                  completionsByHabit: {
                    ...s.completionsByHabit,
                    [habitId]: [
                      ...(s.completionsByHabit[habitId] ?? []),
                      newCompletion,
                    ],
                  },
                }),
                false,
                'toggleCompletion/increment',
              );
            }
          } else {
            // custom_value mode: toggle between 0 and dailyTarget
            if (currentValue >= dailyTarget) {
              set(
                s => ({
                  completionsByHabit: {
                    ...s.completionsByHabit,
                    [habitId]: (
                      s.completionsByHabit[habitId] ?? []
                    ).filter(c => c.date !== date),
                  },
                }),
                false,
                'toggleCompletion/customReset',
              );
            } else {
              const newCompletion: HabitCompletion = {
                id: generateId(),
                habitId,
                date,
                value: dailyTarget,
                completedAt: new Date().toISOString(),
              };
              set(
                s => ({
                  completionsByHabit: {
                    ...s.completionsByHabit,
                    [habitId]: [
                      ...(
                        s.completionsByHabit[habitId] ?? []
                      ).filter(c => c.date !== date),
                      newCompletion,
                    ],
                  },
                }),
                false,
                'toggleCompletion/customSet',
              );
            }
          }
        },

        setCompletionValue: (
          habitId: string,
          date: string,
          value: number,
        ): void => {
          set(
            s => {
              const filtered = (
                s.completionsByHabit[habitId] ?? []
              ).filter(c => c.date !== date);
              if (value > 0) {
                const newCompletion: HabitCompletion = {
                  id: generateId(),
                  habitId,
                  date,
                  value,
                  completedAt: new Date().toISOString(),
                };
                return {
                  completionsByHabit: {
                    ...s.completionsByHabit,
                    [habitId]: [...filtered, newCompletion],
                  },
                };
              }
              return {
                completionsByHabit: {
                  ...s.completionsByHabit,
                  [habitId]: filtered,
                },
              };
            },
            false,
            'setCompletionValue',
          );
        },

        getCompletionsForHabit: (habitId: string): HabitCompletion[] => {
          return get().completionsByHabit[habitId] ?? [];
        },

        getCompletionsForDate: (date: string): HabitCompletion[] => {
          const result: HabitCompletion[] = [];
          const byHabit = get().completionsByHabit;
          for (const habitCompletions of Object.values(byHabit)) {
            for (const c of habitCompletions) {
              if (c.date === date) {
                result.push(c);
              }
            }
          }
          return result;
        },

        getAllCompletions: (): HabitCompletion[] => {
          return Object.values(get().completionsByHabit).flat();
        },

        getTodayCompletionValue: (habitId: string): number => {
          const today = getToday();
          const habitCompletions =
            get().completionsByHabit[habitId] ?? [];
          return habitCompletions
            .filter(c => c.date === today)
            .reduce((sum, c) => sum + c.value, 0);
        },

        isDateCompleted: (
          habitId: string,
          date: string,
          dailyTarget: number,
        ): boolean => {
          const habitCompletions =
            get().completionsByHabit[habitId] ?? [];
          const value = habitCompletions
            .filter(c => c.date === date)
            .reduce((sum, c) => sum + c.value, 0);
          return value >= dailyTarget;
        },

        deleteCompletionsForHabit: (habitId: string): void => {
          set(
            s => {
              const rest = {...s.completionsByHabit};
              delete rest[habitId];
              return {completionsByHabit: rest};
            },
            false,
            'deleteCompletionsForHabit',
          );
        },
      }),
      {
        name: 'completion-store',
        storage: createJSONStorage(() => zustandStorage),
        version: 1,
        migrate: (persistedState, version) => {
          if (version === 0) {
            // Migrate from flat array to indexed structure
            const old = persistedState as {
              completions?: HabitCompletion[];
            };
            const completionsByHabit: Record<string, HabitCompletion[]> =
              {};
            if (old.completions) {
              for (const c of old.completions) {
                if (!completionsByHabit[c.habitId]) {
                  completionsByHabit[c.habitId] = [];
                }
                const arr = completionsByHabit[c.habitId];
                if (arr) {
                  arr.push(c);
                }
              }
            }
            return {completionsByHabit};
          }
          return persistedState as CompletionState;
        },
      },
    ),
    {name: 'CompletionStore'},
  ),
);
