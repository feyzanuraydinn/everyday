import {forwardRef, useCallback} from 'react';
import {View, Pressable, type LayoutChangeEvent} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import {haptics} from '@/lib/haptics';

import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';

interface SegmentOption {
  label: string;
  value: string;
}

interface SegmentedControlProps {
  className?: string;
  options: SegmentOption[];
  selectedValue: string;
  onValueChange: (value: string) => void;
}

export const SegmentedControl = forwardRef<View, SegmentedControlProps>(
  ({className, options, selectedValue, onValueChange}, ref) => {
    const segmentWidth = useSharedValue(0);
    const selectedIndex = options.findIndex(o => o.value === selectedValue);

    const onLayout = useCallback(
      (event: LayoutChangeEvent) => {
        const {width} = event.nativeEvent.layout;
        segmentWidth.value = width / options.length;
      },
      [options.length, segmentWidth],
    );

    const animatedStyle = useAnimatedStyle(() => {
      return {
        transform: [
          {
            translateX: withSpring(selectedIndex * segmentWidth.value, {
              damping: 20,
              stiffness: 250,
              mass: 0.8,
            }),
          },
        ],
        width: segmentWidth.value,
      };
    });

    const handlePress = (value: string) => {
      haptics.selection();
      onValueChange(value);
    };

    return (
      <View
        ref={ref}
        className={cn('relative rounded-xl bg-zinc-200 p-1 dark:bg-zinc-900', className)}
        onLayout={onLayout}
      >
        <Animated.View
          className="absolute top-1 bottom-1 rounded-lg bg-accent"
          style={animatedStyle}
        />
        <View className="flex-row">
          {options.map(option => (
            <Pressable
              key={option.value}
              onPress={() => handlePress(option.value)}
              className="flex-1 items-center justify-center py-2.5"
              role="tab"
              aria-selected={option.value === selectedValue}
              aria-label={option.label}
            >
              <Text
                className={cn(
                  'text-sm font-medium',
                  option.value === selectedValue
                    ? 'text-white'
                    : 'text-zinc-400',
                )}
              >
                {option.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    );
  },
);

SegmentedControl.displayName = 'SegmentedControl';
