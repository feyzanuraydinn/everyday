import {useTranslation} from 'react-i18next';

import {ScreenWrapper} from '@/components/layout/ScreenWrapper';
import {ScreenHeader} from '@/components/layout/ScreenHeader';
import {RadioGroup} from '@/components/ui/RadioGroup';
import {useSettingsStore} from '@/stores/useSettingsStore';
import {useSettingsNavigation} from '@/navigation/types';
import type {ThemeMode} from '@/types';

const THEME_OPTIONS: ReadonlyArray<{value: ThemeMode; labelKey: string; icon: string}> = [
  {value: 'dark', labelKey: 'settings.dark', icon: 'dark-mode'},
  {value: 'light', labelKey: 'settings.light', icon: 'light-mode'},
  {value: 'system', labelKey: 'settings.system', icon: 'settings-brightness'},
];

export function ThemeScreen() {
  const {t} = useTranslation();
  const navigation = useSettingsNavigation();
  const theme = useSettingsStore(s => s.settings.theme);
  const setTheme = useSettingsStore(s => s.setTheme);

  return (
    <ScreenWrapper>
      <ScreenHeader title={t('settings.theme')} onBack={() => navigation.goBack()} />

      <RadioGroup
        options={THEME_OPTIONS}
        value={theme}
        onChange={setTheme}
        className="px-5 pt-4"
      />
    </ScreenWrapper>
  );
}
