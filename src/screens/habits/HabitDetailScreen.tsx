import {useRef, useState, useMemo, useEffect, useCallback} from 'react';
import {View, ScrollView, Share} from 'react-native';
import {useRoute} from '@react-navigation/native';
import type {RouteProp} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {haptics} from '@/lib/haptics';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {IconButton} from '@/components/ui/IconButton';

import {MUTED, MUTED_FOREGROUND} from '@/config/theme';
import {Text} from '@/components/ui/Text';
import {Badge} from '@/components/ui/Badge';
import {DropdownMenu} from '@/components/ui/DropdownMenu';
import {HabitIcon} from '@/components/habits/HabitIcon';
import {HabitYearHeatmap} from '@/components/habits/HabitYearHeatmap';
import {HabitMonthCalendar} from '@/components/habits/HabitMonthCalendar';
import {ModalScreen} from '@/components/layout/ModalScreen';
import {useHabitStore} from '@/stores/useHabitStore';
import {useHabitCompletionMap} from '@/hooks/useHabitCompletionMap';
import {useAppNavigation} from '@/navigation/types';
import {useNotifications} from '@/hooks/useNotifications';
import {calculateStreak} from '@/lib/dateUtils';
import type {RootStackParamList} from '@/types/navigation';

export function HabitDetailScreen() {
  const {t, i18n} = useTranslation();
  const navigation = useAppNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'HabitDetail'>>();
  const {habitId} = route.params;
  const insets = useSafeAreaInsets();

  const habit = useHabitStore(s => s.habits.find(h => h.id === habitId));
  const archiveHabit = useHabitStore(s => s.archiveHabit);
  const completionMap = useHabitCompletionMap(habitId);
  const {cancelHabitReminders} = useNotifications();

  const closeRef = useRef<(() => void) | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const menuAnchorRef = useRef<View>(null);

  const streak = useMemo(() => {
    if (!habit) return {current: 0, longest: 0};
    return calculateStreak(completionMap, habit.dailyTarget);
  }, [completionMap, habit]);

  useEffect(() => {
    if (!habit) {
      navigation.goBack();
    }
  }, [habit, navigation]);

  const handleArchive = useCallback(() => {
    if (!habit) return;
    haptics.medium();
    if (habit.reminders.length > 0) {
      cancelHabitReminders(habitId, habit.reminders).catch(() => {});
    }
    archiveHabit(habitId);
    if (closeRef.current) {
      closeRef.current();
    } else {
      navigation.goBack();
    }
  }, [habit, habitId, cancelHabitReminders, archiveHabit, navigation]);

  const handleClose = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleAnimatedClose = useCallback(() => {
    if (closeRef.current) {
      closeRef.current();
    } else {
      navigation.goBack();
    }
  }, [navigation]);

  if (!habit) {
    return null;
  }

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${habit.name} - ${streak.current} ${t('stats.currentStreak').toLocaleLowerCase(i18n.language)}`,
      });
    } catch {
      // Ignore share errors
    }
  };

  return (
    <ModalScreen onClose={handleClose} topOffset={0.12} closeRef={closeRef}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{paddingBottom: insets.bottom + 20}}
        showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-start justify-between px-5 pt-2">
          <View className="flex-1 flex-row items-center gap-4">
            <HabitIcon icon={habit.icon} color={habit.color} size="lg" />
            <View className="flex-1">
              <Text variant="h2">{habit.name}</Text>
              {habit.description ? (
                <Text variant="caption" className="mt-1">
                  {habit.description}
                </Text>
              ) : null}
            </View>
          </View>
          <IconButton icon="close" onPress={handleAnimatedClose} color={MUTED_FOREGROUND} aria-label={t('common.close')} />
        </View>

        {/* Heatmap — rendered immediately with Skia for instant display */}
        <View className="mt-6 px-5">
          <HabitYearHeatmap
            habitId={habitId}
            color={habit.color}
            dailyTarget={habit.dailyTarget}
          />
        </View>

        {/* Action Row */}
        <View className="mt-4 flex-row items-center justify-between px-5">
          <View className="flex-row items-center gap-2">
            {habit.streakGoal ? (
              <Badge
                variant="outline"
                label={`${habit.streakGoal} ${t('stats.dayGoal')}`}
              />
            ) : null}
            <Badge
              variant="default"
              label={`${streak.current} ${t('stats.dayStreak')}`}
            />
          </View>
          <View className="flex-row items-center gap-1">
            <IconButton
              icon="edit"
              onPress={() => {
                navigation.navigate('EditHabit', {habitId});
              }}
              color={MUTED_FOREGROUND}
              size={20}
              haptic="light"
              aria-label={t('common.edit')}
              hitSlop={4}
            />
            <View ref={menuAnchorRef} collapsable={false}>
              <IconButton
                icon="more-vert"
                onPress={() => setMenuVisible(true)}
                color={MUTED_FOREGROUND}
                size={20}
                haptic="light"
                aria-label={t('common.more')}
                hitSlop={4}
              />
            </View>
          </View>
        </View>

        {/* Month Calendar — rendered immediately with Skia heatmap */}
        <View className="mt-6 px-5">
          <HabitMonthCalendar
            habitId={habitId}
            color={habit.color}
            dailyTarget={habit.dailyTarget}
            trackingMode={habit.trackingMode}
          />
        </View>
      </ScrollView>

      {/* Dropdown Menu */}
      <DropdownMenu
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        anchorRef={menuAnchorRef}
        items={[
          {
            icon: <MaterialIcons name="share" size={20} color={MUTED} />,
            label: t('common.share'),
            onPress: handleShare,
          },
          {
            icon: <MaterialIcons name="archive" size={20} color={MUTED} />,
            label: t('habit.archive'),
            onPress: handleArchive,
          },
        ]}
      />
    </ModalScreen>
  );
}
