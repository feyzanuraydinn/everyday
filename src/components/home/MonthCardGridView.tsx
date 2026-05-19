import {memo, useCallback, useMemo} from 'react';
import {View, FlatList} from 'react-native';
import {useTranslation} from 'react-i18next';

import type {Habit} from '@/types';
import {cn} from '@/lib/utils';
import {HabitMonthCard} from '@/components/habits/HabitMonthCard';
import {HabitActionSheet} from '@/components/shared/HabitActionSheet';
import {useAppNavigation} from '@/navigation/types';
import {useHabitActionSheet} from '@/hooks/useHabitActionSheet';

type GridItem = Habit | {id: string; _spacer: true};

function isSpacer(item: GridItem): item is {id: string; _spacer: true} {
  return '_spacer' in item;
}

interface MonthCardGridViewProps {
  className?: string;
  habits: Habit[];
}

export const MonthCardGridView = memo(function MonthCardGridView({className, habits}: MonthCardGridViewProps) {
  const {i18n} = useTranslation();
  const navigation = useAppNavigation();
  const {actionHabit, handleLongPress, handleClose} = useHabitActionSheet();

  // Add spacer if odd number of habits so last item doesn't stretch full width
  const gridData: GridItem[] = useMemo(() => {
    if (habits.length % 2 === 1) {
      return [...habits, {id: '_spacer', _spacer: true as const}];
    }
    return habits;
  }, [habits]);

  const renderItem = useCallback(
    ({item}: {item: GridItem}) => {
      if (isSpacer(item)) {
        return <View className="m-1.5 flex-1" />;
      }
      return (
        <HabitMonthCard
          habit={item}
          locale={i18n.language}
          onPress={() => navigation.navigate('HabitDetail', {habitId: item.id})}
          onLongPress={() => handleLongPress(item)}
          className="m-1.5 flex-1"
        />
      );
    },
    [i18n.language, navigation, handleLongPress],
  );

  return (
    <View className={cn('flex-1', className)}>
      <FlatList
        data={gridData}
        renderItem={renderItem}
        numColumns={2}
        keyExtractor={item => item.id}
        contentContainerStyle={{paddingHorizontal: 12, paddingBottom: 100}}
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
