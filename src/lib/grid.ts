import {formatDateKey, getDaysInMonth, getMonthStartDay} from '@/lib/dateUtils';
import type {HeatmapCell} from '@/types';

interface BuildHeatmapCellsOptions {
  startDate: Date;
  endDate: Date;
  weekStartDay: number;
  today: string;
  /** Returns the fill color for a given date key (YYYY-MM-DD). */
  getFill: (dateKey: string) => string;
}

/**
 * Builds the column-major heatmap cell list shared by the per-habit and
 * aggregate views. Cells are laid out top-to-bottom within a column (one
 * column = one calendar week), advancing to the next column once the week
 * wraps past the locale-specific start-of-week.
 */
export function buildHeatmapCells({
  startDate,
  endDate,
  weekStartDay,
  today,
  getFill,
}: BuildHeatmapCellsOptions): {cells: HeatmapCell[]; totalColumns: number} {
  const cells: HeatmapCell[] = [];
  const startDayOfWeek = startDate.getDay();
  const startRow = (startDayOfWeek - weekStartDay + 7) % 7;

  let column = 0;
  let row = startRow;
  const current = new Date(startDate);

  while (current <= endDate) {
    const dateKey = formatDateKey(current);
    cells.push({
      date: dateKey,
      column,
      row,
      fill: getFill(dateKey),
      isToday: dateKey === today,
    });

    row++;
    if (row >= 7) {
      row = 0;
      column++;
    }
    current.setDate(current.getDate() + 1);
  }

  const totalColumns = column + (row > 0 ? 1 : 0);
  return {cells, totalColumns};
}

export interface MonthGridCell {
  key: string;
  /** YYYY-MM-DD, or null for empty leading/trailing slots. */
  dateKey: string | null;
}

/**
 * Builds a row-major month calendar grid (7 columns) with empty cells before
 * the first day of the month, padded out to a full final row.
 */
export function buildMonthCalendarGrid(
  year: number,
  month: number,
  weekStartDay: number,
): MonthGridCell[][] {
  const daysInMonth = getDaysInMonth(year, month);
  const startOffset = getMonthStartDay(year, month, weekStartDay);
  const totalCells = startOffset + daysInMonth;
  const totalRows = Math.ceil(totalCells / 7);

  const rows: MonthGridCell[][] = [];
  let cellIndex = 0;

  for (let r = 0; r < totalRows; r++) {
    const row: MonthGridCell[] = [];
    for (let c = 0; c < 7; c++) {
      if (cellIndex < startOffset) {
        row.push({key: `empty-${cellIndex}`, dateKey: null});
      } else {
        const dayNum = cellIndex - startOffset + 1;
        if (dayNum <= daysInMonth) {
          const dateKey = formatDateKey(new Date(year, month, dayNum));
          row.push({key: dateKey, dateKey});
        } else {
          row.push({key: `trail-${cellIndex}`, dateKey: null});
        }
      }
      cellIndex++;
    }
    rows.push(row);
  }

  return rows;
}
