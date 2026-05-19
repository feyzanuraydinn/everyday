import {createContext, useCallback, useContext, useEffect, useRef} from 'react';
import {View, Pressable, Dimensions, KeyboardAvoidingView, Platform} from 'react-native';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  Easing,
  runOnJS,
  interpolate,
} from 'react-native-reanimated';
import {Canvas, BackdropBlur, Fill} from '@shopify/react-native-skia';
import {useColorScheme} from 'nativewind';
import {useTranslation} from 'react-i18next';
import {haptics} from '@/lib/haptics';

import {DARK_THEME, LIGHT_THEME} from '@/config/theme';
import {DragHandle} from '@/components/ui/DragHandle';

interface ModalScreenProps {
  children: React.ReactNode;
  onClose: () => void;
  topOffset?: number;
  closeRef?: React.MutableRefObject<(() => void) | null>;
}

const DISMISS_THRESHOLD = 120;
const SCREEN_HEIGHT = Dimensions.get('window').height;

const ModalCloseContext = createContext<(() => void) | null>(null);

export function useModalClose(): () => void {
  const close = useContext(ModalCloseContext);
  if (!close) {
    throw new Error('useModalClose must be used within ModalScreen');
  }
  return close;
}

/** Non-throwing variant — returns null when used outside ModalScreen */
export function useModalCloseOptional(): (() => void) | null {
  return useContext(ModalCloseContext);
}

export function ModalScreen({
  children,
  onClose,
  topOffset = 0.08,
  closeRef,
}: ModalScreenProps) {
  const {t} = useTranslation();
  const {colorScheme} = useColorScheme();
  const isDark = colorScheme === 'dark';
  const translateY = useSharedValue(SCREEN_HEIGHT);
  const overlayOpacity = useSharedValue(0);
  const isClosing = useSharedValue(false);

  // Stable reference for onClose — always calls the latest onClose
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const fireClose = useCallback(() => {
    onCloseRef.current();
  }, []);

  const hapticSelection = useCallback(() => {
    haptics.selection();
  }, []);

  // Slide-up entrance animation
  useEffect(() => {
    translateY.value = withTiming(0, {
      duration: 300,
      easing: Easing.out(Easing.cubic),
    });
    overlayOpacity.value = withTiming(1, {
      duration: 300,
      easing: Easing.out(Easing.ease),
    });
  }, [translateY, overlayOpacity]);

  // Animated close — slides down then calls onClose after animation completes
  const animatedClose = useCallback(() => {
    if (isClosing.value) return;
    isClosing.value = true;

    translateY.value = withTiming(
      SCREEN_HEIGHT,
      {duration: 250, easing: Easing.in(Easing.cubic)},
      finished => {
        if (finished) {
          runOnJS(fireClose)();
        }
      },
    );
    overlayOpacity.value = withTiming(0, {duration: 200});
  }, [translateY, overlayOpacity, isClosing, fireClose]);

  // Expose animatedClose via closeRef for parent access
  useEffect(() => {
    if (closeRef) {
      closeRef.current = animatedClose;
      return () => { closeRef.current = null; };
    }
  }, [closeRef, animatedClose]);

  const handleBackdropPress = useCallback(() => {
    haptics.selection();
    animatedClose();
  }, [animatedClose]);

  const panGesture = Gesture.Pan()
    .onUpdate(e => {
      // Only allow downward drag
      if (e.translationY > 0 && !isClosing.value) {
        translateY.value = e.translationY;
        overlayOpacity.value = interpolate(
          e.translationY,
          [0, SCREEN_HEIGHT * 0.4],
          [1, 0],
        );
      }
    })
    .onEnd(e => {
      if (e.translationY > DISMISS_THRESHOLD && !isClosing.value) {
        isClosing.value = true;
        runOnJS(hapticSelection)();
        translateY.value = withTiming(
          SCREEN_HEIGHT,
          {duration: 250, easing: Easing.in(Easing.cubic)},
          finished => {
            if (finished) {
              runOnJS(fireClose)();
            }
          },
        );
        overlayOpacity.value = withTiming(0, {duration: 200});
      } else if (!isClosing.value) {
        translateY.value = withSpring(0, {damping: 20, stiffness: 300});
        overlayOpacity.value = withTiming(1, {duration: 150});
      }
    });

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{translateY: translateY.value}],
  }));

  const overlayAnimatedStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value,
  }));

  return (
    <ModalCloseContext.Provider value={animatedClose}>
      <View style={{flex: 1}}>
        {/* Full-screen blurred backdrop — tap to dismiss */}
        <Animated.View
          style={[
            {position: 'absolute', top: 0, left: 0, right: 0, bottom: 0},
            overlayAnimatedStyle,
          ]}>
          <Canvas style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0}} pointerEvents="none">
            <BackdropBlur blur={16}>
              <Fill color="rgba(0,0,0,0.3)" />
            </BackdropBlur>
          </Canvas>
          <Pressable
            onPress={handleBackdropPress}
            style={{flex: 1}}
            role="button"
            aria-label={t('common.close')}
          />
        </Animated.View>

        {/* Top spacer — lets taps pass through to backdrop */}
        <View style={{flex: topOffset}} pointerEvents="none" />

        {/* Bottom sheet card — slides up with keyboard avoidance */}
        <KeyboardAvoidingView
          style={{flex: 1}}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={0}>
          <Animated.View
            role="dialog"
            style={[
              {
                flex: 1,
                overflow: 'hidden' as const,
                borderTopLeftRadius: 24,
                borderTopRightRadius: 24,
                backgroundColor: isDark ? DARK_THEME.background : LIGHT_THEME.background,
              },
              cardAnimatedStyle,
            ]}>
            {/* Drag handle — swipe down to dismiss */}
            <GestureDetector gesture={panGesture}>
              <Animated.View style={{minHeight: 32}}>
                <DragHandle />
              </Animated.View>
            </GestureDetector>

            {children}
          </Animated.View>
        </KeyboardAvoidingView>
      </View>
    </ModalCloseContext.Provider>
  );
}
