import type {DayInfo, MonthLabel} from '@/types';

export function getToday(): string {
  return formatDateKey(new Date());
}

export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDateKey(dateKey: string): Date {
  const [year = 0, month = 1, day = 1] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function getMonthStartDay(
  year: number,
  month: number,
  weekStartDay: number,
): number {
  const firstDay = new Date(year, month, 1).getDay();
  return (firstDay - weekStartDay + 7) % 7;
}

/** Mon–Sun ordered weekday metadata (i18n keys). */
export const ORDERED_WEEK_DAYS = [
  {value: 1, shortKey: 'settings.mondayShort', fullKey: 'settings.monday'},
  {value: 2, shortKey: 'settings.tuesdayShort', fullKey: 'settings.tuesday'},
  {value: 3, shortKey: 'settings.wednesdayShort', fullKey: 'settings.wednesday'},
  {value: 4, shortKey: 'settings.thursdayShort', fullKey: 'settings.thursday'},
  {value: 5, shortKey: 'settings.fridayShort', fullKey: 'settings.friday'},
  {value: 6, shortKey: 'settings.saturdayShort', fullKey: 'settings.saturday'},
  {value: 0, shortKey: 'settings.sundayShort', fullKey: 'settings.sunday'},
] as const;

const TR_DAY_LABELS = ['Paz', 'Pzt', 'Sal', 'Car', 'Per', 'Cum', 'Cmt'];
const EN_DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const TR_MONTH_LABELS = [
  'Oca',
  'Şub',
  'Mar',
  'Nis',
  'May',
  'Haz',
  'Tem',
  'Ağu',
  'Eyl',
  'Eki',
  'Kas',
  'Ara',
];
const EN_MONTH_LABELS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function getWeekDayLabels(
  locale: string,
  weekStartDay: number,
): string[] {
  const labels = locale === 'tr' ? TR_DAY_LABELS : EN_DAY_LABELS;
  const reordered: string[] = [];
  for (let i = 0; i < 7; i++) {
    reordered.push(labels[(weekStartDay + i) % 7] ?? '');
  }
  return reordered;
}

export function getEveryOtherDayLabel(
  locale: string,
  weekStartDay: number,
): string[] {
  const labels = getWeekDayLabels(locale, weekStartDay);
  return labels.map((label, index) => (index % 2 === 1 ? label : ''));
}

function getMonthLabels(locale: string): string[] {
  return locale === 'tr' ? TR_MONTH_LABELS : EN_MONTH_LABELS;
}

export function getMonthName(
  locale: string,
  monthIndex: number,
): string {
  const labels = getMonthLabels(locale);
  return labels[monthIndex] ?? '';
}

export function getLastNDays(n: number, locale: string): DayInfo[] {
  const days: DayInfo[] = [];
  const today = new Date();
  const dayLabels = locale === 'tr' ? TR_DAY_LABELS : EN_DAY_LABELS;

  for (let i = n - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    days.push({
      date: formatDateKey(date),
      dayLabel: dayLabels[date.getDay()] ?? '',
      dayNumber: date.getDate(),
    });
  }
  return days;
}

export function calculateStreak(
  completionMap: Map<string, number>,
  dailyTarget: number,
): {current: number; longest: number} {
  if (completionMap.size === 0) {
    return {current: 0, longest: 0};
  }

  const today = new Date();
  let current = 0;
  let longest = 0;

  // Calculate current streak (from today backwards)
  const todayKey = formatDateKey(today);
  const todayValue = completionMap.get(todayKey) ?? 0;
  const startFromYesterday = todayValue < dailyTarget;

  const checkDate = new Date(today);
  if (startFromYesterday) {
    checkDate.setDate(checkDate.getDate() - 1);
  }

  for (let i = 0; i < 365; i++) {
    const dateKey = formatDateKey(checkDate);
    const value = completionMap.get(dateKey) ?? 0;
    if (value >= dailyTarget) {
      current++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  if (!startFromYesterday && todayValue >= dailyTarget) {
    // Already counted today in the loop
  }

  // Calculate longest streak using consecutive calendar days
  const sortedDates = Array.from(completionMap.keys())
    .filter(d => (completionMap.get(d) ?? 0) >= dailyTarget)
    .sort();

  let consecutiveStreak = 0;
  for (let i = 0; i < sortedDates.length; i++) {
    if (i === 0) {
      consecutiveStreak = 1;
    } else {
      const prevKey = sortedDates[i - 1];
      const currKey = sortedDates[i];
      if (!prevKey || !currKey) continue;
      const prev = parseDateKey(prevKey);
      const curr = parseDateKey(currKey);
      const diffDays = Math.round(
        (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24),
      );
      consecutiveStreak = diffDays === 1 ? consecutiveStreak + 1 : 1;
    }
    longest = Math.max(longest, consecutiveStreak);
  }

  return {current, longest};
}

export function getHeatmapDateRange(days = 365): {startDate: Date; endDate: Date} {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - (days - 1));
  return {startDate, endDate};
}

export function getHeatmapMonthLabels(
  startDate: Date,
  endDate: Date,
  weekStartDay: number,
  locale: string,
): MonthLabel[] {
  const monthLabels: MonthLabel[] = [];
  const labels = getMonthLabels(locale);
  const current = new Date(startDate);
  let lastMonthSeen = -1;

  while (current <= endDate) {
    const month = current.getMonth();
    if (month !== lastMonthSeen) {
      const daysSinceStart = Math.floor(
        (current.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
      );
      const adjustedDay = (current.getDay() - weekStartDay + 7) % 7;
      const column = Math.floor((daysSinceStart - adjustedDay + weekStartDay + 6) / 7);
      monthLabels.push({
        label: labels[month] ?? '',
        column: Math.max(0, column),
      });
      lastMonthSeen = month;
    }
    current.setDate(current.getDate() + 1);
  }

  return monthLabels;
}
