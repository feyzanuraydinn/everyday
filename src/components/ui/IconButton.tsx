import {Pressable, type StyleProp, type ViewStyle} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';

import {cn} from '@/lib/utils';
import {haptics} from '@/lib/haptics';
import {useIconColor} from '@/hooks/useIconColor';

type HapticType = 'selection' | 'light' | 'medium' | 'none';

interface IconButtonProps {
  icon: string;
  onPress: () => void;
  color?: string;
  size?: number;
  haptic?: HapticType;
  hitSlop?: number;
  className?: string;
  style?: StyleProp<ViewStyle>;
  'aria-label': string;
}

const hapticMap = {
  selection: haptics.selection,
  light: haptics.light,
  medium: haptics.medium,
  none: undefined,
} as const;

export function IconButton({
  icon,
  onPress,
  color,
  size = 24,
  haptic = 'none',
  hitSlop = 8,
  className,
  style,
  'aria-label': ariaLabel,
}: IconButtonProps) {
  const defaultColor = useIconColor();
  const resolvedColor = color ?? defaultColor;

  const handlePress = () => {
    hapticMap[haptic]?.();
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      className={cn('h-10 w-10 items-center justify-center rounded-full', className)}
      style={style}
      role="button"
      aria-label={ariaLabel}
      hitSlop={hitSlop}>
      <MaterialIcons name={icon} size={size} color={resolvedColor} />
    </Pressable>
  );
}
