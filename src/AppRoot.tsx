import {useCallback, useEffect, useState} from 'react';
import {StatusBar, View} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import BootSplash from 'react-native-bootsplash';

import i18n from '@/i18n';
import {RootNavigator} from '@/navigation/RootNavigator';
import {initializeNotifications} from '@/lib/notifications';
import {ThemeSync} from '@/components/ThemeSync';
import {SplashOverlay} from '@/components/shared/SplashOverlay';
import {NotificationMigration} from '@/components/shared/NotificationMigration';
import {NavigationBarFill} from '@/components/layout/NavigationBarFill';
import {useSettingsStore} from '@/stores/useSettingsStore';
import {DARK_THEME, LIGHT_THEME} from '@/config/theme';

export function AppRoot() {
  const theme = useSettingsStore(s => s.settings.theme);
  const isDark = theme === 'dark';
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        await initializeNotifications(i18n.t('notifications.channelName'));
      } finally {
        // Always hide BootSplash — our custom SplashOverlay takes over
        await BootSplash.hide({fade: false});
      }
    };
    void init().catch(() => {});
  }, []);

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        <ThemeSync />
        <NotificationMigration />
        <StatusBar
          barStyle={isDark ? 'light-content' : 'dark-content'}
          backgroundColor={isDark ? DARK_THEME.background : LIGHT_THEME.background}
        />
        {/* Navigator mounts immediately so views pre-load behind the splash */}
        <RootNavigator />
        <NavigationBarFill />
        {/* Splash overlay sits on top — fades out after views have mounted */}
        {showSplash && (
          <View style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0}}>
            <SplashOverlay onFinish={handleSplashFinish} duration={1800} />
          </View>
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
