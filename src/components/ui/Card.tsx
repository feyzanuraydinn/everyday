import {forwardRef} from 'react';
import {View, type ViewProps} from 'react-native';

import {cn} from '@/lib/utils';

interface CardProps extends ViewProps {
  className?: string;
}

export const Card = forwardRef<View, CardProps>(
  ({className, ...props}, ref) => {
    return (
      <View
        ref={ref}
        className={cn(
          'rounded-2xl border border-zinc-200 bg-zinc-100 p-4 dark:border-zinc-800 dark:bg-zinc-900',
          className,
        )}
        {...props}
      />
    );
  },
);

Card.displayName = 'Card';
