import {forwardRef} from 'react';
import {View, type ViewProps} from 'react-native';
import {cva, type VariantProps} from 'class-variance-authority';

import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';

export const badgeVariants = cva('flex-row items-center rounded-full', {
  variants: {
    variant: {
      default: 'bg-accent/20 px-3 py-1',
      outline: 'border border-zinc-600 px-3 py-1',
      muted: 'bg-zinc-200 px-3 py-1 dark:bg-zinc-800',
    },
    size: {
      sm: 'px-2 py-0.5',
      default: 'px-3 py-1',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

interface BadgeProps extends ViewProps, VariantProps<typeof badgeVariants> {
  className?: string;
  label: string;
  leftIcon?: React.ReactNode;
}

export const Badge = forwardRef<View, BadgeProps>(
  ({className, variant, size, label, leftIcon, ...props}, ref) => {
    return (
      <View
        ref={ref}
        className={cn(badgeVariants({variant, size}), className)}
        {...props}
      >
        {leftIcon && <View className="mr-1">{leftIcon}</View>}
        <Text
          className={cn(
            'text-sm font-medium',
            variant === 'default' && 'text-accent',
            variant === 'outline' && 'text-white',
            variant === 'muted' && 'text-zinc-400',
          )}
        >
          {label}
        </Text>
      </View>
    );
  },
);

Badge.displayName = 'Badge';
