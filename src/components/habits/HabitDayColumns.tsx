import {useCallback, memo} from 'react';
import {View, Pressable} from 'react-native';
import Animated from 'react-native-reanimated';
import {useColorScheme} from 'nativewind';

import type {TrackingMode} from '@/types';
import {useCompletionStore} from '@/stores/useCompletionStore';
import {useHabitCompletionMap} from '@/hooks/useHabitCompletionMap';
import {getLastNDays} from '@/lib/dateUtils';
import {getCompletionCellColor} from '@/lib/colors';
import {EMPTY_CELL_COLOR_DARK, EMPTY_CELL_COLOR_LIGHT} from '@/config/constants';
import {cn} from '@/lib/utils';
import {useToggleBounce} from '@/hooks/useToggleBounce';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface HabitDayColumnsProps {
  className?: string;
  habitId: string;
  color: string;
  dailyTarget: number;
  trackingMode: TrackingMode;
  locale: string;
  daysCount?: number;
}

export function HabitDayColumns({
  className,
  habitId,
  color,
  dailyTarget,
  trackingMode,
  locale,
  daysCount = 5,
}: HabitDayColumnsProps) {
  const {colorScheme} = useColorScheme();
  const completionMap = useHabitCompletionMap(habitId);
  const toggleCompletion = useCompletionStore(s => s.toggleCompletion);
  const emptyCellColor = colorScheme === 'dark' ? EMPTY_CELL_COLOR_DARK : EMPTY_CELL_COLOR_LIGHT;
  const days = getLastNDays(daysCount, locale);

  return (
    <View className={cn('flex-row items-center gap-1.5', className)}>
      {days.map((day, index) => {
        // Gradient: oldest day is most faded, newest (today) is full opacity
        const dayOpacity = days.length <= 1
          ? 1
          : 0.35 + (index / (days.length - 1)) * 0.65;
        return (
          <DayCell
            key={day.date}
            dateKey={day.date}
            dayLabel={day.dayLabel}
            habitId={habitId}
            color={color}
            dailyTarget={dailyTarget}
            trackingMode={trackingMode}
            completionMap={completionMap}
            toggleCompletion={toggleCompletion}
            emptyCellColor={emptyCellColor}
            colorOpacity={dayOpacity}
          />
        );
      })}
    </View>
  );
}

interface DayCellProps {
  dateKey: string;
  dayLabel: string;
  habitId: string;
  color: string;
  dailyTarget: number;
  trackingMode: TrackingMode;
  completionMap: Map<string, number>;
  toggleCompletion: (
    habitId: string,
    date: string,
    trackingMode: TrackingMode,
    dailyTarget: number,
  ) => void;
  emptyCellColor: string;
  colorOpacity: number;
}

const DayCell = memo(function DayCell({
  dateKey,
  dayLabel,
  habitId,
  color,
  dailyTarget,
  trackingMode,
  completionMap,
  toggleCompletion,
  emptyCellColor,
  colorOpacity,
}: DayCellProps) {
  const value = completionMap.get(dateKey) ?? 0;
  const isComplete = value >= dailyTarget;
  const bgColor = getCompletionCellColor(value, dailyTarget, color, emptyCellColor, colorOpacity);

  const {animatedStyle, trigger} = useToggleBounce();

  const handlePress = useCallback(() => {
    trigger();
    toggleCompletion(habitId, dateKey, trackingMode, dailyTarget);
  }, [trigger, toggleCompletion, habitId, dateKey, trackingMode, dailyTarget]);

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[{backgroundColor: bgColor}, animatedStyle]}
      className="h-7 w-7 rounded"
      role="checkbox"
      aria-checked={isComplete}
      aria-label={dayLabel}
    />
  );
});
