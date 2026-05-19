import {useEffect} from 'react';
import {View, StyleSheet} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
  runOnJS,
  interpolate,
} from 'react-native-reanimated';
import {ACCENT, DARK_THEME, LIGHT_THEME} from '@/config/theme';
import {useSettingsStore} from '@/stores/useSettingsStore';

interface SplashOverlayProps {
  onFinish: () => void;
  duration?: number;
}

export function SplashOverlay({onFinish, duration = 1800}: SplashOverlayProps) {
  const theme = useSettingsStore(s => s.settings.theme);
  const isDark = theme === 'dark';

  const bgColor = isDark ? DARK_THEME.background : LIGHT_THEME.background;
  const textColor = isDark ? DARK_THEME.foreground : LIGHT_THEME.foreground;
  const accentColor = ACCENT;

  const rotation = useSharedValue(0);
  const fadeOut = useSharedValue(1);
  const scaleValue = useSharedValue(0.9);
  const textOpacity = useSharedValue(0);

  useEffect(() => {
    // Fade in text
    textOpacity.value = withTiming(1, {duration: 400, easing: Easing.out(Easing.ease)});

    // Scale up entrance
    scaleValue.value = withTiming(1, {duration: 500, easing: Easing.out(Easing.cubic)});

    // Spin the ring continuously
    rotation.value = withRepeat(
      withTiming(360, {duration: 1200, easing: Easing.linear}),
      -1,
      false,
    );

    // After duration, fade out the entire overlay
    fadeOut.value = withDelay(
      duration,
      withTiming(0, {duration: 400, easing: Easing.in(Easing.ease)}, finished => {
        if (finished) {
          runOnJS(onFinish)();
        }
      }),
    );
  }, [duration, onFinish, fadeOut, rotation, scaleValue, textOpacity]);

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: fadeOut.value,
    transform: [{scale: interpolate(fadeOut.value, [0, 1], [1.05, 1])}],
  }));

  const spinnerStyle = useAnimatedStyle(() => ({
    transform: [{rotate: `${rotation.value}deg`}],
  }));

  const contentStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{scale: scaleValue.value}],
  }));

  return (
    <Animated.View style={[styles.overlay, {backgroundColor: bgColor}, overlayStyle]}>
      <Animated.View style={[styles.content, contentStyle]}>
        {/* Spinning ring */}
        <Animated.View style={[styles.ringContainer, spinnerStyle]}>
          <View
            style={[
              styles.ring,
              {
                borderColor: isDark ? DARK_THEME.border : LIGHT_THEME.border,
                borderTopColor: accentColor,
                borderRightColor: accentColor,
              },
            ]}
          />
        </Animated.View>

        {/* Text in center of ring */}
        <View style={styles.textContainer}>
          <Animated.Text style={[styles.titleLine2, {color: accentColor}]}>
            Everyday
          </Animated.Text>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const RING_SIZE = 160;
const RING_THICKNESS = 3;

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  ringContainer: {
    width: RING_SIZE,
    height: RING_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
  },
  ring: {
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
    borderWidth: RING_THICKNESS,
  },
  textContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleLine1: {
    fontSize: 22,
    fontWeight: '300',
    letterSpacing: 4,
  },
  titleLine2: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 4,
    marginTop: -2,
  },
});
