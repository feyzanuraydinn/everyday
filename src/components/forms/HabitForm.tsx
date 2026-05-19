import {useState, useCallback} from 'react';
import {View, Pressable, ScrollView} from 'react-native';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {useTranslation} from 'react-i18next';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import Animated, {FadeInDown, FadeOutUp} from 'react-native-reanimated';
import {haptics} from '@/lib/haptics';

import {MUTED_FOREGROUND} from '@/config/theme';
import {habitSchema, type HabitFormData} from '@/lib/validations/habit';
import {HABIT_COLORS, DEFAULT_DAILY_TARGET} from '@/config/constants';
import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';
import {Button} from '@/components/ui/Button';
import {ColorPicker} from '@/components/ui/ColorPicker';
import {IconPicker} from '@/components/ui/IconPicker';
import {SegmentedControl} from '@/components/ui/SegmentedControl';
import {FormActionRow} from '@/components/ui/FormActionRow';
import {TextField} from '@/components/forms/TextField';
import {FormField} from '@/components/forms/FormField';
import {ReminderManager} from '@/components/forms/ReminderManager';
import {CategorySelector} from '@/components/forms/CategorySelector';
import {StreakGoalSheet} from '@/components/forms/StreakGoalSheet';
import {DailyTargetEditorSheet} from '@/components/forms/DailyTargetEditorSheet';
import {DailyTargetStepper} from '@/components/forms/DailyTargetStepper';
import {useCategoryLabel} from '@/hooks/useCategoryLabel';

interface HabitFormProps {
  className?: string;
  mode: 'create' | 'edit';
  defaultValues?: Partial<HabitFormData>;
  onSubmit: (data: HabitFormData) => void;
}

const FORM_DEFAULTS: HabitFormData = {
  name: '',
  description: null,
  icon: 'star',
  color: HABIT_COLORS[0],
  category: null,
  frequency: 'daily',
  trackingMode: 'step',
  dailyTarget: DEFAULT_DAILY_TARGET,
  streakGoal: null,
  reminders: [],
  allowBeyondTarget: false,
};

type FormView = 'main' | 'reminders';

