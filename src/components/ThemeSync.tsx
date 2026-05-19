import {useEffect} from 'react';
import {useColorScheme} from 'nativewind';

import {useSettingsStore} from '@/stores/useSettingsStore';

export function ThemeSync() {
  const {setColorScheme} = useColorScheme();
  const theme = useSettingsStore(s => s.settings.theme);

  useEffect(() => {
    setColorScheme(theme);
  }, [theme, setColorScheme]);

  return null;
}
