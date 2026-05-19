import {View} from 'react-native';
import {useTranslation} from 'react-i18next';

import {ACCENT, MUTED_FOREGROUND} from '@/config/theme';
import {Text} from '@/components/ui/Text';
import {IconButton} from '@/components/ui/IconButton';
import {useAppNavigation} from '@/navigation/types';
import {cn} from '@/lib/utils';

interface HomeHeaderProps {
  className?: string;
}

export function HomeHeader({className}: HomeHeaderProps) {
  const {t} = useTranslation();
  const navigation = useAppNavigation();

  const handleSettings = () => {
    navigation.navigate('SettingsRoot');
  };

  const handleStats = () => {
    navigation.navigate('Stats');
  };

  const handleAddHabit = () => {
    navigation.navigate('AddHabit');
  };

  return (
    <View
      className={cn(
        'relative flex-row items-center px-2 pb-3 pt-2',
        className,
      )}>
      {/* Left button — flush to left edge */}
      <View className="z-10">
        <IconButton icon="settings" onPress={handleSettings} color={MUTED_FOREGROUND} haptic="light" aria-label={t('common.settings')} />
      </View>

      {/* Center title — absolute, truly centered */}
      <View
        className="absolute inset-x-0 items-center justify-center"
        pointerEvents="none">
        <Text variant="h2" style={{color: ACCENT}}>
          Everyday
        </Text>
      </View>

      {/* Spacer */}
      <View className="flex-1" />

      {/* Right buttons — flush to right edge */}
      <View className="z-10 flex-row items-center">
        <IconButton icon="bar-chart" onPress={handleStats} color={MUTED_FOREGROUND} haptic="light" aria-label={t('common.statistics')} />
        <IconButton icon="add" onPress={handleAddHabit} color={ACCENT} size={28} haptic="medium" aria-label={t('home.addHabit')} />
      </View>
    </View>
  );
}
