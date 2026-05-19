import {memo, useCallback, useState} from 'react';
import {View, Pressable, FlatList} from 'react-native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {haptics} from '@/lib/haptics';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {useTranslation} from 'react-i18next';

import type {Habit} from '@/types';
import {getLastNDays, getToday} from '@/lib/dateUtils';
import {getColorWithOpacity} from '@/lib/colors';
import {MUTED_FOREGROUND} from '@/config/theme';
import {cn} from '@/lib/utils';
import {Text} from '@/components/ui/Text';
import {HabitIcon} from '@/components/habits/HabitIcon';
import {HabitDayColumns} from '@/components/habits/HabitDayColumns';
import {HabitActionSheet} from '@/components/shared/HabitActionSheet';
import {BottomSheet} from '@/components/ui/BottomSheet';
import {SegmentedControl} from '@/components/ui/SegmentedControl';
import {PillRadioGroup} from '@/components/ui/PillRadioGroup';
import {useUIStore} from '@/stores/useUIStore';
import {useAppNavigation} from '@/navigation/types';
import {useHabitActionSheet} from '@/hooks/useHabitActionSheet';

const DAY_COUNT_OPTIONS = [1, 2, 3, 4, 5, 6, 7];

function DayColumnSeparator() {
  return <View className="h-1" />;
}

interface DayColumnsViewProps {
  className?: string;
  habits: Habit[];
}

export const DayColumnsView = memo(function DayColumnsView({className, habits}: DayColumnsViewProps) {
  const {t, i18n} = useTranslation();
  const navigation = useAppNavigation();
  const dayColumnCount = useUIStore(s => s.dayColumnCount);
  const setDayColumnCount = useUIStore(s => s.setDayColumnCount);
  const dayColumnShowNames = useUIStore(s => s.dayColumnShowNames);
  const setDayColumnShowNames = useUIStore(s => s.setDayColumnShowNames);

  const days = getLastNDays(dayColumnCount, i18n.language);
  const today = getToday();
  const {actionHabit, handleLongPress, handleClose} = useHabitActionSheet();
  const [configVisible, setConfigVisible] = useState(false);

  const handleOpenConfig = useCallback(() => {
    haptics.selection();
    setConfigVisible(true);
  }, []);

  const handleCloseConfig = useCallback(() => setConfigVisible(false), []);

  const dayCountOptions = DAY_COUNT_OPTIONS.map(count => ({
    value: count,
    label: String(count),
    ariaLabel: t('home.nDays', {count}),
  }));

  const showNameOptions = [
    {label: t('home.showNames'), value: 'show'},
    {label: t('home.hideNames'), value: 'hide'},
  ];

  const renderItem = useCallback(
    ({item}: {item: Habit}) => (
      <DayColumnRow
        habit={item}
        locale={i18n.language}
        showName={dayColumnShowNames}
        daysCount={dayColumnCount}
        onPress={() => {
          haptics.selection();
          navigation.navigate('HabitDetail', {habitId: item.id});
        }}
        onLongPress={() => handleLongPress(item)}
      />
    ),
    [navigation, i18n.language, handleLongPress, dayColumnShowNames, dayColumnCount],
  );

  return (
    <View className={cn('flex-1', className)}>
      {/* Header: day count button + day columns */}
      <View className="mb-3 flex-row items-end justify-between px-3">
        <Pressable
          onPress={handleOpenConfig}
          className="flex-row items-center gap-1"
          role="button"
          aria-label={t('home.dayColumnSettings')}
          aria-haspopup="dialog"
          aria-expanded={configVisible}>
          <Text variant="caption" className="text-sm text-zinc-500">
            {t('home.lastNDays', {count: dayColumnCount})}
          </Text>
          <MaterialIcons name="arrow-drop-down" size={18} color={MUTED_FOREGROUND} />
        </Pressable>
        <View className="flex-row gap-1.5">
          {days.map(day => {
            const isToday = day.date === today;
            return (
              <View key={day.date} className="w-7 items-center">
                <Text
                  variant="caption"
                  className={cn(
                    'text-[10px]',
                    isToday ? 'font-bold text-white' : 'text-zinc-500',
                  )}>
                  {day.dayLabel.slice(0, 2)}
                </Text>
                <Text
                  variant="caption"
                  className={cn(
                    'text-xs',
                    isToday ? 'font-bold text-white' : 'text-zinc-400',
                  )}>
                  {day.dayNumber}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      <FlatList
        data={habits}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={{paddingHorizontal: 12, paddingBottom: 100}}
        ItemSeparatorComponent={DayColumnSeparator}
        showsVerticalScrollIndicator={false}
      />

      <HabitActionSheet
        habit={actionHabit}
        visible={actionHabit !== null}
        onClose={handleClose}
      />

      {/* Config Bottom Sheet */}
      <BottomSheet
        visible={configVisible}
        onClose={handleCloseConfig}
        title={t('home.dayColumnSettings')}>
        {/* Day count selector */}
        <View className="mb-4">
          <Text variant="caption" className="mb-2 text-sm text-zinc-400">
            {t('home.dayCount')}
          </Text>
          <PillRadioGroup
            options={dayCountOptions}
            value={dayColumnCount}
            onChange={setDayColumnCount}
            className="gap-1.5"
            pillClassName="py-2.5"
          />
        </View>

        {/* Show/hide habit names - SegmentedControl with sliding animation */}
        <View className="mb-2">
          <Text variant="caption" className="mb-2 text-sm text-zinc-400">
            {t('home.showHabitNames')}
          </Text>
          <SegmentedControl
            options={showNameOptions}
            selectedValue={dayColumnShowNames ? 'show' : 'hide'}
            onValueChange={(val) => setDayColumnShowNames(val === 'show')}
          />
        </View>
      </BottomSheet>
    </View>
  );
});

interface DayColumnRowProps {
  habit: Habit;
  locale: string;
  showName: boolean;
  daysCount: number;
  onPress: () => void;
  onLongPress: () => void;
}

function DayColumnRow({
  habit,
  locale,
  showName,
  daysCount,
  onPress,
  onLongPress,
}: DayColumnRowProps) {
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={400}
      className="flex-row items-center justify-between rounded-2xl px-2 py-1.5"
      style={
        showName
          ? {backgroundColor: getColorWithOpacity(habit.color, 0.1)}
          : undefined
      }
      role="button"
      aria-label={habit.name}>
      <View className="flex-1 flex-row items-center gap-3">
        <HabitIcon icon={habit.icon} color={habit.color} size="sm" />
        {showName ? (
          <Animated.View
            className="flex-1"
            entering={FadeIn.duration(250)}
            exiting={FadeOut.duration(200)}>
            <Text
              variant="body"
              className="text-sm font-medium"
              style={{color: habit.color}}
              numberOfLines={1}>
              {habit.name}
            </Text>
          </Animated.View>
        ) : null}
      </View>
      <HabitDayColumns
        habitId={habit.id}
        color={habit.color}
        dailyTarget={habit.dailyTarget}
        trackingMode={habit.trackingMode}
        locale={locale}
        daysCount={daysCount}
      />
    </Pressable>
  );
}
