import {useState, useCallback} from 'react';
import {View, Pressable} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {haptics} from '@/lib/haptics';
import {useTranslation} from 'react-i18next';
import Animated from 'react-native-reanimated';

import {MUTED_FOREGROUND} from '@/config/theme';
import {useCompletionStore} from '@/stores/useCompletionStore';
import {useHabitCompletionMap} from '@/hooks/useHabitCompletionMap';
import {useSettingsStore} from '@/stores/useSettingsStore';
import {
  getDaysInMonth,
  getMonthStartDay,
  getMonthName,
  formatDateKey,
  getToday,
  getWeekDayLabels,
} from '@/lib/dateUtils';
import {getCompletionCellColor} from '@/lib/colors';
import {TODAY_INDICATOR_COLOR} from '@/config/constants';
import type {TrackingMode} from '@/types';
import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';
import {useToggleBounce} from '@/hooks/useToggleBounce';
import {useOptimisticCompletion} from '@/hooks/useOptimisticCompletion';

interface HabitMonthCalendarProps {
  className?: string;
  habitId: string;
  color: string;
  dailyTarget: number;
  trackingMode: TrackingMode;
}

export function HabitMonthCalendar({
  className,
  habitId,
  color,
  dailyTarget,
  trackingMode,
}: HabitMonthCalendarProps) {
  const {t, i18n} = useTranslation();
  const locale = i18n.language;
  const weekStartDay = useSettingsStore(s => s.settings.weekStartDay);
  const completionMap = useHabitCompletionMap(habitId);
  const toggleCompletion = useCompletionStore(s => s.toggleCompletion);

  const today = new Date();
  const todayKey = getToday();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const startOffset = getMonthStartDay(viewYear, viewMonth, weekStartDay);
  const monthName = getMonthName(locale, viewMonth);
  const dayLabels = getWeekDayLabels(locale, weekStartDay);

  const handlePrevMonth = () => {
    haptics.selection();
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(y => y - 1);
    } else {
      setViewMonth(m => m - 1);
    }
  };

  const handleNextMonth = () => {
    haptics.selection();
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(y => y + 1);
    } else {
      setViewMonth(m => m + 1);
    }
  };

  const handleDayPress = useCallback(
    (dateKey: string) => {
      if (dateKey > todayKey) return;
      haptics.light();
      toggleCompletion(habitId, dateKey, trackingMode, dailyTarget);
    },
    [todayKey, habitId, trackingMode, dailyTarget, toggleCompletion],
  );

  // Build grid cells
  const cells: Array<{key: string; dateKey: string | null; day: number}> = [];
  for (let i = 0; i < startOffset; i++) {
    cells.push({key: `empty-${i}`, dateKey: null, day: 0});
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const dateKey = formatDateKey(new Date(viewYear, viewMonth, d));
    cells.push({key: dateKey, dateKey, day: d});
  }

  return (
    <View className={cn('gap-3', className)}>
      {/* Day headers */}
      <View className="flex-row">
        {dayLabels.map(label => (
          <View key={label} className="flex-1 items-center">
            <Text variant="caption" className="text-xs font-medium">
              {label}
            </Text>
          </View>
        ))}
      </View>

      {/* Calendar grid */}
      <View className="flex-row flex-wrap">
        {cells.map(cell => {
          if (!cell.dateKey) {
            return (
              <View
                key={cell.key}
                className="h-10 flex-[1] items-center justify-center"
                style={{flexBasis: '14.28%'}}
              />
            );
          }

          return (
            <AnimatedDayCell
              key={cell.key}
              dateKey={cell.dateKey}
              day={cell.day}
              todayKey={todayKey}
              color={color}
              dailyTarget={dailyTarget}
              completionMap={completionMap}
              onPress={handleDayPress}
            />
          );
        })}
      </View>

      {/* Month navigation */}
      <View className="flex-row items-center justify-center gap-4">
        <Pressable
          onPress={handlePrevMonth}
          className="h-10 w-10 items-center justify-center rounded-full"
          role="button"
          aria-label={t('common.previousMonth')}>
          <MaterialIcons name="chevron-left" size={24} color={MUTED_FOREGROUND} />
        </Pressable>
        <View className="rounded-full bg-zinc-100 px-4 py-1.5 dark:bg-zinc-900">
          <Text variant="body" className="font-medium">
            {monthName} {viewYear}
          </Text>
        </View>
        <Pressable
          onPress={handleNextMonth}
          className="h-10 w-10 items-center justify-center rounded-full"
          role="button"
          aria-label={t('common.nextMonth')}>
          <MaterialIcons name="chevron-right" size={24} color={MUTED_FOREGROUND} />
        </Pressable>
      </View>
    </View>
  );
}

/** Animated day cell — uses same bounce as home toggle for consistency */
interface AnimatedDayCellProps {
  dateKey: string;
  day: number;
  todayKey: string;
  color: string;
  dailyTarget: number;
  completionMap: Map<string, number>;
  onPress: (dateKey: string) => void;
}

function AnimatedDayCell({
  dateKey,
  day,
  todayKey,
  color,
  dailyTarget,
  completionMap,
  onPress,
}: AnimatedDayCellProps) {
  const {t} = useTranslation();
  const storeValue = completionMap.get(dateKey) ?? 0;
  const {value, advance} = useOptimisticCompletion(storeValue, dailyTarget);

  const {animatedStyle, trigger} = useToggleBounce();

  const isComplete = value >= dailyTarget;
  const isToday = dateKey === todayKey;
  const isFuture = dateKey > todayKey;

  const bgColor = getCompletionCellColor(value, dailyTarget, color, 'transparent', 1, 0.4);

  const handlePress = () => {
    if (isFuture) return;
    advance();
    trigger();
    onPress(dateKey);
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={isFuture}
      className="h-10 items-center justify-center"
      style={{flexBasis: '14.28%'}}
      role="button"
      aria-label={t('common.dayNumber', {number: day})}>
      <Animated.View
        style={[
          animatedStyle,
          {
            backgroundColor: bgColor,
            borderWidth: isToday ? 2 : 0,
            borderColor: isToday ? TODAY_INDICATOR_COLOR : 'transparent',
            height: 32,
            width: 32,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 16,
            opacity: isFuture ? 0.3 : 1,
          },
        ]}>
        <Text
          className={cn(
            'text-sm',
            isComplete ? 'font-semibold text-white' : 'text-zinc-400',
            isFuture && 'text-zinc-600',
          )}>
          {day}
        </Text>
      </Animated.View>
    </Pressable>
  );
}
