import {useState} from 'react';
import {View, Pressable, TextInput} from 'react-native';
import {useTranslation} from 'react-i18next';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {haptics} from '@/lib/haptics';

import {ACCENT, MUTED, MUTED_FOREGROUND, BUTTON_OVERLAY, ICON_ON_ACCENT} from '@/config/theme';
import {IconButton} from '@/components/ui/IconButton';
import {CATEGORIES} from '@/config/constants';
import {useIconColor} from '@/hooks/useIconColor';
import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';
import {BottomSheet} from '@/components/ui/BottomSheet';
import {IconPickerModal} from '@/components/ui/IconPickerModal';
import {useCategoryStore} from '@/stores/useCategoryStore';

type CategoryStep = 'list' | 'create';

interface CategorySelectorProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
  visible: boolean;
  onClose: () => void;
}

export function CategorySelector({
  selectedCategory,
  onCategoryChange,
  visible,
  onClose,
}: CategorySelectorProps) {
  const {t} = useTranslation();
  const iconColor = useIconColor();

  const [categoryStep, setCategoryStep] = useState<CategoryStep>('list');
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryIcon, setNewCategoryIcon] = useState('star');
  const [categoryIconPickerVisible, setCategoryIconPickerVisible] = useState(false);

  const customCategories = useCategoryStore(s => s.customCategories);
  const addCategory = useCategoryStore(s => s.addCategory);

  const handleClose = () => {
    onClose();
    setCategoryStep('list');
    setNewCategoryName('');
    setNewCategoryIcon('star');
  };

  const handleCreateCategory = () => {
    if (!newCategoryName.trim()) return;
    haptics.success();
    const created = addCategory(newCategoryName.trim(), newCategoryIcon);
    onCategoryChange(created.id);
    handleClose();
  };

  return (
    <>
      <BottomSheet
        visible={visible}
        onClose={handleClose}
        title={categoryStep === 'list' ? t('habit.categories') : t('habit.createCategory')}>
        {categoryStep === 'list' ? (
          <View className="gap-1">
            {/* None option */}
            <Pressable
              onPress={() => {
                onCategoryChange(null);
                handleClose();
              }}
              className={cn(
                'rounded-xl px-4 py-3',
                selectedCategory === null ? 'bg-accent/20' : 'bg-zinc-100 dark:bg-zinc-800',
              )}
              role="radio"
              aria-checked={selectedCategory === null}
              aria-label={t('common.none')}>
              <Text
                className={cn(
                  'font-medium',
                  selectedCategory === null ? 'text-accent' : 'text-zinc-300',
                )}>
                {t('common.none')}
              </Text>
            </Pressable>

            {/* Predefined categories */}
            {CATEGORIES.map(cat => (
              <Pressable
                key={cat.value}
                onPress={() => {
                  onCategoryChange(cat.value);
                  handleClose();
                }}
                className={cn(
                  'rounded-xl px-4 py-3',
                  selectedCategory === cat.value
                    ? 'bg-accent/20'
                    : 'bg-zinc-100 dark:bg-zinc-800',
                )}
                role="radio"
                aria-checked={selectedCategory === cat.value}
                aria-label={t(cat.labelKey)}>
                <Text
                  className={cn(
                    'font-medium',
                    selectedCategory === cat.value
                      ? 'text-accent'
                      : 'text-zinc-300',
                  )}>
                  {t(cat.labelKey)}
                </Text>
              </Pressable>
            ))}

            {/* Custom categories */}
            {customCategories.map(cat => (
              <Pressable
                key={cat.id}
                onPress={() => {
                  onCategoryChange(cat.id);
                  handleClose();
                }}
                className={cn(
                  'flex-row items-center gap-3 rounded-xl px-4 py-3',
                  selectedCategory === cat.id
                    ? 'bg-accent/20'
                    : 'bg-zinc-100 dark:bg-zinc-800',
                )}
                role="radio"
                aria-checked={selectedCategory === cat.id}
                aria-label={cat.name}>
                <MaterialIcons
                  name={cat.icon}
                  size={18}
                  color={selectedCategory === cat.id ? ACCENT : MUTED}
                />
                <Text
                  className={cn(
                    'font-medium',
                    selectedCategory === cat.id
                      ? 'text-accent'
                      : 'text-zinc-300',
                  )}>
                  {cat.name}
                </Text>
              </Pressable>
            ))}

            {/* Create your own */}
            <Pressable
              onPress={() => {
                haptics.selection();
                setCategoryStep('create');
              }}
              className="mt-2 flex-row items-center gap-3 rounded-xl border border-dashed border-zinc-600 px-4 py-3"
              role="button"
              aria-label={t('habit.createOwnCategory')}>
              <MaterialIcons name="add" size={18} color={ACCENT} />
              <Text className="font-medium text-accent">
                {t('habit.createOwnCategory')}
              </Text>
            </Pressable>
          </View>
        ) : (
          /* Create Category Step */
          <View className="gap-4">
            {/* Icon + Name input on single row */}
            <View className="flex-row items-center gap-3">
              <Pressable
                onPress={() => {
                  haptics.selection();
                  setCategoryIconPickerVisible(true);
                }}
                className="h-12 w-12 items-center justify-center rounded-xl bg-zinc-200 dark:bg-zinc-800"
                role="button"
                aria-label={t('habit.selectIcon')}>
                <MaterialIcons
                  name={newCategoryIcon}
                  size={24}
                  color={iconColor}
                />
              </Pressable>
              <TextInput
                value={newCategoryName}
                onChangeText={setNewCategoryName}
                placeholder={t('habit.categoryNamePlaceholder')}
                placeholderTextColor={MUTED_FOREGROUND}
                className="flex-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 px-4 py-3 text-sm text-zinc-900 dark:text-white"
                autoCapitalize="sentences"
                autoCorrect={false}
                maxLength={50}
                aria-label={t('habit.categoryNamePlaceholder')}
              />
            </View>

            {/* Bottom row: Back + Save */}
            <View className="flex-row items-center justify-between pt-2">
              <IconButton
                icon="arrow-back"
                onPress={() => {
                  setCategoryStep('list');
                  setNewCategoryName('');
                  setNewCategoryIcon('star');
                }}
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

              <Pressable
                onPress={handleCreateCategory}
                disabled={!newCategoryName.trim()}
                className={cn(
                  'rounded-xl px-6 py-3',
                  newCategoryName.trim() ? 'bg-accent' : 'bg-zinc-700',
                )}
                role="button"
                aria-label={t('common.save')}
                aria-disabled={!newCategoryName.trim()}>
                <Text
                  className={cn(
                    'font-semibold',
                    newCategoryName.trim() ? 'text-white' : 'text-zinc-500',
                  )}>
                  {t('common.save')}
                </Text>
              </Pressable>
            </View>
          </View>
        )}
      </BottomSheet>

      {/* Icon Picker for Category Creation */}
      <IconPickerModal
        visible={categoryIconPickerVisible}
        selectedIcon={newCategoryIcon}
        onSelect={iconName => {
          setNewCategoryIcon(iconName);
          setCategoryIconPickerVisible(false);
        }}
        onClose={() => setCategoryIconPickerVisible(false)}
        onBack={() => setCategoryIconPickerVisible(false)}
      />
    </>
  );
}
