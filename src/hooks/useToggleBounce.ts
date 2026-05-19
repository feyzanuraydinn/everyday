import {useCallback} from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withSpring,
  Easing,
} from 'react-native-reanimated';

/** Squash-stretch bounce played once, fire-and-forget. Use this for toggles
 *  where the animation should fire after a tap (check, complete, etc.). */
export function useToggleBounce() {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  const trigger = useCallback(() => {
    scale.value = withSequence(
      withTiming(0.85, {duration: 120, easing: Easing.out(Easing.ease)}),
      withTiming(1.05, {duration: 180, easing: Easing.out(Easing.ease)}),
      withTiming(1, {duration: 140, easing: Easing.inOut(Easing.ease)}),
    );
  }, [scale]);

  return {animatedStyle, trigger};
}

/** Spring scale-down on press, scale-back on release. Use this for buttons
 *  that should feel tactile while held — pair with `onPressIn`/`onPressOut`. */
export function usePressBounce(pressedScale = 0.9) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  const onPressIn = useCallback(() => {
    scale.value = withSpring(pressedScale, {damping: 15, stiffness: 300});
  }, [scale, pressedScale]);

  const onPressOut = useCallback(() => {
    scale.value = withSpring(1, {damping: 15, stiffness: 300});
  }, [scale]);

  return {animatedStyle, onPressIn, onPressOut};
}
