import {useEffect} from 'react';
import type {ScrollView} from 'react-native';

/**
 * Scrolls a horizontal ScrollView to its end after a short delay, once the
 * `isReady` flag flips true. Used by heatmaps and month grids that should
 * land showing the most recent column after layout has settled.
 */
export function useScrollToEndOnReady(
  ref: React.RefObject<ScrollView | null>,
  isReady: boolean,
  delayMs = 50,
) {
  useEffect(() => {
    if (!isReady) return;
    const timer = setTimeout(() => {
      ref.current?.scrollToEnd({animated: false});
    }, delayMs);
    return () => clearTimeout(timer);
  }, [ref, isReady, delayMs]);
}
