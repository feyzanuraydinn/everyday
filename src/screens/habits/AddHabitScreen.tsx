import {useTranslation} from 'react-i18next';

import {HabitFormScreen} from '@/screens/habits/HabitFormScreen';
import {useAppNavigation} from '@/navigation/types';
import {useHabitSubmit} from '@/hooks/useHabitSubmit';

export function AddHabitScreen() {
  const {t} = useTranslation();
  const navigation = useAppNavigation();
  const handleSubmit = useHabitSubmit({mode: 'add'});

  return (
    <HabitFormScreen
      title={t('habit.newHabit')}
      mode="create"
      onClose={() => navigation.goBack()}
      onSubmit={handleSubmit}
    />
  );
}
