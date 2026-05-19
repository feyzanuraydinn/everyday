import {create} from 'zustand';
import {devtools, persist, createJSONStorage} from 'zustand/middleware';

import type {Habit, HabitFrequency, HabitReminder, TrackingMode} from '@/types';
import {zustandStorage} from '@/lib/storage';
import {generateId} from '@/lib/utils';

interface AddHabitInput {
  name: string;
  description: string | null;
  icon: string;
  color: string;
  category: string | null;
  frequency: HabitFrequency;
  trackingMode: TrackingMode;
  dailyTarget: number;
  streakGoal: number | null;
  reminders: HabitReminder[];
  allowBeyondTarget: boolean;
}

interface HabitState {
  habits: Habit[];
  addHabit: (data: AddHabitInput) => string;
  updateHabit: (id: string, data: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  archiveHabit: (id: string) => void;
  restoreHabit: (id: string) => void;
  reorderHabits: (orderedIds: string[]) => void;
  getActiveHabits: () => Habit[];
  getArchivedHabits: () => Habit[];
  getHabitById: (id: string) => Habit | undefined;
}

export const useHabitStore = create<HabitState>()(
  devtools(
    persist(
      (set, get) => ({
        habits: [],

        addHabit: (data: AddHabitInput): string => {
          const id = generateId();
          const newHabit: Habit = {
            ...data,
            id,
            isArchived: false,
            sortOrder: get().habits.length,
            createdAt: new Date().toISOString(),
          };
          set(
            state => ({habits: [...state.habits, newHabit]}),
            false,
            'addHabit',
          );
          return id;
        },

        updateHabit: (id: string, data: Partial<Habit>): void => {
          set(
            state => ({
              habits: state.habits.map(h =>
                h.id === id ? {...h, ...data} : h,
              ),
            }),
            false,
            'updateHabit',
          );
        },

        deleteHabit: (id: string): void => {
          set(
            state => ({
              habits: state.habits.filter(h => h.id !== id),
            }),
            false,
            'deleteHabit',
          );
        },

        archiveHabit: (id: string): void => {
          set(
            state => ({
              habits: state.habits.map(h =>
                h.id === id ? {...h, isArchived: true} : h,
              ),
            }),
            false,
            'archiveHabit',
          );
        },

        restoreHabit: (id: string): void => {
          set(
            state => ({
              habits: state.habits.map(h =>
                h.id === id ? {...h, isArchived: false} : h,
              ),
            }),
            false,
            'restoreHabit',
          );
        },

        reorderHabits: (orderedIds: string[]): void => {
          set(
            state => ({
              habits: state.habits.map(h => {
                const newIndex = orderedIds.indexOf(h.id);
                return newIndex !== -1 ? {...h, sortOrder: newIndex} : h;
              }),
            }),
            false,
            'reorderHabits',
          );
        },

        getActiveHabits: (): Habit[] => {
          return get()
            .habits.filter(h => !h.isArchived)
            .sort((a, b) => a.sortOrder - b.sortOrder);
        },

        getArchivedHabits: (): Habit[] => {
          return get().habits.filter(h => h.isArchived);
        },

        getHabitById: (id: string): Habit | undefined => {
          return get().habits.find(h => h.id === id);
        },
      }),
      {
        name: 'habit-store',
        storage: createJSONStorage(() => zustandStorage),
      },
    ),
    {name: 'HabitStore'},
  ),
);
