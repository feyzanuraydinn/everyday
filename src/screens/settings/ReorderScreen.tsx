import {useCallback, useMemo} from 'react';
import {View, Pressable} from 'react-native';
import {useTranslation} from 'react-i18next';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {haptics} from '@/lib/haptics';
import DraggableFlatList, {
  ScaleDecorator,
  type RenderItemParams,
} from 'react-native-draggable-flatlist';

import {MUTED_FOREGROUND} from '@/config/theme';
import {ScreenWrapper} from '@/components/layout/ScreenWrapper';
import {ScreenHeader} from '@/components/layout/ScreenHeader';
import {Text} from '@/components/ui/Text';
import {HabitListItem} from '@/components/habits/HabitListItem';
import {EmptyState} from '@/components/shared/EmptyState';
import {useHabitStore} from '@/stores/useHabitStore';
import {useSettingsNavigation} from '@/navigation/types';
import type {Habit} from '@/types';

export function ReorderScreen() {
  const {t} = useTranslation();
  const navigation = useSettingsNavigation();
  const habits = useHabitStore(s => s.habits);
  const activeHabits = useMemo(
    () => habits.filter(h => !h.isArchived).sort((a, b) => a.sortOrder - b.sortOrder),
    [habits],
  );
  const reorderHabits = useHabitStore(s => s.reorderHabits);

  const handleDragEnd = useCallback(
    ({data}: {data: Habit[]}) => {
      haptics.light();
      reorderHabits(data.map(h => h.id));
    },
    [reorderHabits],
  );

  const renderItem = useCallback(
    ({item, drag, isActive}: RenderItemParams<Habit>) => (
      <ScaleDecorator>
        <Pressable
          onLongPress={() => {
            haptics.medium();
            drag();
          }}
          delayLongPress={150}
          disabled={isActive}
          style={{opacity: isActive ? 0.8 : 1}}
          role="button"
          aria-label={t('settings.reorderHabit', {name: item.name})}>
          <HabitListItem
            icon={item.icon}
            color={item.color}
            name={item.name}
            iconSize="sm"
            className="p-3"
            rightSlot={
              <MaterialIcons name="drag-indicator" size={20} color={MUTED_FOREGROUND} />
            }
          />
        </Pressable>
      </ScaleDecorator>
    ),
    [t],
  );

  return (
    <ScreenWrapper>
      <ScreenHeader title={t('settings.reorder')} onBack={() => navigation.goBack()} />

      {activeHabits.length === 0 ? (
        <EmptyState
          icon="reorder"
          title={t('settings.dragToReorder')}
        />
      ) : (
        <>
          <Text variant="caption" className="mb-2 px-5 text-center">
            {t('settings.dragToReorder')}
          </Text>
          <DraggableFlatList
            data={activeHabits}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            onDragEnd={handleDragEnd}
            contentContainerStyle={{paddingHorizontal: 20}}
            ItemSeparatorComponent={() => <View className="h-2" />}
            showsVerticalScrollIndicator={false}
          />
        </>
      )}
    </ScreenWrapper>
  );
}
