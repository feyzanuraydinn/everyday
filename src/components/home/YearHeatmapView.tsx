import {memo, useCallback} from 'react';
import {View, Pressable, FlatList} from 'react-native';
import {haptics} from '@/lib/haptics';

import type {Habit} from '@/types';
import {useCompletionStore} from '@/stores/useCompletionStore';
import {useHabitCompletionMap} from '@/hooks/useHabitCompletionMap';
import {getToday} from '@/lib/dateUtils';
import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';
import {Card} from '@/components/ui/Card';
import {HabitIcon} from '@/components/habits/HabitIcon';
import {HabitCheckButton} from '@/components/habits/HabitCheckButton';
import {HabitYearHeatmap} from '@/components/habits/HabitYearHeatmap';
import {HabitActionSheet} from '@/components/shared/HabitActionSheet';
import {useAppNavigation} from '@/navigation/types';
import {useTouchGesture} from '@/hooks/useTouchGesture';
import {useHabitActionSheet} from '@/hooks/useHabitActionSheet';
import {useTapSuppression} from '@/hooks/useTapSuppression';

function ListSeparator() {
  return <View className="h-3" />;
}

interface YearHeatmapViewProps {
  className?: string;
  habits: Habit[];
}

export const YearHeatmapView = memo(function YearHeatmapView({className, habits}: YearHeatmapViewProps) {
  const navigation = useAppNavigation();
  const {actionHabit, handleLongPress, handleClose} = useHabitActionSheet();

  const renderItem = useCallback(
    ({item}: {item: Habit}) => (
      <YearHeatmapCard
        habit={item}
        onPress={() => {
          haptics.selection();
          navigation.navigate('HabitDetail', {habitId: item.id});
        }}
        onLongPress={() => handleLongPress(item)}
      />
    ),
    [navigation, handleLongPress],
  );

  return (
    <View className={cn('flex-1', className)}>
      <FlatList
        data={habits}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={{paddingHorizontal: 12, paddingBottom: 100}}
        ItemSeparatorComponent={ListSeparator}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled
      />
      <HabitActionSheet
        habit={actionHabit}
        visible={actionHabit !== null}
        onClose={handleClose}
      />
    </View>
  );
});

interface YearHeatmapCardProps {
  habit: Habit;
  onPress: () => void;
  onLongPress: () => void;
}

function YearHeatmapCard({habit, onPress, onLongPress}: YearHeatmapCardProps) {
  const today = getToday();
  const completionMap = useHabitCompletionMap(habit.id);
  const isCompleted = (completionMap.get(today) ?? 0) >= habit.dailyTarget;
  const toggleCompletion = useCompletionStore(s => s.toggleCompletion);
  const {suppress, consume} = useTapSuppression();

  const touchHandlers = useTouchGesture({
    onTap: () => {
      haptics.selection();
      onPress();
    },
    onLongPress: () => {
      haptics.medium();
      onLongPress();
    },
  });

  return (
    <Card className="p-4">
      {/* Header row — tappable for navigation, long-pressable for action sheet */}
      <Pressable
        onPress={() => {
          if (consume()) return;
          onPress();
        }}
        onLongPress={onLongPress}
        delayLongPress={250}
        className="mb-3 flex-row items-center justify-between"
        role="button"
        aria-label={habit.name}>
        <View className="flex-1 flex-row items-center gap-3">
          <HabitIcon icon={habit.icon} color={habit.color} size="md" />
          <Text variant="body" className="flex-1 font-semibold">
            {habit.name}
          </Text>
        </View>
        <HabitCheckButton
          isCompleted={isCompleted}
          color={habit.color}
          onToggle={() => {
            suppress();
            toggleCompletion(
              habit.id,
              today,
              habit.trackingMode,
              habit.dailyTarget,
            );
          }}
        />
      </Pressable>

      {/* Heatmap — passive touch events: tap/long press without blocking scroll */}
      <View {...touchHandlers}>
        <HabitYearHeatmap
          habitId={habit.id}
          color={habit.color}
          dailyTarget={habit.dailyTarget}
          pagingEnabled
          days={365}
        />
      </View>
    </Card>
  );
}
