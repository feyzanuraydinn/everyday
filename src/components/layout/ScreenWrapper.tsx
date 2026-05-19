import {forwardRef} from 'react';
import {View, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {cn} from '@/lib/utils';

interface ScreenWrapperProps {
  className?: string;
  children: React.ReactNode;
  scrollable?: boolean;
  padded?: boolean;
}

export const ScreenWrapper = forwardRef<View, ScreenWrapperProps>(
  ({className, children, scrollable = false, padded = true}, ref) => {
    return (
      <SafeAreaView
        ref={ref}
        className={cn('flex-1 bg-white dark:bg-[#0A0A0A]', className)}
      >
        {scrollable ? (
          <ScrollView
            contentContainerClassName={cn(padded && 'px-4 pb-8')}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {children}
          </ScrollView>
        ) : (
          <View className={cn('flex-1', padded && 'px-4')}>
            {children}
          </View>
        )}
      </SafeAreaView>
    );
  },
);

ScreenWrapper.displayName = 'ScreenWrapper';
