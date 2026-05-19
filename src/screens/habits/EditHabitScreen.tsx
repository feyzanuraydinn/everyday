import {useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import {useRoute} from '@react-navigation/native';
import type {RouteProp} from '@react-navigation/native';

import {HabitFormScreen} from '@/screens/habits/HabitFormScreen';
import {useHabitStore} from '@/stores/useHabitStore';
import {useAppNavigation} from '@/navigation/types';
import {useHabitSubmit} from '@/hooks/useHabitSubmit';
import {habitToFormData} from '@/lib/validations/habit';
import type {RootStackParamList} from '@/types/navigation';

export function EditHabitScreen() {
  const {t} = useTranslation();
  const navigation = useAppNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'EditHabit'>>();
  const {habitId} = route.params;

  const habit = useHabitStore(s => s.habits.find(h => h.id === habitId));
  const handleSubmit = useHabitSubmit({mode: 'edit', habitId, existingHabit: habit});

  useEffect(() => {
    if (!habit) {
      navigation.goBack();
    }
  }, [habit, navigation]);

  if (!habit) return null;

  return (
    <HabitFormScreen
      title={t('habit.editHabit')}
      mode="edit"
      defaultValues={habitToFormData(habit)}
      onClose={() => navigation.goBack()}
      onSubmit={handleSubmit}
    />
  );
}