export function HabitForm({
  className,
  mode: _mode,
  defaultValues,
  onSubmit,
}: HabitFormProps) {
  const {t} = useTranslation();
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [streakSheetVisible, setStreakSheetVisible] = useState(false);
  const [categorySheetVisible, setCategorySheetVisible] = useState(false);
  const [completionSheetVisible, setCompletionSheetVisible] = useState(false);
  const [formView, setFormView] = useState<FormView>('main');

  const {control, handleSubmit, watch, setValue} = useForm<HabitFormData>({
    resolver: zodResolver(habitSchema),
    defaultValues: {
      ...FORM_DEFAULTS,
      ...defaultValues,
    },
  });

  const watchColor = watch('color');
  const watchIcon = watch('icon');
  const watchTrackingMode = watch('trackingMode');
  const watchDailyTarget = watch('dailyTarget');
  const watchStreakGoal = watch('streakGoal');
  const watchCategory = watch('category');
  const watchReminders = watch('reminders');
  const watchAllowBeyond = watch('allowBeyondTarget');

  const handleFormSubmit = handleSubmit(onSubmit);

  const streakLabel = watchStreakGoal
    ? `${watchStreakGoal} ${t('stats.dayUnit')}`
    : t('common.none');

  const categoryLabel = useCategoryLabel(watchCategory);
  const reminderLabel = t('habit.activeReminders', {count: watchReminders.length});

  const handleOpenReminders = useCallback(() => {
    haptics.selection();
    setFormView('reminders');
  }, []);

  // ─── Reminder Sub-View ───
  if (formView === 'reminders') {
    return (
      <ReminderManager
        reminders={watchReminders}
        onRemindersChange={reminders =>
          setValue('reminders', reminders, {shouldValidate: true})
        }
        onBack={() => setFormView('main')}
      />
    );
  }

  // ─── Main Form View ───
  return (
    <>
      <ScrollView
        className={cn('flex-1', className)}
        contentContainerClassName="px-5 pb-10"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        {/* Icon Picker */}
        <IconPicker
          selectedIcon={watchIcon}
          onIconSelect={icon => setValue('icon', icon, {shouldValidate: true})}
        />

        {/* Name */}
        <View className="mt-6">
          <TextField
            control={control}
            name="name"
            label={t('habit.name')}
            placeholder={t('habit.namePlaceholder')}
          />
        </View>

        {/* Description */}
        <View className="mt-4">
          <TextField
            control={control}
            name="description"
            label={t('habit.description')}
            placeholder={t('habit.descriptionPlaceholder')}
            multiline
          />
        </View>

        {/* Color Picker */}
        <FormField label={t('habit.color')} className="mt-6">
          <ColorPicker
            selectedColor={watchColor}
            onColorSelect={color =>
              setValue('color', color, {shouldValidate: true})
            }
          />
        </FormField>

        {/* Advanced Options Toggle */}
        <Pressable
          onPress={() => setShowAdvanced(prev => !prev)}
          className="mt-6 flex-row items-center justify-center gap-2 py-3"
          role="button"
          aria-label={t('habit.advancedOptions')}
          aria-expanded={showAdvanced}>
          <View className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
          <Text variant="caption" className="text-zinc-500">
            {t('habit.advancedOptions')}
          </Text>
          <MaterialIcons
            name={showAdvanced ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
            size={20}
            color={MUTED_FOREGROUND}
          />
          <View className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        </Pressable>

        {/* Advanced Options */}
        {showAdvanced && (
          <Animated.View
            entering={FadeInDown.duration(200)}
            exiting={FadeOutUp.duration(150)}
            className="gap-1">
            {/* Streak Goal + Reminder row */}
            <View className="flex-row gap-3">
              <FormActionRow
                label={t('habit.streakGoal')}
                value={streakLabel}
                onPress={() => setStreakSheetVisible(true)}
                className="flex-1"
              />
              <FormActionRow
                label={t('habit.reminder')}
                value={reminderLabel}
                onPress={handleOpenReminders}
                className="flex-1"
              />
            </View>

            {/* Categories */}
            <FormActionRow
              label={t('habit.categories')}
              value={categoryLabel}
              onPress={() => setCategorySheetVisible(true)}
              className="mt-3"
            />

            {/* Tracking Mode */}
            <FormField label={t('habit.trackingQuestion')} className="mt-4">
              <SegmentedControl
                options={[
                  {label: t('habit.stepByStep'), value: 'step'},
                  {label: t('habit.customValue'), value: 'custom_value'},
                ]}
                selectedValue={watchTrackingMode}
                onValueChange={value => {
                  if (value === 'step' || value === 'custom_value') {
                    setValue('trackingMode', value, {shouldValidate: true});
                  }
                }}
              />
              <Text variant="caption" className="mt-1.5">
                {watchTrackingMode === 'step'
                  ? t('habit.stepHelper')
                  : t('habit.targetHelper')}
              </Text>
            </FormField>

            {/* Daily Target */}
            <FormField label={t('habit.dailyCompletions')} className="mt-3">
              <DailyTargetStepper
                value={watchDailyTarget}
                onChange={v => setValue('dailyTarget', v, {shouldValidate: true})}
                onOpenEditor={() => setCompletionSheetVisible(true)}
              />
              <Text variant="caption" className="mt-1.5">
                {t('habit.targetHelper')}
              </Text>
            </FormField>
          </Animated.View>
        )}

        {/* Submit Button */}
        <Button
          label={t('common.save')}
          onPress={handleFormSubmit}
          variant="primary"
          size="lg"
          className="mt-8"
        />
      </ScrollView>

      <StreakGoalSheet
        visible={streakSheetVisible}
        onClose={() => setStreakSheetVisible(false)}
        value={watchStreakGoal}
        onSelect={value => setValue('streakGoal', value, {shouldValidate: true})}
      />

      <DailyTargetEditorSheet
        visible={completionSheetVisible}
        onClose={() => setCompletionSheetVisible(false)}
        dailyTarget={watchDailyTarget}
        onDailyTargetChange={v => setValue('dailyTarget', v, {shouldValidate: true})}
        allowBeyond={watchAllowBeyond}
        onAllowBeyondChange={v =>
          setValue('allowBeyondTarget', v, {shouldValidate: true})
        }
      />

      <CategorySelector
        selectedCategory={watchCategory}
        onCategoryChange={cat => setValue('category', cat, {shouldValidate: true})}
        visible={categorySheetVisible}
        onClose={() => setCategorySheetVisible(false)}
      />
    </>
  );
}
