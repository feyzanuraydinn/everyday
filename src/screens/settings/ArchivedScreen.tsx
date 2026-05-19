import {useCallback, useMemo} from 'react';
import {View} from 'react-native';
import {FlashList} from '@shopify/flash-list';
import {useTranslation} from 'react-i18next';
import {haptics} from '@/lib/haptics';

import {ScreenWrapper} from '@/components/layout/ScreenWrapper';
import {ScreenHeader} from '@/components/layout/ScreenHeader';
import {Button} from '@/components/ui/Button';
import {HabitListItem} from '@/components/habits/HabitListItem';
import {EmptyState} from '@/components/shared/EmptyState';
import {useHabitStore} from '@/stores/useHabitStore';
import {useSettingsNavigation} from '@/navigation/types';
import type {Habit} from '@/types';

export function ArchivedScreen() {
  const {t} = useTranslation();
  const navigation = useSettingsNavigation();
  const habits = useHabitStore(s => s.habits);
  const archivedHabits = useMemo(
    () => habits.filter(h => h.isArchived),
    [habits],
  );
  const restoreHabit = useHabitStore(s => s.restoreHabit);

  const renderItem = useCallback(
    ({item}: {item: Habit}) => (
      <HabitListItem
        icon={item.icon}
        color={item.color}
        name={item.name}
        rightSlot={
          <Button
            label={t('common.restore')}
            variant="outline"
            size="sm"
            onPress={() => {
              haptics.medium();
              restoreHabit(item.id);
            }}
          />
        }
      />
    ),
    [restoreHabit, t],
  );

  return (
    <ScreenWrapper>
      <ScreenHeader title={t('settings.archived')} onBack={() => navigation.goBack()} />

      {archivedHabits.length === 0 ? (
        <EmptyState
          icon="archive"
          title={t('settings.noArchivedHabits')}
          subtitle={t('settings.noArchivedHabitsSubtitle')}
        />
      ) : (
        <FlashList
          data={archivedHabits}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={{paddingHorizontal: 20}}
          ItemSeparatorComponent={() => <View className="h-2" />}
          showsVerticalScrollIndicator={false}
        />
      )}
    </ScreenWrapper>
  );
}
