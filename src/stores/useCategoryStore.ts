import {create} from 'zustand';
import {devtools, persist, createJSONStorage} from 'zustand/middleware';

import type {CustomCategory} from '@/types';
import {zustandStorage} from '@/lib/storage';
import {generateId} from '@/lib/utils';

interface CategoryState {
  customCategories: CustomCategory[];
  addCategory: (name: string, icon: string) => CustomCategory;
  deleteCategory: (id: string) => void;
  getCategoryById: (id: string) => CustomCategory | undefined;
}

export const useCategoryStore = create<CategoryState>()(
  devtools(
    persist(
      (set, get) => ({
        customCategories: [],

        addCategory: (name: string, icon: string): CustomCategory => {
          const newCategory: CustomCategory = {
            id: `custom_${generateId()}`,
            name,
            icon,
          };
          set(
            s => ({
              customCategories: [...s.customCategories, newCategory],
            }),
            false,
            'addCategory',
          );
          return newCategory;
        },

        deleteCategory: (id: string): void => {
          set(
            s => ({
              customCategories: s.customCategories.filter(c => c.id !== id),
            }),
            false,
            'deleteCategory',
          );
        },

        getCategoryById: (id: string): CustomCategory | undefined => {
          return get().customCategories.find(c => c.id === id);
        },
      }),
      {
        name: 'category-store',
        storage: createJSONStorage(() => zustandStorage),
      },
    ),
    {name: 'CategoryStore'},
  ),
);
