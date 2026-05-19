import {BACKDROP_COLOR, DESTRUCTIVE, ICON_SUBTLE} from '@/config/theme';
import {Modal, Pressable, View, Share} from 'react-native';
import Animated from 'react-native-reanimated';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {haptics} from '@/lib/haptics';
import {useTranslation} from 'react-i18next';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import type {Habit} from '@/types';
import {Text} from '@/components/ui/Text';
import {HabitIcon} from '@/components/habits/HabitIcon';
import {useHabitStore} from '@/stores/useHabitStore';
import {useAppNavigation} from '@/navigation/types';
import {useNotifications} from '@/hooks/useNotifications';
import {useModalAnimation} from '@/hooks/useModalAnimation';

interface HabitActionSheetProps {
  habit: Habit | null;
  visible: boolean;
  onClose: () => void;
}

export function HabitActionSheet({
  habit,
  visible,
  onClose,
}: HabitActionSheetProps) {
  const {t} = useTranslation();
  const navigation = useAppNavigation();
  const insets = useSafeAreaInsets();
  const archiveHabit = useHabitStore(s => s.archiveHabit);
  const {cancelHabitReminders} = useNotifications();

  const {modalVisible, backdropStyle, contentStyle} = useModalAnimation(
    visible,
    {type: 'slide'},
  );

  const handleEdit = () => {
    onClose();
    if (habit) {
      navigation.navigate('EditHabit', {habitId: habit.id});
    }
  };

  const handleArchive = () => {
    if (habit) {
      haptics.medium();
      if (habit.reminders.length > 0) {
        void cancelHabitReminders(habit.id, habit.reminders).catch(() => {});
      }
      archiveHabit(habit.id);
    }
    onClose();
  };

  const handleShare = async () => {
    onClose();
    if (!habit) return;
    try {
      await Share.share({
        message: habit.name,
      });
    } catch {
      // Ignore
    }
  };

  const actions = [
    {
      icon: 'edit' as const,
      label: t('common.edit'),
      onPress: handleEdit,
    },
    {
      icon: 'share' as const,
      label: t('common.share'),
      onPress: handleShare,
    },
    {
      icon: 'archive' as const,
      label: t('habit.archive'),
      onPress: handleArchive,
      destructive: true,
    },
  ];

  return (
    <Modal
      visible={modalVisible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}>
      <View className="flex-1 justify-end">
        {/* Animated backdrop */}
        <Animated.View style={[{flex: 1}, backdropStyle]}>
          <Pressable
            onPress={onClose}
            style={{backgroundColor: BACKDROP_COLOR, flex: 1}}
            role="button"
            aria-label={t('common.close')}
          />
        </Animated.View>

        {/* Animated sheet */}
        <Animated.View style={contentStyle}>
          <View
            className="rounded-t-2xl bg-white dark:bg-zinc-900 pt-4"
            style={{paddingBottom: insets.bottom + 24}}>
            {/* Habit info header */}
            {habit ? (
              <View className="mb-4 flex-row items-center gap-3 px-5">
                <HabitIcon icon={habit.icon} color={habit.color} size="sm" />
                <Text variant="body" className="flex-1 font-semibold">
                  {habit.name}
                </Text>
              </View>
            ) : null}

            {/* Divider */}
            <View className="mx-5 h-px bg-zinc-200 dark:bg-zinc-800" />

            {/* Actions */}
            {actions.map(action => (
              <Pressable
                key={action.label}
                onPress={action.onPress}
                className="flex-row items-center gap-4 px-5 py-3.5 active:bg-zinc-100 dark:active:bg-zinc-800"
                role="button"
                aria-label={action.label}>
                <MaterialIcons
                  name={action.icon}
                  size={22}
                  color={action.destructive ? DESTRUCTIVE : ICON_SUBTLE}
                />
                <Text
                  variant="body"
                  className={
                    action.destructive
                      ? 'text-red-500'
                      : 'text-zinc-700 dark:text-zinc-200'
                  }>
                  {action.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}
