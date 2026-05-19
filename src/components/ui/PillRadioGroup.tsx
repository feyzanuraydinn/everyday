import {View, Pressable} from 'react-native';

import {Text} from '@/components/ui/Text';
import {haptics} from '@/lib/haptics';
import {cn} from '@/lib/utils';

export interface PillRadioOption<T extends string | number | null> {
  value: T;
  label: string;
  ariaLabel?: string;
}

interface PillRadioGroupProps<T extends string | number | null> {
  options: ReadonlyArray<PillRadioOption<T>>;
  value: T;
  onChange: (value: T) => void;
  /** Container row className. Default: `flex-row gap-2`. */
  className?: string;
  /** Per-pill className. Default: `flex-1 rounded-xl items-center py-3`. */
  pillClassName?: string;
  /** Label className applied to every pill. Default: `text-sm font-medium`. */
  labelClassName?: string;
  /** Skip the selection haptic. Default: false. */
  noHaptic?: boolean;
}

/** Generic radio group rendered as a row of rounded pills — used for day-count
 *  selectors, streak presets, weekday pickers, etc. */
export function PillRadioGroup<T extends string | number | null>({
  options,
  value,
  onChange,
  className,
  pillClassName,
  labelClassName,
  noHaptic = false,
}: PillRadioGroupProps<T>) {
  return (
    <View className={cn('flex-row gap-2', className)}>
      {options.map(opt => {
        const isSelected = opt.value === value;
        return (
          <Pressable
            key={String(opt.value)}
            onPress={() => {
              if (!noHaptic) haptics.selection();
              onChange(opt.value);
            }}
            className={cn(
              'flex-1 items-center rounded-xl py-3',
              isSelected ? 'bg-accent' : 'bg-zinc-200 dark:bg-zinc-800',
              pillClassName,
            )}
            role="radio"
            aria-checked={isSelected}
            aria-label={opt.ariaLabel ?? opt.label}>
            <Text
              className={cn(
                'text-sm font-medium',
                isSelected ? 'text-white' : 'text-zinc-400',
                labelClassName,
              )}>
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
