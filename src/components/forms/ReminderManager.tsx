import {useState, useCallback, useEffect} from 'react';
import {View, Pressable, ScrollView} from 'react-native';
import {useTranslation} from 'react-i18next';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {haptics} from '@/lib/haptics';
import notifee from '@notifee/react-native';

import {ACCENT, MUTED_FOREGROUND} from '@/config/theme';
import type {HabitReminder} from '@/types';
import {useIconColor} from '@/hooks/useIconColor';
import {IconButton} from '@/components/ui/IconButton';
import {cn} from '@/lib/utils';
import {generateId} from '@/lib/utils';
import {Text} from '@/components/ui/Text';
import {Button} from '@/components/ui/Button';
import {Card} from '@/components/ui/Card';
import {BottomSheet} from '@/components/ui/BottomSheet';
import {ScrollTimePicker} from '@/components/ui/ScrollTimePicker';
import {useNotifications} from '@/hooks/useNotifications';
import {ORDERED_WEEK_DAYS} from '@/lib/dateUtils';

const MAX_REMINDERS = 3;
const DEFAULT_WEEKDAYS = [1, 2, 3, 4, 5]; // Mon-Fri

interface ReminderManagerProps {
  reminders: HabitReminder[];
  onRemindersChange: (reminders: HabitReminder[]) => void;
  onBack: () => void;
}

