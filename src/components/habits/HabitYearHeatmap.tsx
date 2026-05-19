import {useHeatmapData} from '@/hooks/useHeatmapData';
import {HeatmapGrid} from '@/components/habits/HeatmapGrid';
import {cn} from '@/lib/utils';

interface HabitYearHeatmapProps {
  className?: string;
  habitId: string;
  color: string;
  dailyTarget: number;
  cellSize?: number;
  cellGap?: number;
  days?: number;
  pagingEnabled?: boolean;
  compact?: boolean;
}

export function HabitYearHeatmap({
  className,
  habitId,
  color,
  dailyTarget,
  cellSize,
  cellGap,
  days,
  pagingEnabled,
  compact,
}: HabitYearHeatmapProps) {
  const {cells, monthLabels, dayLabels, totalColumns} = useHeatmapData(
    habitId,
    color,
    dailyTarget,
    days,
  );

  return (
    <HeatmapGrid
      className={cn(className)}
      cells={cells}
      monthLabels={monthLabels}
      dayLabels={dayLabels}
      totalColumns={totalColumns}
      cellSize={cellSize}
      cellGap={cellGap}
      pagingEnabled={pagingEnabled}
      compact={compact}
    />
  );
}
