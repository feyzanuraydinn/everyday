import {Pressable, View} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {haptics} from '@/lib/haptics';
import Animated from 'react-native-reanimated';
import {useTranslation} from 'react-i18next';

import {ACCENT, MUTED_FOREGROUND} from '@/config/theme';
import {useUIStore} from '@/stores/useUIStore';
import type {ViewMode} from '@/types';
import {cn} from '@/lib/utils';
import {usePressBounce} from '@/hooks/useToggleBounce';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const VIEW_MODES: Array<{mode: ViewMode; icon: string; labelKey: string}> = [
  {mode: 'yearHeatmap', icon: 'grid-on', labelKey: 'home.yearHeatmapLabel'},
  {mode: 'dayColumns', icon: 'check-circle', labelKey: 'home.dayColumnsLabel'},
  {mode: 'monthCards', icon: 'calendar-view-month', labelKey: 'home.monthCardsLabel'},
];

interface ViewModeSwitcherProps {
  className?: string;
}

export function ViewModeSwitcher({className}: ViewModeSwitcherProps) {
  const {t} = useTranslation();
  const viewMode = useUIStore(s => s.viewMode);
  const setViewMode = useUIStore(s => s.setViewMode);

  return (
    <View
      className={cn(
        'absolute bottom-6 left-0 right-0 items-center',
        className,
      )}>
      <View className="flex-row items-center rounded-full bg-zinc-200 px-2 py-2 dark:bg-zinc-900">
        {VIEW_MODES.map(item => (
          <ViewModeButton
            key={item.mode}
            mode={item.mode}
            icon={item.icon}
            label={t(item.labelKey)}
            isActive={viewMode === item.mode}
            onPress={() => {
              haptics.light();
              setViewMode(item.mode);
            }}
          />
        ))}
      </View>
    </View>
  );
}

interface ViewModeButtonProps {
  mode: ViewMode;
  icon: string;
  label: string;
  isActive: boolean;
  onPress: () => void;
}

function ViewModeButton({icon, label, isActive, onPress}: ViewModeButtonProps) {
  const {animatedStyle, onPressIn, onPressOut} = usePressBounce();

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={animatedStyle}
      className={cn(
        'mx-1 h-10 w-10 items-center justify-center rounded-full',
        isActive && 'bg-white dark:bg-zinc-800',
      )}
      hitSlop={4}
      role="button"
      aria-label={label}>
      <MaterialIcons
        name={icon}
        size={22}
        color={isActive ? ACCENT : MUTED_FOREGROUND}
      />
    </AnimatedPressable>
  );
}
