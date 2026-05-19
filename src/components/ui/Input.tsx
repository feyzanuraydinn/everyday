import {forwardRef} from 'react';
import {View, TextInput, type TextInputProps} from 'react-native';

import {MUTED_FOREGROUND} from '@/config/theme';
import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';

interface InputProps extends TextInputProps {
  className?: string;
  label?: string;
  error?: string;
}

export const Input = forwardRef<TextInput, InputProps>(
  ({className, label, error, ...props}, ref) => {
    return (
      <View className="gap-1.5">
        {label && <Text variant="label">{label}</Text>}
        <TextInput
          ref={ref}
          className={cn(
            'rounded-xl border bg-zinc-100 px-4 py-3 text-base text-zinc-900 dark:bg-zinc-900 dark:text-white',
            error ? 'border-red-500' : 'border-zinc-300 dark:border-zinc-700',
            props.multiline && 'min-h-[100px] py-3',
            className,
          )}
          placeholderTextColor={MUTED_FOREGROUND}
          textAlignVertical={props.multiline ? 'top' : 'center'}
          aria-label={props['aria-label'] ?? label}
          {...props}
        />
        {error && (
          <Text className="text-sm text-red-500">{error}</Text>
        )}
      </View>
    );
  },
);

Input.displayName = 'Input';
