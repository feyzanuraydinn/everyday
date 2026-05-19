import {View} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';

import {cn} from '@/lib/utils';
import {isLightColor} from '@/lib/colors';
import {ICON_ON_LIGHT_BG, ICON_ON_ACCENT} from '@/config/theme';

type IconSize = 'sm' | 'md' | 'lg';

const SIZE_MAP: Record<IconSize, {container: string; icon: number}> = {
  sm: {container: 'h-8 w-8 rounded-lg', icon: 18},
  md: {container: 'h-10 w-10 rounded-xl', icon: 22},
  lg: {container: 'h-14 w-14 rounded-2xl', icon: 30},
};

interface HabitIconProps {
  className?: string;
  icon: string;
  color: string;
  size?: IconSize;
}

export function HabitIcon({
  className,
  icon,
  color,
  size = 'md',
}: HabitIconProps) {
  const sizeConfig = SIZE_MAP[size];
  const iconColor = isLightColor(color) ? ICON_ON_LIGHT_BG : ICON_ON_ACCENT;

  return (
    <View
      style={{backgroundColor: color}}
      className={cn(
        'items-center justify-center',
        sizeConfig.container,
        className,
      )}>
      <MaterialIcons name={icon} size={sizeConfig.icon} color={iconColor} />
    </View>
  );
}
