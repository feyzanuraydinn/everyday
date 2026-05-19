import {useState, useCallback} from 'react';
import {haptics} from '@/lib/haptics';
import type {Habit} from '@/types';

export function useHabitActionSheet() {
  const [actionHabit, setActionHabit] = useState<Habit | null>(null);

  const handleLongPress = useCallback((habit: Habit) => {
    haptics.medium();
    setActionHabit(habit);
  }, []);

  const handleClose = useCallback(() => setActionHabit(null), []);

  return {actionHabit, handleLongPress, handleClose};
}
