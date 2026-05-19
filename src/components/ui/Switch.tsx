import {forwardRef} from 'react';
import {View, Switch as RNSwitch, type SwitchProps} from 'react-native';
import {haptics} from '@/lib/haptics';
import {useColorScheme} from 'nativewind';

import {ACCENT, DARK_THEME, LIGHT_THEME, ICON_ON_ACCENT} from '@/config/theme';
import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';

interface CustomSwitchProps extends Omit<SwitchProps, 'onValueChange'> {
  className?: string;
  label?: string;
  onValueChange: (value: boolean) => void;
}

export const Switch = forwardRef<View, CustomSwitchProps>(
  ({className, label, value, onValueChange, ...props}, ref) => {
    const {colorScheme} = useColorScheme();
    const trackFalseColor = colorScheme === 'dark' ? DARK_THEME.trackFalse : LIGHT_THEME.trackFalse;

    const handleChange = (val: boolean) => {
      haptics.selection();
      onValueChange(val);
    };

    if (label) {
      return (
        <View
          ref={ref}
          className={cn('flex-row items-center justify-between', className)}
        >
          <Text variant="body">{label}</Text>
          <RNSwitch
            value={value}
            onValueChange={handleChange}
            trackColor={{false: trackFalseColor, true: ACCENT}}
            thumbColor={ICON_ON_ACCENT}
            role="switch"
            aria-checked={value}
            {...props}
          />
        </View>
      );
    }

    return (
      <View ref={ref} className={className}>
        <RNSwitch
          value={value}
          onValueChange={handleChange}
          trackColor={{false: trackFalseColor, true: ACCENT}}
          thumbColor={ICON_ON_ACCENT}
          role="switch"
          aria-checked={value}
          {...props}
        />
      </View>
    );
  },
);

Switch.displayName = 'Switch';