export function ReminderManager({
  reminders,
  onRemindersChange,
  onBack,
}: ReminderManagerProps) {
  const {t} = useTranslation();
  const btnIconColor = useIconColor();
  const {requestPermission} = useNotifications();

  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [timePickerVisible, setTimePickerVisible] = useState(false);
  const [timePickerKey, setTimePickerKey] = useState(0);
  const [editingReminderIndex, setEditingReminderIndex] = useState<number>(-1);
  const [pickerHour, setPickerHour] = useState(10);
  const [pickerMinute, setPickerMinute] = useState(0);

  const checkPermission = useCallback(async () => {
    const settings = await notifee.getNotificationSettings();
    setHasPermission(settings.authorizationStatus >= 1);
  }, []);

  // Check permission on mount
  useEffect(() => {
    checkPermission();
  }, [checkPermission]);

  const handleGrantPermission = useCallback(async () => {
    const granted = await requestPermission();
    setHasPermission(granted);
  }, [requestPermission]);

  const handleAddReminder = useCallback(() => {
    if (reminders.length >= MAX_REMINDERS) return;
    haptics.medium();
    const newReminder: HabitReminder = {
      id: generateId(),
      time: '10:00',
      days: [...DEFAULT_WEEKDAYS],
    };
    onRemindersChange([...reminders, newReminder]);
  }, [reminders, onRemindersChange]);

  const handleDeleteReminder = useCallback((index: number) => {
    haptics.light();
    onRemindersChange(reminders.filter((_, i) => i !== index));
  }, [reminders, onRemindersChange]);

  const handleToggleDay = useCallback((reminderIndex: number, day: number) => {
    haptics.selection();
    const reminder = reminders[reminderIndex];
    if (!reminder) return;
    const hasDayAlready = reminder.days.includes(day);
    if (hasDayAlready && reminder.days.length <= 1) return;
    const newDays = hasDayAlready
      ? reminder.days.filter(d => d !== day)
      : [...reminder.days, day];
    onRemindersChange(
      reminders.map((r, i) => (i === reminderIndex ? {...r, days: newDays} : r)),
    );
  }, [reminders, onRemindersChange]);

  const handleOpenTimePicker = useCallback((index: number) => {
    const reminder = reminders[index];
    if (!reminder) return;
    haptics.selection();
    const [h, m] = reminder.time.split(':').map(Number);
    setPickerHour(h ?? 10);
    setPickerMinute(m ?? 0);
    setEditingReminderIndex(index);
    setTimePickerKey(k => k + 1);
    setTimePickerVisible(true);
  }, [reminders]);

  const handleConfirmTime = useCallback(() => {
    if (editingReminderIndex < 0) return;
    const timeStr = `${String(pickerHour).padStart(2, '0')}:${String(pickerMinute).padStart(2, '0')}`;
    onRemindersChange(
      reminders.map((r, i) => (i === editingReminderIndex ? {...r, time: timeStr} : r)),
    );
    setTimePickerVisible(false);
    setEditingReminderIndex(-1);
  }, [editingReminderIndex, pickerHour, pickerMinute, reminders, onRemindersChange]);

  const dayLabels = ORDERED_WEEK_DAYS.map(d => ({
    day: d.value,
    label: t(d.shortKey),
  }));

  return (
    <>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-10"
        showsVerticalScrollIndicator={false}>
        {/* Back header */}
        <View className="mb-4 flex-row items-center gap-3">
          <IconButton
            icon="arrow-back"
            onPress={onBack}
            haptic="selection"
            aria-label={t('common.back')}
          />
          <Text variant="h2" className="flex-1 text-center">
            {t('habit.reminderTitle')} {t('habit.reminderCount', {
              current: reminders.length,
              max: MAX_REMINDERS,
            })}
          </Text>
          <View className="w-10" />
        </View>

        {/* Permission warning */}
        {hasPermission === false && (
          <Card className="mb-4 p-4">
            <View className="flex-row items-start gap-3">
              <MaterialIcons name="notifications-none" size={28} color={MUTED_FOREGROUND} />
              <View className="flex-1">
                <Text variant="body" className="font-semibold">
                  {t('habit.missingPermission')}
                </Text>
                <Text variant="caption" className="mt-1 text-zinc-500">
                  {t('habit.missingPermissionDesc')}
                </Text>
                <Pressable
                  onPress={handleGrantPermission}
                  className="mt-2"
                  role="button"
                  aria-label={t('habit.grantPermission')}>
                  <Text className="font-medium text-accent">
                    {t('habit.grantPermission')}
                  </Text>
                </Pressable>
              </View>
            </View>
          </Card>
        )}

        {/* Reminder cards */}
        {reminders.map((reminder, index) => (
          <Card key={reminder.id} className="mb-3 p-4">
            <Text variant="body" className="mb-3 font-bold">
              {t('habit.reminderNumber', {number: index + 1})}
            </Text>

            {/* Day selector */}
            <View className="mb-3 flex-row gap-2">
              {dayLabels.map(({day, label}) => {
                const isActive = reminder.days.includes(day);
                return (
                  <Pressable
                    key={day}
                    onPress={() => handleToggleDay(index, day)}
                    className={cn(
                      'flex-1 items-center rounded-xl py-2',
                      isActive ? 'bg-accent' : 'bg-zinc-200 dark:bg-zinc-800',
                    )}
                    role="checkbox"
                    aria-checked={isActive}
                    aria-label={label}>
                    <Text
                      className={cn(
                        'text-xs font-semibold',
                        isActive ? 'text-white' : 'text-zinc-500',
                      )}>
                      {label}.
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Time + delete row */}
            <View className="flex-row items-center gap-2">
              <Pressable
                onPress={() => handleOpenTimePicker(index)}
                className="flex-1 flex-row items-center justify-center gap-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 py-3"
                role="button"
                aria-label={t('habit.selectTime')}>
                <MaterialIcons name="access-time" size={22} color={btnIconColor} />
                <Text className="text-lg font-bold tracking-widest">
                  {reminder.time}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => handleDeleteReminder(index)}
                className="h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800"
                role="button"
                aria-label={t('common.delete')}>
                <MaterialIcons name="delete-outline" size={22} color={MUTED_FOREGROUND} />
              </Pressable>
            </View>
          </Card>
        ))}

        {/* Empty state or add button */}
        {reminders.length === 0 ? (
          <View className="mt-12 items-center justify-center">
            <MaterialIcons name="alarm" size={56} color={MUTED_FOREGROUND} />
            <Text variant="h3" className="mt-4 font-bold">
              {t('habit.noReminders')}
            </Text>
            <Text variant="caption" className="mt-2 text-center text-zinc-500">
              {t('habit.noRemindersDesc')}
            </Text>
            <Button
              label={t('habit.addReminder')}
              onPress={handleAddReminder}
              variant="primary"
              size="default"
              className="mt-6"
            />
          </View>
        ) : reminders.length < MAX_REMINDERS ? (
          <Pressable
            onPress={handleAddReminder}
            className="flex-row items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-600 py-3"
            role="button"
            aria-label={t('habit.addReminder')}>
            <MaterialIcons name="add" size={20} color={ACCENT} />
            <Text className="font-medium text-accent">
              {t('habit.addReminder')}
            </Text>
          </Pressable>
        ) : null}
      </ScrollView>

      {/* Time Picker Bottom Sheet */}
      <BottomSheet
        visible={timePickerVisible}
        onClose={() => setTimePickerVisible(false)}
        title={t('habit.selectTime')}>
        <ScrollTimePicker
          key={timePickerKey}
          hour={pickerHour}
          minute={pickerMinute}
          onHourChange={setPickerHour}
          onMinuteChange={setPickerMinute}
        />

        <Button
          label={t('common.done')}
          onPress={handleConfirmTime}
          variant="primary"
          size="lg"
          className="mt-4"
        />
      </BottomSheet>
    </>
  );
}
