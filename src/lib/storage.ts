import {createMMKV} from 'react-native-mmkv';
import type {StateStorage} from 'zustand/middleware';

export const storage = createMMKV({
  id: 'habbittracker-storage',
});

export const zustandStorage: StateStorage = {
  getItem: (name: string): string | null => {
    const value = storage.getString(name);
    return value ?? null;
  },
  setItem: (name: string, value: string): void => {
    storage.set(name, value);
  },
  removeItem: (name: string): void => {
    storage.remove(name);
  },
};
