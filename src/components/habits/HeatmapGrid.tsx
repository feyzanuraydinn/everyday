import {useRef} from 'react';
import {ScrollView, Platform} from 'react-native';

import {useScrollToEndOnReady} from '@/hooks/useScrollToEndOnReady';
import {
  Canvas,
  RoundedRect,
  Text as SkiaText,
  Group,
  matchFont,
} from '@shopify/react-native-skia';

import {MUTED_FOREGROUND} from '@/config/theme';
import type {HeatmapCell, MonthLabel} from '@/types';
import {
  HEATMAP_CELL_SIZE,
  HEATMAP_CELL_GAP,
  TODAY_INDICATOR_COLOR,
} from '@/config/constants';
import {cn} from '@/lib/utils';

interface HeatmapGridProps {
  className?: string;
  cells: HeatmapCell[];
  monthLabels: MonthLabel[];
  dayLabels: string[];
  totalColumns: number;
  cellSize?: number;
  cellGap?: number;
  pagingEnabled?: boolean;
  compact?: boolean;
  'aria-label'?: string;
}

const MONTH_LABEL_HEIGHT = 16;
const DAY_LABEL_WIDTH = 28;

const fontFamily =
  Platform.select({ios: 'Helvetica', default: 'sans-serif'}) ?? 'sans-serif';
const labelFont = matchFont({fontFamily, fontSize: 10});

export function HeatmapGrid({
  className,
  cells,
  monthLabels,
  dayLabels,
  totalColumns,
  cellSize = HEATMAP_CELL_SIZE,
  cellGap = HEATMAP_CELL_GAP,
  pagingEnabled = false,
  compact = false,
  'aria-label': ariaLabel,
}: HeatmapGridProps) {
  const scrollRef = useRef<ScrollView>(null);

  const labelOffsetX = compact ? 0 : DAY_LABEL_WIDTH;
  const labelOffsetY = compact ? 0 : MONTH_LABEL_HEIGHT;

  const gridWidth =
    labelOffsetX + totalColumns * (cellSize + cellGap) + cellGap;
  const gridHeight = labelOffsetY + 7 * (cellSize + cellGap) + cellGap;

  useScrollToEndOnReady(scrollRef, true);

  const r = compact ? 1 : 2;

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      pagingEnabled={pagingEnabled}
      nestedScrollEnabled
      showsHorizontalScrollIndicator={false}
      className={cn(className)}
      role="img"
      aria-label={ariaLabel}>
      <Canvas style={{width: gridWidth, height: gridHeight}}>
        {/* Month labels */}
        {!compact &&
          monthLabels.map((ml, idx) => (
            <SkiaText
              key={`month-${idx}`}
              x={labelOffsetX + ml.column * (cellSize + cellGap)}
              y={12}
              text={ml.label}
              font={labelFont}
              color={MUTED_FOREGROUND}
            />
          ))}

        {/* Day labels */}
        {!compact &&
          dayLabels.map((label, idx) => (
            <SkiaText
              key={`day-${idx}`}
              x={0}
              y={
                labelOffsetY +
                idx * (cellSize + cellGap) +
                cellSize / 2 +
                4
              }
              text={label}
              font={labelFont}
              color={MUTED_FOREGROUND}
            />
          ))}

        {/* Cells — GPU-batched draw calls via Skia Canvas */}
        {cells.map(cell => {
          const x = labelOffsetX + cell.column * (cellSize + cellGap);
          const y = labelOffsetY + cell.row * (cellSize + cellGap);

          if (cell.isToday) {
            return (
              <Group key={cell.date}>
                <RoundedRect
                  x={x}
                  y={y}
                  width={cellSize}
                  height={cellSize}
                  r={r}
                  color={cell.fill}
                />
                <RoundedRect
                  x={x}
                  y={y}
                  width={cellSize}
                  height={cellSize}
                  r={r}
                  color={TODAY_INDICATOR_COLOR}
                  style="stroke"
                  strokeWidth={compact ? 1 : 1.5}
                />
              </Group>
            );
          }

          return (
            <RoundedRect
              key={cell.date}
              x={x}
              y={y}
              width={cellSize}
              height={cellSize}
              r={r}
              color={cell.fill}
            />
          );
        })}
      </Canvas>
    </ScrollView>
  );
}
