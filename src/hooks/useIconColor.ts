import {useColorScheme} from 'nativewind';
import {DARK_THEME, LIGHT_THEME} from '@/config/theme';

export function useIconColor(): string {
  const {colorScheme} = useColorScheme();
  return colorScheme === 'dark' ? DARK_THEME.foreground : LIGHT_THEME.foreground;
}
