import {Pressable} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {haptics} from '@/lib/haptics';
import Animated from 'react-native-reanimated';
import {useTranslation} from 'react-i18next';

import {cn} from '@/lib/utils';
import {ICON_ON_ACCENT, ICON_UNCHECKED} from '@/config/theme';
import {useToggleBounce} from '@/hooks/useToggleBounce';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface HabitCheckButtonProps {
  className?: string;
  isCompleted: boolean;
  color: string;
  onToggle: () => void;
}

export function HabitCheckButton({
  className,
  isCompleted,
  color,
  onToggle,
}: HabitCheckButtonProps) {
  const {t} = useTranslation();
  const {animatedStyle, trigger} = useToggleBounce();

  const handlePress = () => {
    trigger();
    (isCompleted ? haptics.light : haptics.medium)();
    onToggle();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[
        animatedStyle,
        isCompleted ? {backgroundColor: color} : undefined,
      ]}
      className={cn(
        'h-12 w-12 items-center justify-center rounded-full',
        !isCompleted && 'border-2 border-zinc-300 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900',
        className,
      )}
      role="checkbox"
      aria-checked={isCompleted}
      aria-label={t('habit.toggleCompletion')}>
      <MaterialIcons
        name="check"
        size={24}
        color={isCompleted ? ICON_ON_ACCENT : ICON_UNCHECKED}
      />
    </AnimatedPressable>
  );
}
