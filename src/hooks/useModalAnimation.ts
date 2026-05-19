import {useEffect, useState} from 'react';
import {Dimensions} from 'react-native';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import type {AnimatedStyle} from 'react-native-reanimated';
import type {ViewStyle} from 'react-native';

const SCREEN_HEIGHT = Dimensions.get('window').height;

interface UseModalAnimationOptions {
  type?: 'slide' | 'fade';
  backdropOpacity?: number;
}

interface UseModalAnimationResult {
  modalVisible: boolean;
  mounted: boolean;
  backdropStyle: AnimatedStyle<ViewStyle>;
  contentStyle: AnimatedStyle<ViewStyle>;
}

export function useModalAnimation(
  visible: boolean,
  options?: UseModalAnimationOptions,
): UseModalAnimationResult {
  const type = options?.type ?? 'slide';
  const maxBackdrop = options?.backdropOpacity ?? 0.5;

  const [modalVisible, setModalVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  const translateY = useSharedValue(SCREEN_HEIGHT);
  const backdrop = useSharedValue(0);
  const contentOpacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      setModalVisible(true);
      setMounted(true);

      // Open animation
      backdrop.value = withTiming(maxBackdrop, {
        duration: 300,
        easing: Easing.out(Easing.ease),
      });

      if (type === 'slide') {
        translateY.value = withTiming(0, {
          duration: 300,
          easing: Easing.out(Easing.cubic),
        });
      } else {
        contentOpacity.value = withTiming(1, {duration: 250});
      }
    } else if (modalVisible) {
      // Close animation
      backdrop.value = withTiming(0, {duration: 200});

      if (type === 'slide') {
        translateY.value = withTiming(
          SCREEN_HEIGHT,
          {duration: 250, easing: Easing.in(Easing.cubic)},
          finished => {
            if (finished) {
              runOnJS(setModalVisible)(false);
            }
          },
        );
      } else {
        contentOpacity.value = withTiming(0, {duration: 200}, finished => {
          if (finished) {
            runOnJS(setModalVisible)(false);
          }
        });
      }
    }
  }, [visible, type, maxBackdrop, modalVisible, backdrop, contentOpacity, translateY]);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdrop.value,
  }));

  const contentStyle = useAnimatedStyle(() => {
    if (type === 'slide') {
      return {transform: [{translateY: translateY.value}]};
    }
    return {opacity: contentOpacity.value};
  });

  return {modalVisible, mounted, backdropStyle, contentStyle};
}
