import {useEffect, useRef} from 'react';
import {useTranslation} from 'react-i18next';

import {storage} from '@/lib/storage';
import {useHabitStore} from '@/stores/useHabitStore';
import {useSettingsStore} from '@/stores/useSettingsStore';
import {useNotifications} from '@/hooks/useNotifications';

// Existing reminders scheduled before exact-alarm support keep firing under
// inexact AlarmManager. Cancel-and-reschedule once so they pick up the new
// SET_EXACT_AND_ALLOW_WHILE_IDLE trigger.
const MIGRATION_KEY = 'notif-exact-alarm-migration-v1';

export function NotificationMigration() {
  const {t} = useTranslation();
  const habits = useHabitStore(s => s.habits);
  const settings = useSettingsStore(s => s.settings);
  const {scheduleHabitReminders, scheduleDailyReview, cancelAllReminders} =
    useNotifications();
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    if (storage.getBoolean(MIGRATION_KEY)) return;
    ran.current = true;

    void (async () => {
      try {
        await cancelAllReminders();

        for (const habit of habits) {
          if (habit.isArchived) continue;
          if (habit.reminders.length === 0) continue;
          await scheduleHabitReminders(
            habit.id,
            habit.name,
            habit.reminders,
            t('notifications.reminderBody', {name: habit.name}),
          );
        }

        if (settings.dailyReviewEnabled) {
          await scheduleDailyReview(
            settings.dailyReviewTime,
            t('notifications.reviewBody'),
          );
        }

        storage.set(MIGRATION_KEY, true);
      } catch {
        // Best-effort — will retry on next launch
      }
    })();
  }, [
    habits,
    settings,
    cancelAllReminders,
    scheduleHabitReminders,
    scheduleDailyReview,
    t,
  ]);

  return null;
}
