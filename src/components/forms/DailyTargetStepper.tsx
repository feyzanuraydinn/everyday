import {View, Pressable} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {useTranslation} from 'react-i18next';

import {haptics} from '@/lib/haptics';
import {useIconColor} from '@/hooks/useIconColor';
import {Text} from '@/components/ui/Text';
import {cn} from '@/lib/utils';

interface DailyTargetStepperProps {
  value: number;
  onChange: (value: number) => void;
  onOpenEditor: () => void;
  min?: number;
  max?: number;
}

export function DailyTargetStepper({
  value,
  onChange,
  onOpenEditor,
  min = 1,
  max = 999,
}: DailyTargetStepperProps) {
  const {t} = useTranslation();
  const btnIconColor = useIconColor();

  const handleDecrement = () => {
    if (value > min) {
      haptics.selection();
      onChange(value - 1);
    }
  };

  const handleIncrement = () => {
    if (value < max) {
      haptics.selection();
      onChange(value + 1);
    }
  };

  const handleEdit = () => {
    haptics.selection();
    onOpenEditor();
  };

  return (
    <View className="flex-row items-center gap-2">
      <View className="flex-1 flex-row items-center rounded-xl bg-zinc-100 dark:bg-zinc-900 px-4 py-3">
        <Text className="text-lg font-bold">{value}</Text>
        <Text className="ml-2 text-zinc-500">{t('habit.perDay')}</Text>
      </View>

      <Pressable
        onPress={handleDecrement}
        disabled={value <= min}
        className={cn(
          'h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900',
          value <= min && 'opacity-30',
        )}
        role="button"
        aria-label={t('common.decrease')}
        aria-disabled={value <= min}>
        <MaterialIcons name="remove" size={22} color={btnIconColor} />
      </Pressable>

      <Pressable
        onPress={handleIncrement}
        disabled={value >= max}
        className={cn(
          'h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900',
          value >= max && 'opacity-30',
        )}
        role="button"
        aria-label={t('common.increase')}
        aria-disabled={value >= max}>
        <MaterialIcons name="add" size={22} color={btnIconColor} />
      </Pressable>

      <Pressable
        onPress={handleEdit}
        className="h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900"
        role="button"
        aria-label={t('common.edit')}>
        <MaterialIcons name="edit" size={20} color={btnIconColor} />
      </Pressable>
    </View>
  );
}
