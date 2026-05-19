import {useCallback, useEffect, useRef, useState} from 'react';

/**
 * Returns an optimistic completion value that updates instantly on tap and
 * reverts to the store value once it catches up. Use this in cells that need
 * immediate colour feedback before the Zustand toggle propagates a re-render.
 */
export function useOptimisticCompletion(
  storeValue: number,
  dailyTarget: number,
) {
  const [optimisticValue, setOptimisticValue] = useState<number | null>(null);
  const prevStoreValueRef = useRef(storeValue);

  useEffect(() => {
    if (prevStoreValueRef.current !== storeValue) {
      prevStoreValueRef.current = storeValue;
      setOptimisticValue(null);
    }
  }, [storeValue]);

  const advance = useCallback(() => {
    const next = storeValue >= dailyTarget ? 0 : storeValue + 1;
    setOptimisticValue(next);
  }, [storeValue, dailyTarget]);

  return {value: optimisticValue ?? storeValue, advance};
}
