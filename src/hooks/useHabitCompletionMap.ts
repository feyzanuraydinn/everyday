import {useCallback, useRef} from 'react';
import {useCompletionStore} from '@/stores/useCompletionStore';
import type {HabitCompletion} from '@/types';

/**
 * Returns a stable Map<date, totalValue> for a specific habit.
 * Uses array reference comparison for O(1) short-circuit when
 * other habits' completions change (only the modified habit's
 * array gets a new reference in the indexed store).
 */
export function useHabitCompletionMap(habitId: string): Map<string, number> {
  const cacheRef = useRef<{
    arr: HabitCompletion[] | undefined;
    map: Map<string, number>;
  }>({arr: undefined, map: new Map()});

  return useCompletionStore(
    useCallback(
      s => {
        const habitCompletions = s.completionsByHabit[habitId];

        // O(1) short-circuit: if this habit's array ref is unchanged, return cached Map
        if (habitCompletions === cacheRef.current.arr) {
          return cacheRef.current.map;
        }

        // Rebuild Map only for this habit's completions (O(k), not O(n))
        const arr = habitCompletions ?? [];
        const map = new Map<string, number>();
        for (const c of arr) {
          const current = map.get(c.date) ?? 0;
          map.set(c.date, current + c.value);
        }

        cacheRef.current = {arr: habitCompletions, map};
        return map;
      },
      [habitId],
    ),
  );
}
