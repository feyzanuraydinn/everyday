import {useRef, useCallback} from 'react';
import type {GestureResponderEvent} from 'react-native';

const TOUCH_SLOP = 10;
const LONG_PRESS_MS = 250;
const TAP_MAX_MS = 250;

interface UseTouchGestureOptions {
  onTap?: () => void;
  onLongPress?: () => void;
}

export function useTouchGesture({onTap, onLongPress}: UseTouchGestureOptions) {
  const touchRef = useRef({x: 0, y: 0, time: 0, moved: false});
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleTouchStart = useCallback(
    (e: GestureResponderEvent) => {
      const {pageX, pageY} = e.nativeEvent;
      touchRef.current = {x: pageX, y: pageY, time: Date.now(), moved: false};
      longPressTimer.current = setTimeout(() => {
        if (!touchRef.current.moved) {
          touchRef.current.moved = true;
          onLongPress?.();
        }
      }, LONG_PRESS_MS);
    },
    [onLongPress],
  );

  const handleTouchMove = useCallback((e: GestureResponderEvent) => {
    const {pageX, pageY} = e.nativeEvent;
    const dx = Math.abs(pageX - touchRef.current.x);
    const dy = Math.abs(pageY - touchRef.current.y);
    if (dx > TOUCH_SLOP || dy > TOUCH_SLOP) {
      touchRef.current.moved = true;
      if (longPressTimer.current) clearTimeout(longPressTimer.current);
    }
  }, []);

  const handleTouchEnd = useCallback(() => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
    const elapsed = Date.now() - touchRef.current.time;
    if (!touchRef.current.moved && elapsed < TAP_MAX_MS) {
      onTap?.();
    }
  }, [onTap]);

  const handleTouchCancel = useCallback(() => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
  }, []);

  return {
    onTouchStart: handleTouchStart,
    onTouchMove: handleTouchMove,
    onTouchEnd: handleTouchEnd,
    onTouchCancel: handleTouchCancel,
  };
}
