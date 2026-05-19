import {create} from 'zustand';
import {devtools, persist, createJSONStorage} from 'zustand/middleware';
import i18next from 'i18next';

import type {Settings, Language, ThemeMode} from '@/types';
import {zustandStorage} from '@/lib/storage';

interface SettingsState {
  settings: Settings;
  updateSettings: (partial: Partial<Settings>) => void;
  setLanguage: (lang: Language) => void;
  setTheme: (theme: ThemeMode) => void;
}

const DEFAULT_SETTINGS: Settings = {
  userName: '',
  language: 'tr',
  weekStartDay: 1,
  dailyReviewEnabled: false,
  dailyReviewTime: '18:00',
  dailyReviewDays: [1, 2, 3, 4, 5, 6, 0],
  notificationTitle: '',
  notificationMessage: '',
  theme: 'dark',
};

export const useSettingsStore = create<SettingsState>()(
  devtools(
    persist(
      (set) => ({
        settings: DEFAULT_SETTINGS,

        updateSettings: (partial: Partial<Settings>): void => {
          set(
            state => ({
              settings: {...state.settings, ...partial},
            }),
            false,
            'updateSettings',
          );
        },

        setLanguage: (lang: Language): void => {
          i18next.changeLanguage(lang);
          set(
            state => ({
              settings: {...state.settings, language: lang},
            }),
            false,
            'setLanguage',
          );
        },

        setTheme: (theme: ThemeMode): void => {
          set(
            state => ({
              settings: {...state.settings, theme},
            }),
            false,
            'setTheme',
          );
        },
      }),
      {
        name: 'settings-store',
        storage: createJSONStorage(() => zustandStorage),
      },
    ),
    {name: 'SettingsStore'},
  ),
);
