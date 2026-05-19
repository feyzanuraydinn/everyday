import {useState, useMemo, useCallback, memo} from 'react';
import {View, Modal, Pressable, TextInput, ScrollView} from 'react-native';
import Animated from 'react-native-reanimated';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {haptics} from '@/lib/haptics';
import {useTranslation} from 'react-i18next';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {ACCENT, MUTED, MUTED_FOREGROUND, BACKDROP_COLOR, BUTTON_OVERLAY, ICON_ON_ACCENT, ICON_MUTED_DARK, ICON_SUBTLE} from '@/config/theme';
import {IconButton} from '@/components/ui/IconButton';
import {cn} from '@/lib/utils';
import {ICON_CATEGORIES} from '@/lib/icons';
import type {IconCategory, HabitIconEntry} from '@/lib/icons';
import {Text} from '@/components/ui/Text';
import {DragHandle} from '@/components/ui/DragHandle';
import {useModalAnimation} from '@/hooks/useModalAnimation';

interface IconPickerModalProps {
  visible: boolean;
  selectedIcon: string;
  onSelect: (icon: string) => void;
  onClose: () => void;
  onBack?: () => void;
}

export function IconPickerModal({
  visible,
  selectedIcon,
  onSelect,
  onClose,
  onBack,
}: IconPickerModalProps) {
  const {t, i18n} = useTranslation();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const isTurkish = i18n.language === 'tr';

  const {modalVisible, mounted, backdropStyle, contentStyle} =
    useModalAnimation(visible, {type: 'slide', backdropOpacity: 0.6});

  const filteredCategories = useMemo(() => {
    if (!search.trim()) {
      return ICON_CATEGORIES;
    }

    const locale = isTurkish ? 'tr' : 'en';
    const query = search.toLocaleLowerCase(locale).trim();
    const result: IconCategory[] = [];

    for (const category of ICON_CATEGORIES) {
      const matchingIcons = category.icons.filter(
        icon =>
          icon.labelTr.toLocaleLowerCase('tr').includes(query) ||
          icon.labelEn.toLocaleLowerCase('en').includes(query) ||
          icon.name.toLocaleLowerCase('en').includes(query),
      );

      if (matchingIcons.length > 0) {
        result.push({...category, icons: matchingIcons});
      }
    }

    return result;
  }, [search, isTurkish]);

  const handleSelect = useCallback(
    (iconName: string) => {
      haptics.selection();
      onSelect(iconName);
    },
    [onSelect],
  );

  const handleBack = useCallback(() => {
    if (onBack) {
      onBack();
    } else {
      onClose();
    }
  }, [onBack, onClose]);

  return (
    <Modal
      visible={modalVisible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}>
      <View style={{flex: 1}}>
        {/* Animated dark overlay */}
        <Animated.View style={[{flex: 0.06}, backdropStyle]}>
          <Pressable
            onPress={onClose}
            style={{backgroundColor: BACKDROP_COLOR, flex: 1}}
            role="button"
            aria-label={t('common.close')}
          />
        </Animated.View>

        {/* Animated bottom sheet card */}
        <Animated.View style={[{flex: 1}, contentStyle]}>
          <View
            style={{
              flex: 1,
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              overflow: 'hidden',
            }}
            className="bg-white dark:bg-[#0A0A0A]"
            role="dialog"
            aria-label={t('habit.selectIcon')}>
            <DragHandle />

            {/* Header */}
            <View className="flex-row items-center justify-between px-4 pb-3 pt-1">
              <Text variant="h3" className="font-bold">
                {t('habit.selectIcon')}
              </Text>
              <Pressable
                onPress={onClose}
                className="h-10 w-10 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-800"
                hitSlop={4}
                role="button"
                aria-label={t('common.close')}>
                <MaterialIcons name="close" size={18} color={MUTED} />
              </Pressable>
            </View>

            {/* Search bar */}
            <View className="px-4 pb-3">
              <View className="flex-row items-center rounded-xl bg-zinc-100 dark:bg-zinc-900 px-3 py-2.5">
                <MaterialIcons name="search" size={20} color={MUTED_FOREGROUND} />
                <TextInput
                  value={search}
                  onChangeText={setSearch}
                  placeholder={t('common.search')}
                  placeholderTextColor={MUTED_FOREGROUND}
                  className="ml-2 flex-1 p-0 text-sm text-zinc-900 dark:text-white"
                  autoCapitalize="none"
                  autoCorrect={false}
                  aria-label={t('common.search')}
                />
                {search.length > 0 && (
                  <Pressable
                    onPress={() => setSearch('')}
                    role="button"
                    aria-label={t('common.clear')}>
                    <MaterialIcons name="close" size={18} color={MUTED_FOREGROUND} />
                  </Pressable>
                )}
              </View>
            </View>

            {/* Categorized icon grid */}
            {mounted ? (
              <ScrollView
                className="flex-1"
                contentContainerStyle={{
                  paddingHorizontal: 16,
                  paddingBottom: insets.bottom + 80,
                }}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled">
                {filteredCategories.length === 0 ? (
                  <View className="items-center py-12">
                    <MaterialIcons
                      name="search-off"
                      size={48}
                      color={ICON_MUTED_DARK}
                      aria-hidden
                    />
                    <Text variant="caption" className="mt-3 text-zinc-500">
                      {t('common.noResults')}
                    </Text>
                  </View>
                ) : (
                  filteredCategories.map(category => (
                    <CategorySection
                      key={category.key}
                      category={category}
                      selectedIcon={selectedIcon}
                      isTurkish={isTurkish}
                      onSelect={handleSelect}
                    />
                  ))
                )}
              </ScrollView>
            ) : null}

            {/* Back button at bottom-left */}
            <View
              style={{
                position: 'absolute',
                bottom: insets.bottom + 16,
                left: 20,
              }}>
              <IconButton
                icon="arrow-back"
                onPress={handleBack}
                haptic="selection"
                color={ICON_ON_ACCENT}
                size={22}
                style={{
                  height: 44,
                  width: 44,
                  borderRadius: 22,
                  backgroundColor: BUTTON_OVERLAY,
                }}
                aria-label={t('common.back')}
              />
            </View>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

interface CategorySectionProps {
  category: IconCategory;
  selectedIcon: string;
  isTurkish: boolean;
  onSelect: (icon: string) => void;
}

const CategorySection = memo(function CategorySection({
  category,
  selectedIcon,
  isTurkish,
  onSelect,
}: CategorySectionProps) {
  const categoryLabel = isTurkish ? category.labelTr : category.labelEn;

  return (
    <View className="mb-5">
      <Text variant="caption" className="mb-2 font-semibold text-zinc-400">
        {categoryLabel}
      </Text>
      <View className="flex-row flex-wrap gap-2">
        {category.icons.map(icon => (
          <IconItem
            key={icon.name}
            icon={icon}
            isSelected={icon.name === selectedIcon}
            isTurkish={isTurkish}
            onSelect={onSelect}
          />
        ))}
      </View>
    </View>
  );
});

interface IconItemProps {
  icon: HabitIconEntry;
  isSelected: boolean;
  isTurkish: boolean;
  onSelect: (icon: string) => void;
}

const IconItem = memo(function IconItem({
  icon,
  isSelected,
  isTurkish,
  onSelect,
}: IconItemProps) {
  const label = isTurkish ? icon.labelTr : icon.labelEn;

  return (
    <Pressable
      onPress={() => onSelect(icon.name)}
      className={cn(
        'w-[72px] items-center gap-1 rounded-xl py-2',
        isSelected
          ? 'border border-accent bg-accent/10'
          : 'bg-zinc-100 dark:bg-zinc-900',
      )}
      role="radio"
      aria-checked={isSelected}
      aria-label={label}>
      <MaterialIcons
        name={icon.name}
        size={26}
        color={isSelected ? ACCENT : ICON_SUBTLE}
      />
      <Text
        variant="caption"
        className={cn(
          'text-[10px]',
          isSelected ? 'text-accent' : 'text-zinc-500',
        )}
        numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
});
