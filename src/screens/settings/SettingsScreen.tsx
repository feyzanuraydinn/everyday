import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import MaterialIcons from '@react-native-vector-icons/material-icons';

import {ICON_ON_ACCENT, SETTINGS_ICON_COLORS} from '@/config/theme';
import {NavigationRow} from '@/components/ui/NavigationRow';
import {ScreenHeader} from '@/components/layout/ScreenHeader';
import {useSettingsNavigation} from '@/navigation/types';
import {useAppNavigation} from '@/navigation/types';

function SettingsIcon({name, color}: {name: string; color: string}) {
  return (
    <View
      style={{backgroundColor: color}}
      className="h-8 w-8 items-center justify-center rounded-lg">
      <MaterialIcons name={name} size={18} color={ICON_ON_ACCENT} />
    </View>
  );
}

export function SettingsScreen() {
  const {t} = useTranslation();
  const settingsNav = useSettingsNavigation();
  const rootNav = useAppNavigation();

  return (
    <View className="flex-1 bg-white dark:bg-[#0A0A0A]">
      <ScreenHeader title={t('settings.title')} onBack={() => rootNav.goBack()} icon="close" />

      <View className="px-5">
        <NavigationRow
          icon={<SettingsIcon name="tune" color={SETTINGS_ICON_COLORS.pink} />}
          label={t('settings.general')}
          onPress={() => settingsNav.navigate('General')}
        />
        <NavigationRow
          icon={<SettingsIcon name="palette" color={SETTINGS_ICON_COLORS.yellow} />}
          label={t('settings.theme')}
          onPress={() => settingsNav.navigate('Theme')}
        />
        <NavigationRow
          icon={<SettingsIcon name="language" color={SETTINGS_ICON_COLORS.blue} />}
          label={t('settings.language')}
          onPress={() => settingsNav.navigate('Language')}
        />
        <NavigationRow
          icon={<SettingsIcon name="archive" color={SETTINGS_ICON_COLORS.green} />}
          label={t('settings.archived')}
          onPress={() => settingsNav.navigate('Archived')}
        />
        <NavigationRow
          icon={<SettingsIcon name="description" color={SETTINGS_ICON_COLORS.purple} />}
          label={t('settings.export')}
          onPress={() => settingsNav.navigate('Export')}
        />
        <NavigationRow
          icon={<SettingsIcon name="reorder" color={SETTINGS_ICON_COLORS.pink} />}
          label={t('settings.reorder')}
          onPress={() => settingsNav.navigate('Reorder')}
        />
      </View>
    </View>
  );
}
