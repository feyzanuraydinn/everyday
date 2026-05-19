import {useMemo} from 'react';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {ACCENT, DARK_THEME, LIGHT_THEME} from '@/config/theme';
import type {RootStackParamList} from '@/types/navigation';
import {HomeScreen} from '@/screens/home/HomeScreen';
import {HabitDetailScreen} from '@/screens/habits/HabitDetailScreen';
import {StatsScreen} from '@/screens/stats/StatsScreen';
import {AddHabitScreen} from '@/screens/habits/AddHabitScreen';
import {EditHabitScreen} from '@/screens/habits/EditHabitScreen';
import {SettingsNavigator} from '@/navigation/SettingsNavigator';
import {useSettingsStore} from '@/stores/useSettingsStore';

const Stack = createNativeStackNavigator<RootStackParamList>();

const MODAL_OPTIONS = {
  presentation: 'transparentModal' as const,
  animation: 'none' as const,
  contentStyle: {backgroundColor: 'transparent'},
};

export function RootNavigator() {
  const theme = useSettingsStore(s => s.settings.theme);
  const isDark = theme === 'dark';

  const navTheme = useMemo(
    () => ({
      ...DefaultTheme,
      dark: isDark,
      colors: {
        ...DefaultTheme.colors,
        background: isDark ? DARK_THEME.background : LIGHT_THEME.background,
        card: isDark ? DARK_THEME.background : LIGHT_THEME.background,
        border: isDark ? DARK_THEME.border : LIGHT_THEME.border,
        text: isDark ? DARK_THEME.foreground : LIGHT_THEME.foreground,
        primary: ACCENT,
      },
    }),
    [isDark],
  );

  const contentBg = isDark ? DARK_THEME.background : LIGHT_THEME.background;

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: {backgroundColor: contentBg},
          navigationBarColor: contentBg,
        }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen
          name="HabitDetail"
          component={HabitDetailScreen}
          options={MODAL_OPTIONS}
        />
        <Stack.Screen
          name="Stats"
          component={StatsScreen}
          options={MODAL_OPTIONS}
        />
        <Stack.Screen
          name="AddHabit"
          component={AddHabitScreen}
          options={MODAL_OPTIONS}
        />
        <Stack.Screen
          name="EditHabit"
          component={EditHabitScreen}
          options={MODAL_OPTIONS}
        />
        <Stack.Screen
          name="SettingsRoot"
          component={SettingsNavigator}
          options={{
            ...MODAL_OPTIONS,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
