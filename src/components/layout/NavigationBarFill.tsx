import {View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {useSettingsStore} from '@/stores/useSettingsStore';
import {DARK_THEME, LIGHT_THEME} from '@/config/theme';

/** Fills the system navigation-bar inset area with the theme background so it
 *  always matches the app surface, even on gesture-nav devices. */
export function NavigationBarFill() {
  const theme = useSettingsStore(s => s.settings.theme);
  const insets = useSafeAreaInsets();
  if (insets.bottom === 0) return null;
  const backgroundColor =
    theme === 'dark' ? DARK_THEME.background : LIGHT_THEME.background;
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: insets.bottom,
        backgroundColor,
      }}
    />
  );
}
