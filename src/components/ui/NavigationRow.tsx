import {forwardRef} from 'react';
import {View, Pressable} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';

import {MUTED_FOREGROUND} from '@/config/theme';
import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';

interface NavigationRowProps {
  className?: string;
  icon?: React.ReactNode;
  iconColor?: string;
  label: string;
  value?: string;
  onPress: () => void;
  showChevron?: boolean;
}

export const NavigationRow = forwardRef<View, NavigationRowProps>(
  (
    {className, icon, label, value, onPress, showChevron = true},
    ref,
  ) => {
    return (
      <Pressable
        ref={ref}
        onPress={onPress}
        className={cn(
          'flex-row items-center py-3.5 active:opacity-70',
          className,
        )}
        role="button"
        aria-label={label}
      >
        {icon && <View className="mr-3">{icon}</View>}

        <Text variant="body" className="flex-1">
          {label}
        </Text>

        {value && (
          <Text variant="caption" className="mr-2">
            {value}
          </Text>
        )}

        {showChevron && (
          <MaterialIcons name="chevron-right" size={24} color={MUTED_FOREGROUND} />
        )}
      </Pressable>
    );
  },
);

NavigationRow.displayName = 'NavigationRow';
