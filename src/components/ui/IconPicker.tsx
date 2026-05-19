import {forwardRef, useState} from 'react';
import {View, Pressable} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {haptics} from '@/lib/haptics';
import {useTranslation} from 'react-i18next';

import {cn} from '@/lib/utils';
import {useIconColor} from '@/hooks/useIconColor';
import {getIconEntry} from '@/lib/icons';
import {Text} from '@/components/ui/Text';
import {IconPickerModal} from '@/components/ui/IconPickerModal';

interface IconPickerProps {
  className?: string;
  selectedIcon: string;
  onIconSelect: (icon: string) => void;
}

export const IconPicker = forwardRef<View, IconPickerProps>(
  ({className, selectedIcon, onIconSelect}, ref) => {
    const {t, i18n} = useTranslation();
    const iconColor = useIconColor();
    const [modalVisible, setModalVisible] = useState(false);
    const isTurkish = i18n.language === 'tr';

    const iconEntry = getIconEntry(selectedIcon);
    const iconLabel = iconEntry
      ? isTurkish
        ? iconEntry.labelTr
        : iconEntry.labelEn
      : selectedIcon;

    const handlePress = () => {
      haptics.selection();
      setModalVisible(true);
    };

    const handleSelect = (iconName: string) => {
      onIconSelect(iconName);
      setModalVisible(false);
    };

    return (
      <View ref={ref} className={cn('items-center gap-2', className)}>
        {/* Large preview icon */}
        <Pressable
          onPress={handlePress}
          className="h-24 w-24 items-center justify-center rounded-2xl bg-zinc-200 dark:bg-zinc-800"
          role="button"
          aria-label={t('habit.selectIcon')}>
          <MaterialIcons
            name={selectedIcon || 'star'}
            size={48}
            color={iconColor}
          />
        </Pressable>
        <Text variant="caption" className="text-zinc-400">
          {iconLabel}
        </Text>

        {/* Icon selection modal */}
        <IconPickerModal
          visible={modalVisible}
          selectedIcon={selectedIcon}
          onSelect={handleSelect}
          onClose={() => setModalVisible(false)}
        />
      </View>
    );
  },
);

IconPicker.displayName = 'IconPicker';
