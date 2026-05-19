import notifee, {
  AndroidImportance,
  AndroidNotificationSetting,
} from '@notifee/react-native';

export async function initializeNotifications(channelName: string): Promise<void> {
  await notifee.createChannel({
    id: 'habit-reminders',
    name: channelName,
    importance: AndroidImportance.HIGH,
    vibration: true,
  });

  // Ask for POST_NOTIFICATIONS up front so users see a permission prompt
  // on first launch rather than failing silently when a reminder fires.
  await notifee.requestPermission();
}

/**
 * Returns whether the OS will deliver exact-time alarms. On Android 12+ users
 * can revoke `SCHEDULE_EXACT_ALARM`, in which case Notifee falls back to
 * inexact delivery and reminders can drift by minutes. Callers should send the
 * user to the system settings screen if this returns false.
 */
export async function canScheduleExactAlarms(): Promise<boolean> {
  const settings = await notifee.getNotificationSettings();
  return settings.android.alarm === AndroidNotificationSetting.ENABLED;
}

export async function openExactAlarmSettings(): Promise<void> {
  await notifee.openAlarmPermissionSettings();
}
