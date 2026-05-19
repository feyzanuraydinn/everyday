import {forwardRef} from 'react';
import {
  Pressable,
  ActivityIndicator,
  View,
  type PressableProps,
} from 'react-native';
import {cva, type VariantProps} from 'class-variance-authority';
import {haptics} from '@/lib/haptics';

import {ICON_ON_ACCENT} from '@/config/theme';
import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';

export const buttonVariants = cva(
  'flex-row items-center justify-center rounded-xl',
  {
    variants: {
      variant: {
        primary: 'bg-accent',
        secondary: 'bg-zinc-200 dark:bg-zinc-800',
        outline: 'border border-zinc-300 bg-transparent dark:border-zinc-700',
        ghost: 'bg-transparent',
        destructive: 'bg-red-500',
      },
      size: {
        sm: 'h-10 px-4',
        default: 'h-12 px-6',
        lg: 'h-14 px-8',
        icon: 'h-12 w-12',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

interface ButtonProps
  extends Omit<PressableProps, 'children'>,
    VariantProps<typeof buttonVariants> {
  className?: string;
  label?: string;
  isLoading?: boolean;
  haptic?: boolean;
  leftIcon?: React.ReactNode;
  children?: React.ReactNode;
}

export const Button = forwardRef<View, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      label,
      isLoading = false,
      haptic = true,
      leftIcon,
      disabled,
      onPress,
      children,
      ...props
    },
    ref,
  ) => {
    const handlePress = (e: Parameters<NonNullable<PressableProps['onPress']>>[0]) => {
      if (haptic) {
        haptics.medium();
      }
      onPress?.(e);
    };

    const isDisabled = disabled || isLoading;

    return (
      <Pressable
        ref={ref}
        className={cn(
          buttonVariants({variant, size}),
          isDisabled && 'opacity-50',
          className,
        )}
        onPress={handlePress}
        disabled={isDisabled}
        role="button"
        aria-disabled={isDisabled}
        {...props}
      >
        {isLoading ? (
          <ActivityIndicator color={ICON_ON_ACCENT} size="small" />
        ) : (
          <>
            {leftIcon && <View className="mr-2">{leftIcon}</View>}
            {label && (
              <Text
                className={cn(
                  'font-semibold',
                  variant === 'outline' || variant === 'ghost'
                    ? 'text-zinc-900 dark:text-white'
                    : 'text-white',
                )}
              >
                {label}
              </Text>
            )}
            {children}
          </>
        )}
      </Pressable>
    );
  },
);

Button.displayName = 'Button';
