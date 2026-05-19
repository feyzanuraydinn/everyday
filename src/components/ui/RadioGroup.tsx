import {View, Pressable} from 'react-native';
import {useTranslation} from 'react-i18next';
import MaterialIcons from '@react-native-vector-icons/material-icons';

import {ACCENT, MUTED_FOREGROUND} from '@/config/theme';
import {haptics} from '@/lib/haptics';
import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';

interface RadioOption<T extends string> {
  value: T;
  labelKey: string;
  icon?: string;
}

interface RadioGroupProps<T extends string> {
  options: ReadonlyArray<RadioOption<T>>;
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function RadioGroup<T extends string>({
  options,
  value,
  onChange,
  className,
}: RadioGroupProps<T>) {
  const {t} = useTranslation();

  return (
    <View className={cn('gap-2', className)}>
      {options.map(option => {
        const isSelected = value === option.value;
        return (
          <Pressable
            key={option.value}
            onPress={() => {
              haptics.selection();
              onChange(option.value);
            }}
            className={cn(
              'flex-row items-center rounded-xl px-4 py-4',
              isSelected ? 'bg-accent/10' : 'bg-zinc-100 dark:bg-zinc-900',
            )}
            role="radio"
            aria-checked={isSelected}
            aria-label={t(option.labelKey)}>
            {option.icon ? (
              <MaterialIcons
                name={option.icon}
                size={22}
                color={isSelected ? ACCENT : MUTED_FOREGROUND}
              />
            ) : null}
            <Text
              variant="body"
              className={cn(
                'flex-1 font-medium',
                option.icon && 'ml-3',
                isSelected && 'text-accent',
              )}>
              {t(option.labelKey)}
            </Text>
            {isSelected ? (
              <MaterialIcons name="check" size={22} color={ACCENT} />
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}
