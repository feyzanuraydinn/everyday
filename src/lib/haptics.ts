import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

export const haptics = {
  selection: () => ReactNativeHapticFeedback.trigger('selection'),
  light: () => ReactNativeHapticFeedback.trigger('impactLight'),
  medium: () => ReactNativeHapticFeedback.trigger('impactMedium'),
  success: () => ReactNativeHapticFeedback.trigger('notificationSuccess'),
} as const;
