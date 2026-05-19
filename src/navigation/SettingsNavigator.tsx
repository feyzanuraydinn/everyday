import {createNativeStackNavigator} from '@react-navigation/native-stack';

import type {SettingsStackParamList} from '@/types/navigation';
import {SettingsScreen} from '@/screens/settings/SettingsScreen';
import {GeneralScreen} from '@/screens/settings/GeneralScreen';
import {ThemeScreen} from '@/screens/settings/ThemeScreen';
import {LanguageScreen} from '@/screens/settings/LanguageScreen';
import {ArchivedScreen} from '@/screens/settings/ArchivedScreen';
import {ExportScreen} from '@/screens/settings/ExportScreen';
import {ReorderScreen} from '@/screens/settings/ReorderScreen';
import {ModalScreen} from '@/components/layout/ModalScreen';
import {DARK_THEME, LIGHT_THEME} from '@/config/theme';
import {useSettingsStore} from '@/stores/useSettingsStore';
import {useAppNavigation} from '@/navigation/types';

const Stack = createNativeStackNavigator<SettingsStackParamList>();

export function SettingsNavigator() {
  const theme = useSettingsStore(s => s.settings.theme);
  const isDark = theme === 'dark';
  const contentBg = isDark ? DARK_THEME.background : LIGHT_THEME.background;
  const navigation = useAppNavigation();

  return (
    <ModalScreen onClose={() => navigation.goBack()}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: {backgroundColor: contentBg},
          animation: 'slide_from_right',
        }}>
        <Stack.Screen name="SettingsMain" component={SettingsScreen} />
        <Stack.Screen name="General" component={GeneralScreen} />
        <Stack.Screen name="Theme" component={ThemeScreen} />
        <Stack.Screen name="Language" component={LanguageScreen} />
        <Stack.Screen name="Archived" component={ArchivedScreen} />
        <Stack.Screen name="Export" component={ExportScreen} />
        <Stack.Screen name="Reorder" component={ReorderScreen} />
      </Stack.Navigator>
    </ModalScreen>
  );
}
