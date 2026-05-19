import {useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {useColorScheme} from 'nativewind';

import type {HeatmapCell, MonthLabel} from '@/types';
import {useHabitCompletionMap} from '@/hooks/useHabitCompletionMap';
import {useSettingsStore} from '@/stores/useSettingsStore';
import {
  getHeatmapDateRange,
  getToday,
  getHeatmapMonthLabels,
  getEveryOtherDayLabel,
} from '@/lib/dateUtils';
import {buildHeatmapCells} from '@/lib/grid';
import {getPartialColor} from '@/lib/colors';
import {EMPTY_CELL_COLOR_DARK, EMPTY_CELL_COLOR_LIGHT} from '@/config/constants';

interface UseHeatmapDataResult {
  cells: HeatmapCell[];
  monthLabels: MonthLabel[];
  dayLabels: string[];
  totalColumns: number;
}

export function useHeatmapData(
  habitId: string,
  color: string,
  dailyTarget: number,
  days = 365,
): UseHeatmapDataResult {
  const {i18n} = useTranslation();
  const {colorScheme} = useColorScheme();
  const completionMap = useHabitCompletionMap(habitId);
  const weekStartDay = useSettingsStore(s => s.settings.weekStartDay);
  const locale = i18n.language;
  const emptyCellColor = colorScheme === 'dark' ? EMPTY_CELL_COLOR_DARK : EMPTY_CELL_COLOR_LIGHT;

  return useMemo(() => {
    const {startDate, endDate} = getHeatmapDateRange(days);
    const today = getToday();

    const {cells, totalColumns} = buildHeatmapCells({
      startDate,
      endDate,
      weekStartDay,
      today,
      getFill: dateKey => {
        const value = completionMap.get(dateKey) ?? 0;
        if (value >= dailyTarget) return color;
        if (value > 0) return getPartialColor(color);
        return emptyCellColor;
      },
    });

    const monthLabels = getHeatmapMonthLabels(
      startDate,
      endDate,
      weekStartDay,
      locale,
    );

    const dayLabels = getEveryOtherDayLabel(locale, weekStartDay);

    return {cells, monthLabels, dayLabels, totalColumns};
  }, [color, dailyTarget, completionMap, weekStartDay, locale, days, emptyCellColor]);
}
