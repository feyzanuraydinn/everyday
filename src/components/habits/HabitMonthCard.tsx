import {useMemo, useRef, useState, useCallback} from 'react';
import {View, Pressable, ScrollView, type LayoutChangeEvent} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {haptics} from '@/lib/haptics';
import Animated from 'react-native-reanimated';
import {useColorScheme} from 'nativewind';

import {ICON_ON_ACCENT, ICON_UNCHECKED} from '@/config/theme';
import type {Habit} from '@/types';
import {useCompletionStore} from '@/stores/useCompletionStore';
import {useHabitCompletionMap} from '@/hooks/useHabitCompletionMap';
import {useSettingsStore} from '@/stores/useSettingsStore';
import {getToday} from '@/lib/dateUtils';
import {EMPTY_CELL_COLOR_DARK, EMPTY_CELL_COLOR_LIGHT} from '@/config/constants';
import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';
import {Card} from '@/components/ui/Card';
import {MonthGrid} from '@/components/habits/MonthGrid';
import {useToggleBounce} from '@/hooks/useToggleBounce';
import {useTouchGesture} from '@/hooks/useTouchGesture';
import {useTapSuppression} from '@/hooks/useTapSuppression';
import {useScrollToEndOnReady} from '@/hooks/useScrollToEndOnReady';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const MONTHS_BACK = 6;

interface HabitMonthCardProps {
  className?: string;
  habit: Habit;
  locale: string;
  onPress: () => void;
  onLongPress?: () => void;
}

export function HabitMonthCard({
  className,
  habit,
  locale,
  onPress,
  onLongPress,
}: HabitMonthCardProps) {
  const {colorScheme} = useColorScheme();
  const completionMap = useHabitCompletionMap(habit.id);
  const toggleCompletion = useCompletionStore(s => s.toggleCompletion);
  const weekStartDay = useSettingsStore(s => s.settings.weekStartDay);
  const emptyCellColor = colorScheme === 'dark' ? EMPTY_CELL_COLOR_DARK : EMPTY_CELL_COLOR_LIGHT;
  const todayKey = getToday();

  const todayValue = completionMap.get(todayKey) ?? 0;
  const isTodayCompleted = todayValue >= habit.dailyTarget;
  const iconColor = ICON_ON_ACCENT;

  const {animatedStyle, trigger} = useToggleBounce();
  const {suppress, consume} = useTapSuppression();

  const handleToggleToday = useCallback(() => {
    suppress();
    trigger();
    toggleCompletion(
      habit.id,
      todayKey,
      habit.trackingMode,
      habit.dailyTarget,
    );
  }, [suppress, trigger, toggleCompletion, habit.id, todayKey, habit.trackingMode, habit.dailyTarget]);

  // Generate months array (current + N months back)
  const months = useMemo(() => {
    const today = new Date();
    const result: Array<{year: number; month: number}> = [];
    for (let i = MONTHS_BACK; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      result.push({year: d.getFullYear(), month: d.getMonth()});
    }
    return result;
  }, []);

  const touchHandlers = useTouchGesture({
    onTap: () => {
      haptics.selection();
      onPress();
    },
    onLongPress: () => {
      haptics.medium();
      onLongPress?.();
    },
  });

  const scrollRef = useRef<ScrollView>(null);
  const [gridWidth, setGridWidth] = useState(0);

  const handleLayout = useCallback((e: LayoutChangeEvent) => {
    setGridWidth(e.nativeEvent.layout.width);
  }, []);

  useScrollToEndOnReady(scrollRef, gridWidth > 0);

  return (
    <View className={cn('flex-1', className)}>
      <Card className="p-3">
        {/* Header row — tappable for navigation, long-pressable for action sheet */}
        <Pressable
          onPress={() => {
            if (consume()) return;
            haptics.selection();
            onPress();
          }}
          onLongPress={() => {
            haptics.medium();
            onLongPress?.();
          }}
          delayLongPress={250}
          className="mb-2 flex-row items-center gap-2"
          role="button"
          aria-label={habit.name}>
          <AnimatedPressable
            onPress={handleToggleToday}
            hitSlop={6}
            style={[
              animatedStyle,
              isTodayCompleted
                ? {backgroundColor: habit.color}
                : undefined,
            ]}
            className={cn(
              'h-8 w-8 items-center justify-center rounded-lg',
              !isTodayCompleted && 'border-2 border-zinc-300 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900',
            )}
            role="checkbox"
            aria-checked={isTodayCompleted}
            aria-label={habit.name}>
            {isTodayCompleted ? (
              <MaterialIcons
                name={habit.icon}
                size={18}
                color={iconColor}
              />
            ) : (
              <MaterialIcons name="check" size={18} color={ICON_UNCHECKED} />
            )}
          </AnimatedPressable>
          <Text variant="caption" className="flex-1 font-medium text-zinc-900 dark:text-white" numberOfLines={1}>
            {habit.name}
          </Text>
        </Pressable>

        {/* Scrollable monthly grids — passive touch events: tap/long press without blocking scroll */}
        <View {...touchHandlers}>
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            nestedScrollEnabled
            showsHorizontalScrollIndicator={false}
            onLayout={handleLayout}>
            {months.map(m => (
              <MonthGrid
                key={`${m.year}-${m.month}`}
                year={m.year}
                month={m.month}
                locale={locale}
                habitColor={habit.color}
                dailyTarget={habit.dailyTarget}
                completionMap={completionMap}
                todayKey={todayKey}
                weekStartDay={weekStartDay}
                width={gridWidth}
                emptyCellColor={emptyCellColor}
              />
            ))}
          </ScrollView>
        </View>
      </Card>
    </View>
  );
}
