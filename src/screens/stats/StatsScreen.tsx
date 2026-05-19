import {useMemo} from 'react';
import {View, ScrollView} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {ModalScreen} from '@/components/layout/ModalScreen';
import {ScreenHeader} from '@/components/layout/ScreenHeader';
import {Text} from '@/components/ui/Text';
import {CompletionRateCard} from '@/components/stats/CompletionRateCard';
import {StreakCard} from '@/components/stats/StreakCard';
import {WeeklyBarChart} from '@/components/stats/WeeklyBarChart';
import {OverallHeatmap} from '@/components/stats/OverallHeatmap';
import {EmptyState} from '@/components/shared/EmptyState';
import {useHabitStore} from '@/stores/useHabitStore';
import {useCompletionStore} from '@/stores/useCompletionStore';
import {useAppNavigation} from '@/navigation/types';
import {calculateStreak, formatDateKey, getToday} from '@/lib/dateUtils';

export function StatsScreen() {
  const {t} = useTranslation();
  const navigation = useAppNavigation();
  const insets = useSafeAreaInsets();
  const habits = useHabitStore(s => s.habits);
  const activeHabits = useMemo(
    () => habits.filter(h => !h.isArchived).sort((a, b) => a.sortOrder - b.sortOrder),
    [habits],
  );
  const completionsByHabit = useCompletionStore(s => s.completionsByHabit);

  const stats = useMemo(() => {
    if (activeHabits.length === 0) return null;

    const today = getToday();
    const now = new Date();
    let todayCompleted = 0;
    let weekCompleted = 0;
    let monthCompleted = 0;
    let weekTotal = 0;
    let monthTotal = 0;

    const habitStats = activeHabits.map(habit => {
      const habitCompletions = completionsByHabit[habit.id] ?? [];
      const dateValues = new Map<string, number>();
      for (const c of habitCompletions) {
        const curr = dateValues.get(c.date) ?? 0;
        dateValues.set(c.date, curr + c.value);
      }

      const streak = calculateStreak(dateValues, habit.dailyTarget);

      // Today
      const todayVal = dateValues.get(today) ?? 0;
      if (todayVal >= habit.dailyTarget) todayCompleted++;

      // Week
      for (let i = 0; i < 7; i++) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        const key = formatDateKey(d);
        weekTotal++;
        if ((dateValues.get(key) ?? 0) >= habit.dailyTarget) weekCompleted++;
      }

      // Month
      for (let i = 0; i < 30; i++) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        const key = formatDateKey(d);
        monthTotal++;
        if ((dateValues.get(key) ?? 0) >= habit.dailyTarget) monthCompleted++;
      }

      // Weekly bar chart data (completion ratio for each day of current week)
      const weeklyData: number[] = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        const key = formatDateKey(d);
        const val = dateValues.get(key) ?? 0;
        weeklyData.push(Math.min(val / habit.dailyTarget, 1));
      }

      return {
        id: habit.id,
        name: habit.name,
        color: habit.color,
        currentStreak: streak.current,
        longestStreak: streak.longest,
        completionRate: streak.current > 0 ? (weekCompleted / Math.max(weekTotal, 1)) * 100 : 0,
        weeklyData,
      };
    });

    const todayRate =
      activeHabits.length > 0
        ? (todayCompleted / activeHabits.length) * 100
        : 0;
    const weekRate = weekTotal > 0 ? (weekCompleted / weekTotal) * 100 : 0;
    const monthRate =
      monthTotal > 0 ? (monthCompleted / monthTotal) * 100 : 0;

    // Aggregate weekly data across all habits
    const aggregatedWeekly = Array.from({length: 7}, (_, i) => {
      const sum = habitStats.reduce(
        (acc, h) => acc + (h.weeklyData[i] ?? 0),
        0,
      );
      return habitStats.length > 0 ? sum / habitStats.length : 0;
    });

    // Max streak for motivational message
    const maxStreak = Math.max(
      ...habitStats.map(h => h.currentStreak),
      0,
    );

    return {
      todayRate,
      weekRate,
      monthRate,
      habitStats,
      aggregatedWeekly,
      maxStreak,
    };
  }, [activeHabits, completionsByHabit]);

  const handleClose = () => {
    navigation.goBack();
  };

  return (
    <ModalScreen onClose={handleClose}>
      <ScreenHeader title={t('stats.title')} onBack={handleClose} icon="close" />

      {!stats ? (
        <EmptyState
          icon="bar-chart"
          title={t('stats.noData')}
          subtitle=""
        />
      ) : (
        <ScrollView
          className="flex-1"
          contentContainerStyle={{paddingHorizontal: 20, paddingBottom: insets.bottom + 20}}
          showsVerticalScrollIndicator={false}>
          {/* Completion Rate */}
          <CompletionRateCard
            todayRate={stats.todayRate}
            weekRate={stats.weekRate}
            monthRate={stats.monthRate}
          />

          {/* Per-habit streaks */}
          <Text variant="label" className="mb-2 mt-6">
            {t('stats.perHabitBreakdown')}
          </Text>
          <View className="gap-2">
            {stats.habitStats.map(h => (
              <StreakCard
                key={h.id}
                name={h.name}
                color={h.color}
                currentStreak={h.currentStreak}
                longestStreak={h.longestStreak}
                completionRate={h.completionRate}
              />
            ))}
          </View>

          {/* Weekly bar chart */}
          <WeeklyBarChart data={stats.aggregatedWeekly} className="mt-6" />

          {/* Overall heatmap */}
          <OverallHeatmap className="mt-6" />

          {/* Motivational message */}
          {stats.maxStreak >= 5 ? (
            <View className="mt-6 items-center rounded-xl bg-accent/10 p-4">
              <Text variant="body" className="text-center font-medium text-accent">
                {t('stats.keepGoing', {count: stats.maxStreak})}
              </Text>
            </View>
          ) : null}
        </ScrollView>
      )}
    </ModalScreen>
  );
}
