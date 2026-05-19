import {useTranslation} from 'react-i18next';

import {ScreenWrapper} from '@/components/layout/ScreenWrapper';
import {ScreenHeader} from '@/components/layout/ScreenHeader';
import {RadioGroup} from '@/components/ui/RadioGroup';
import {useSettingsStore} from '@/stores/useSettingsStore';
import {useSettingsNavigation} from '@/navigation/types';
import type {Language} from '@/types';

const LANGUAGE_OPTIONS: ReadonlyArray<{value: Language; labelKey: string}> = [
  {value: 'tr', labelKey: 'settings.turkish'},
  {value: 'en', labelKey: 'settings.english'},
];

export function LanguageScreen() {
  const {t} = useTranslation();
  const navigation = useSettingsNavigation();
  const language = useSettingsStore(s => s.settings.language);
  const setLanguage = useSettingsStore(s => s.setLanguage);

  return (
    <ScreenWrapper>
      <ScreenHeader title={t('settings.language')} onBack={() => navigation.goBack()} />

      <RadioGroup
        options={LANGUAGE_OPTIONS}
        value={language}
        onChange={setLanguage}
        className="px-5 pt-4"
      />
    </ScreenWrapper>
  );
}
