import {useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {useColorScheme} from 'nativewind';

import {ACCENT} from '@/config/theme';
import {Card} from '@/components/ui/Card';
import {Text} from '@/components/ui/Text';
import {HeatmapGrid} from '@/components/habits/HeatmapGrid';
import {useHabitStore} from '@/stores/useHabitStore';
import {useCompletionStore} from '@/stores/useCompletionStore';
import {useSettingsStore} from '@/stores/useSettingsStore';
import {
  getHeatmapDateRange,
  getToday,
  getHeatmapMonthLabels,
  getEveryOtherDayLabel,
} from '@/lib/dateUtils';
import {buildHeatmapCells} from '@/lib/grid';
import {getColorWithOpacity} from '@/lib/colors';
import {EMPTY_CELL_COLOR_DARK, EMPTY_CELL_COLOR_LIGHT} from '@/config/constants';
import type {MonthLabel} from '@/types';
import {cn} from '@/lib/utils';

interface OverallHeatmapProps {
  className?: string;
}

export function OverallHeatmap({className}: OverallHeatmapProps) {
  const {t, i18n} = useTranslation();
  const {colorScheme} = useColorScheme();
  const locale = i18n.language;
  const emptyCellColor = colorScheme === 'dark' ? EMPTY_CELL_COLOR_DARK : EMPTY_CELL_COLOR_LIGHT;
  const habits = useHabitStore(s => s.habits);
  const activeHabits = useMemo(
    () => habits.filter(h => !h.isArchived).sort((a, b) => a.sortOrder - b.sortOrder),
    [habits],
  );
  const completionsByHabit = useCompletionStore(s => s.completionsByHabit);
  const weekStartDay = useSettingsStore(s => s.settings.weekStartDay);

  const heatmapData = useMemo(() => {
    const accentColor = ACCENT;
    const {startDate, endDate} = getHeatmapDateRange();
    const today = getToday();
    const totalHabits = activeHabits.length;

    if (totalHabits === 0) {
      return {cells: [], monthLabels: [], dayLabels: [], totalColumns: 0};
    }

    // Build aggregated completion map: date -> count of habits met dailyTarget
    const dateCompletionCount = new Map<string, number>();
    for (const habit of activeHabits) {
      const habitCompletions = completionsByHabit[habit.id] ?? [];
      const dateValues = new Map<string, number>();
      for (const c of habitCompletions) {
        const curr = dateValues.get(c.date) ?? 0;
        dateValues.set(c.date, curr + c.value);
      }
      for (const [date, value] of dateValues) {
        if (value >= habit.dailyTarget) {
          const curr = dateCompletionCount.get(date) ?? 0;
          dateCompletionCount.set(date, curr + 1);
        }
      }
    }

    const {cells, totalColumns} = buildHeatmapCells({
      startDate,
      endDate,
      weekStartDay,
      today,
      getFill: dateKey => {
        const completed = dateCompletionCount.get(dateKey) ?? 0;
        const ratio = completed / totalHabits;
        if (ratio >= 1) return accentColor;
        if (ratio > 0) return getColorWithOpacity(accentColor, 0.3 + ratio * 0.5);
        return emptyCellColor;
      },
    });

    const monthLabels: MonthLabel[] = getHeatmapMonthLabels(
      startDate,
      endDate,
      weekStartDay,
      locale,
    );
    const dayLabels = getEveryOtherDayLabel(locale, weekStartDay);

    return {cells, monthLabels, dayLabels, totalColumns};
  }, [activeHabits, completionsByHabit, weekStartDay, locale, emptyCellColor]);

  if (heatmapData.cells.length === 0) {
    return null;
  }

  return (
    <Card className={cn('p-4', className)}>
      <Text variant="label" className="mb-3">
        {t('stats.monthlyActivity')}
      </Text>
      <HeatmapGrid
        cells={heatmapData.cells}
        monthLabels={heatmapData.monthLabels}
        dayLabels={heatmapData.dayLabels}
        totalColumns={heatmapData.totalColumns}
      />
    </Card>
  );
}
