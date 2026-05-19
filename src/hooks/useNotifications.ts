import {useCallback} from 'react';
import notifee, {
  TriggerType,
  RepeatFrequency,
  AndroidImportance,
  AlarmType,
} from '@notifee/react-native';
import {useTranslation} from 'react-i18next';

import type {HabitReminder} from '@/types';
import {ACCENT} from '@/config/theme';

const CHANNEL_ID = 'habit-reminders';
const REVIEW_CHANNEL_ID = 'daily-review';
const SMALL_ICON = 'ic_notification';
// Relative path so Metro's asset registry resolves the PNG without relying on
// babel-plugin-module-resolver's (JS-only) extension list.
const LARGE_ICON = require('../assets/notification-icon.png');

function getNextWeekdayOccurrence(
  dayOfWeek: number,
  hour: number,
  minute: number,
): Date {
  const now = new Date();
  const target = new Date();
  target.setHours(hour, minute, 0, 0);

  // dayOfWeek: 0=Sun, 1=Mon, ..., 6=Sat (JS getDay() convention)
  const currentDay = now.getDay();
  let daysUntil = dayOfWeek - currentDay;
  if (daysUntil < 0) {
    daysUntil += 7;
  }
  if (daysUntil === 0 && target.getTime() <= now.getTime()) {
    daysUntil = 7;
  }
  target.setDate(target.getDate() + daysUntil);
  return target;
}

export function useNotifications() {
  const {t} = useTranslation();

  const ensureChannel = useCallback(
    async (channelId: string, name: string) => {
      await notifee.createChannel({
        id: channelId,
        name,
        importance: AndroidImportance.HIGH,
      });
    },
    [],
  );

  const requestPermission = useCallback(async () => {
    const settings = await notifee.requestPermission();
    return settings.authorizationStatus >= 1;
  }, []);

  // Schedule all notifications for a single habit's reminders
  const scheduleHabitReminders = useCallback(
    async (
      habitId: string,
      _habitName: string,
      reminders: HabitReminder[],
      body: string,
    ) => {
      try {
        await ensureChannel(CHANNEL_ID, t('notifications.channelName'));

        for (const reminder of reminders) {
          const parts = reminder.time.split(':').map(Number);
          const hour = parts[0] ?? 10;
          const min = parts[1] ?? 0;

          for (const day of reminder.days) {
            const notifId = `habit-${habitId}-${reminder.id}-d${day}`;
            const date = getNextWeekdayOccurrence(day, hour, min);

            await notifee.createTriggerNotification(
              {
                id: notifId,
                title: t('notifications.notificationTitle'),
                body,
                android: {
                  channelId: CHANNEL_ID,
                  importance: AndroidImportance.HIGH,
                  smallIcon: SMALL_ICON,
                  largeIcon: LARGE_ICON,
                  color: ACCENT,
                  pressAction: {id: 'default'},
                },
              },
              {
                type: TriggerType.TIMESTAMP,
                timestamp: date.getTime(),
                repeatFrequency: RepeatFrequency.WEEKLY,
                alarmManager: {type: AlarmType.SET_EXACT_AND_ALLOW_WHILE_IDLE},
              },
            );
          }
        }
      } catch {
        // Notification scheduling may fail silently (e.g. permission revoked)
      }
    },
    [ensureChannel, t],
  );

  // Cancel all notifications for a habit's reminders
  const cancelHabitReminders = useCallback(
    async (habitId: string, reminders: HabitReminder[]) => {
      try {
        for (const reminder of reminders) {
          for (const day of reminder.days) {
            const notifId = `habit-${habitId}-${reminder.id}-d${day}`;
            await notifee.cancelNotification(notifId);
          }
        }
      } catch {
        // Ignore cancellation errors
      }
    },
    [],
  );

  // Schedule the daily review notification
  const scheduleDailyReview = useCallback(
    async (time: string, body: string) => {
      try {
        await ensureChannel(REVIEW_CHANNEL_ID, t('notifications.reviewChannelName'));

        const parts = time.split(':').map(Number);
        const h = parts[0] ?? 18;
        const m = parts[1] ?? 0;

        const date = new Date();
        date.setHours(h, m, 0, 0);
        if (date.getTime() <= Date.now()) {
          date.setDate(date.getDate() + 1);
        }

        await notifee.createTriggerNotification(
          {
            id: 'daily-review',
            title: t('notifications.notificationTitle'),
            body,
            android: {
              channelId: REVIEW_CHANNEL_ID,
              importance: AndroidImportance.HIGH,
              smallIcon: SMALL_ICON,
              largeIcon: LARGE_ICON,
              color: ACCENT,
              pressAction: {id: 'default'},
            },
          },
          {
            type: TriggerType.TIMESTAMP,
            timestamp: date.getTime(),
            repeatFrequency: RepeatFrequency.DAILY,
            alarmManager: {type: AlarmType.SET_EXACT_AND_ALLOW_WHILE_IDLE},
          },
        );
      } catch {
        // Notification scheduling may fail silently (e.g. permission revoked)
      }
    },
    [ensureChannel, t],
  );

  // Cancel daily review notification
  const cancelDailyReview = useCallback(async () => {
    try {
      await notifee.cancelNotification('daily-review');
    } catch {
      // Ignore cancellation errors
    }
  }, []);

  const cancelReminder = useCallback(async (id: string) => {
    try {
      await notifee.cancelNotification(id);
    } catch {
      // Ignore cancellation errors
    }
  }, []);

  const cancelAllReminders = useCallback(async () => {
    try {
      await notifee.cancelAllNotifications();
    } catch {
      // Ignore cancellation errors
    }
  }, []);

  return {
    requestPermission,
    scheduleHabitReminders,
    cancelHabitReminders,
    scheduleDailyReview,
    cancelDailyReview,
    cancelReminder,
    cancelAllReminders,
  };
}
