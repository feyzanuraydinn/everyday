import {useCallback, useEffect, useRef} from 'react';

/**
 * Prevents a nested Pressable's tap from bubbling to its parent. Call
 * `suppress()` inside the inner onPress; the parent onPress should call
 * `consume()` first and bail when it returns true.
 */
export function useTapSuppression(durationMs = 100) {
  const pressedRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const suppress = useCallback(() => {
    pressedRef.current = true;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      pressedRef.current = false;
    }, durationMs);
  }, [durationMs]);

  const consume = useCallback(() => {
    if (pressedRef.current) {
      pressedRef.current = false;
      return true;
    }
    return false;
  }, []);

  return {suppress, consume};
}
