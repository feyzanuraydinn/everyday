import {View} from 'react-native';

import {Text} from '@/components/ui/Text';
import {buildMonthCalendarGrid} from '@/lib/grid';
import {getMonthName} from '@/lib/dateUtils';
import {getCompletionCellColor} from '@/lib/colors';
import {TODAY_INDICATOR_COLOR} from '@/config/constants';

const CELL_GAP = 2;

interface MonthGridProps {
  year: number;
  month: number;
  locale: string;
  habitColor: string;
  dailyTarget: number;
  completionMap: Map<string, number>;
  todayKey: string;
  weekStartDay: number;
  width: number;
  emptyCellColor: string;
}

export function MonthGrid({
  year,
  month,
  locale,
  habitColor,
  dailyTarget,
  completionMap,
  todayKey,
  weekStartDay,
  width,
  emptyCellColor,
}: MonthGridProps) {
  const monthName = getMonthName(locale, month);
  const rows = buildMonthCalendarGrid(year, month, weekStartDay);

  // Fit exactly 7 columns
  const cellSize = width > 0 ? Math.floor((width - CELL_GAP * 6) / 7) : 16;
  const totalRowWidth = cellSize * 7 + CELL_GAP * 6;
  const sidePadding = width > 0 ? Math.floor((width - totalRowWidth) / 2) : 0;

  return (
    <View style={{width: width || undefined, paddingHorizontal: sidePadding}}>
      <Text variant="caption" className="mb-1 text-[10px] text-zinc-500">
        {monthName} {year}
      </Text>
      {rows.map((row, rowIdx) => (
        <View
          key={`row-${rowIdx}`}
          className="flex-row"
          style={{gap: CELL_GAP, marginBottom: CELL_GAP}}>
          {row.map(cell => {
            if (!cell.dateKey) {
              return (
                <View
                  key={cell.key}
                  style={{width: cellSize, height: cellSize}}
                />
              );
            }

            const value = completionMap.get(cell.dateKey) ?? 0;
            const isToday = cell.dateKey === todayKey;
            const bgColor = getCompletionCellColor(
              value,
              dailyTarget,
              habitColor,
              emptyCellColor,
            );

            return (
              <View
                key={cell.key}
                style={{
                  width: cellSize,
                  height: cellSize,
                  backgroundColor: bgColor,
                  borderWidth: isToday ? 1.5 : 0,
                  borderColor: isToday ? TODAY_INDICATOR_COLOR : 'transparent',
                  borderRadius: 3,
                }}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}
