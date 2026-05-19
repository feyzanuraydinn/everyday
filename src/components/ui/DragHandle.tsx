import {View} from 'react-native';

import {cn} from '@/lib/utils';

interface DragHandleProps {
  className?: string;
}

export function DragHandle({className}: DragHandleProps) {
  return (
    <View className={cn('items-center pt-3 pb-2', className)} aria-hidden>
      <View className="h-1 w-10 rounded-full bg-zinc-300 dark:bg-zinc-700" />
    </View>
  );
}
