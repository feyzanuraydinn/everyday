import {forwardRef} from 'react';
import {View, Pressable} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {haptics} from '@/lib/haptics';
import {useTranslation} from 'react-i18next';

import {ICON_ON_ACCENT} from '@/config/theme';
import {cn} from '@/lib/utils';
import {HABIT_COLORS} from '@/config/constants';

interface ColorPickerProps {
  className?: string;
  selectedColor: string;
  onColorSelect: (color: string) => void;
}

export const ColorPicker = forwardRef<View, ColorPickerProps>(
  ({className, selectedColor, onColorSelect}, ref) => {
    const {t} = useTranslation();
    const handleSelect = (color: string) => {
      haptics.selection();
      onColorSelect(color);
    };

    return (
      <View
        ref={ref}
        className={cn('flex-row flex-wrap gap-3', className)}
      >
        {HABIT_COLORS.map((color, index) => {
          const isSelected = color === selectedColor;
          return (
            <Pressable
              key={color}
              onPress={() => handleSelect(color)}
              style={{backgroundColor: color}}
              className={cn(
                'h-11 w-11 items-center justify-center rounded-xl',
                isSelected && 'border-2 border-zinc-900 dark:border-white',
              )}
              role="radio"
              aria-checked={isSelected}
              aria-label={t('habit.colorOption', {number: index + 1})}
            >
              {isSelected && (
                <MaterialIcons name="check" size={20} color={ICON_ON_ACCENT} />
              )}
            </Pressable>
          );
        })}
      </View>
    );
  },
);

ColorPicker.displayName = 'ColorPicker';
