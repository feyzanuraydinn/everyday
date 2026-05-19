import {forwardRef} from 'react';
import {Text as RNText, type TextProps as RNTextProps} from 'react-native';
import {cva, type VariantProps} from 'class-variance-authority';

import {cn} from '@/lib/utils';

export const textVariants = cva('text-zinc-900 dark:text-white', {
  variants: {
    variant: {
      h1: 'text-4xl font-bold',
      h2: 'text-2xl font-bold',
      h3: 'text-xl font-semibold',
      body: 'text-base',
      caption: 'text-sm text-zinc-500',
      label: 'text-sm font-medium text-zinc-500 dark:text-zinc-400',
    },
  },
  defaultVariants: {
    variant: 'body',
  },
});

interface TextProps extends RNTextProps, VariantProps<typeof textVariants> {
  className?: string;
}

export const Text = forwardRef<RNText, TextProps>(
  ({className, variant, ...props}, ref) => {
    return (
      <RNText
        ref={ref}
        className={cn(textVariants({variant}), className)}
        {...props}
      />
    );
  },
);

Text.displayName = 'Text';
