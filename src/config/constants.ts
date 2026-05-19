import type {HabitCategory} from '@/types';

export const HABIT_COLORS = [
  '#FF6B6B',
  '#FF922B',
  '#FFA94D',
  '#FFD43B',
  '#A9E34B',
  '#51CF66',
  '#20C997',
  '#38D9A9',
  '#22B8CF',
  '#339AF0',
  '#5C7CFA',
  '#7950F2',
  '#AE3EC9',
  '#CC5DE8',
  '#F06595',
  '#E64980',
  '#FF8787',
  '#D0BFFF',
  '#B197FC',
  '#ADB5BD',
  '#868E96',
] as const;

export const CATEGORIES: {value: HabitCategory; labelKey: string}[] = [
  {value: 'health', labelKey: 'categories.health'},
  {value: 'productivity', labelKey: 'categories.productivity'},
  {value: 'personal_growth', labelKey: 'categories.personal_growth'},
  {value: 'fitness', labelKey: 'categories.fitness'},
  {value: 'mindfulness', labelKey: 'categories.mindfulness'},
  {value: 'custom', labelKey: 'categories.custom'},
];

export const STREAK_PRESETS = [7, 30, 66, 100] as const;

export const DEFAULT_DAILY_TARGET = 1;

export const VIEW_MODES = {
  yearHeatmap: 'yearHeatmap',
  dayColumns: 'dayColumns',
  monthCards: 'monthCards',
} as const;

export const HEATMAP_CELL_SIZE = 12;
export const HEATMAP_CELL_GAP = 3;
export const HEATMAP_DAYS = 365;

export const EMPTY_CELL_COLOR_DARK = '#27272A';
export const EMPTY_CELL_COLOR_LIGHT = '#E4E4E7';
export const TODAY_INDICATOR_COLOR = '#F97316';
