import {useCallback} from 'react';
import {useTranslation} from 'react-i18next';

import {haptics} from '@/lib/haptics';
import {useHabitStore} from '@/stores/useHabitStore';
import {useAppNavigation} from '@/navigation/types';
import {useNotifications} from '@/hooks/useNotifications';
import type {Habit} from '@/types';
import type {HabitFormData} from '@/lib/validations/habit';

interface UseHabitSubmitOptions {
  mode: 'add' | 'edit';
  habitId?: string;
  existingHabit?: Habit;
}

export function useHabitSubmit({mode, habitId, existingHabit}: UseHabitSubmitOptions) {
  const {t} = useTranslation();
  const navigation = useAppNavigation();
  const addHabit = useHabitStore(s => s.addHabit);
  const updateHabit = useHabitStore(s => s.updateHabit);
  const {scheduleHabitReminders, cancelHabitReminders} = useNotifications();

  return useCallback(
    (data: HabitFormData) => {
      haptics.success();

      let resolvedId: string;
      if (mode === 'add') {
        resolvedId = addHabit(data);
      } else {
        if (!habitId) return;
        resolvedId = habitId;
        updateHabit(resolvedId, data);
      }

      navigation.goBack();

      // Fire-and-forget: cancel old reminders in edit mode
      if (mode === 'edit' && existingHabit?.reminders && existingHabit.reminders.length > 0) {
        cancelHabitReminders(resolvedId, existingHabit.reminders).catch(() => {});
      }

      // Fire-and-forget: schedule new reminders
      if (data.reminders.length > 0) {
        scheduleHabitReminders(
          resolvedId,
          data.name,
          data.reminders,
          t('notifications.reminderBody', {name: data.name}),
        ).catch(() => {});
      }
    },
    [mode, habitId, existingHabit, addHabit, updateHabit, navigation, scheduleHabitReminders, cancelHabitReminders, t],
  );
}
