import {View, Pressable} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';

import {MUTED_FOREGROUND} from '@/config/theme';
import {Text} from '@/components/ui/Text';

interface FormActionRowProps {
  label: string;
  value: string;
  onPress: () => void;
  'aria-label'?: string;
  className?: string;
}

export function FormActionRow({
  label,
  value,
  onPress,
  'aria-label': ariaLabel,
  className,
}: FormActionRowProps) {
  return (
    <View className={className}>
      <Text variant="label" className="mb-1.5">
        {label}
      </Text>
      <Pressable
        onPress={onPress}
        className="flex-row items-center justify-between rounded-xl bg-zinc-100 px-4 py-3 dark:bg-zinc-900"
        role="button"
        aria-label={ariaLabel ?? label}>
        <Text variant="body">{value}</Text>
        <MaterialIcons name="chevron-right" size={20} color={MUTED_FOREGROUND} />
      </Pressable>
    </View>
  );
}
