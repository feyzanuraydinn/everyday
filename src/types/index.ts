export type HabitCategory =
  | 'health'
  | 'productivity'
  | 'personal_growth'
  | 'fitness'
  | 'mindfulness'
  | 'custom';

export interface CustomCategory {
  id: string;
  name: string;
  icon: string;
}

export type HabitFrequency = 'daily' | {daysOfWeek: number[]};

export type TrackingMode = 'step' | 'custom_value';

export type ThemeMode = 'dark' | 'light' | 'system';

export type Language = 'tr' | 'en';

export type ViewMode = 'yearHeatmap' | 'dayColumns' | 'monthCards';

export interface HabitReminder {
  id: string;
  time: string; // "HH:mm"
  days: number[]; // 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat, 0=Sun
}

export interface Habit {
  id: string;
  name: string;
  description: string | null;
  icon: string;
  color: string;
  category: string | null;
  frequency: HabitFrequency;
  trackingMode: TrackingMode;
  dailyTarget: number;
  streakGoal: number | null;
  reminders: HabitReminder[];
  allowBeyondTarget: boolean;
  isArchived: boolean;
  sortOrder: number;
  createdAt: string;
}

export interface HabitCompletion {
  id: string;
  habitId: string;
  date: string;
  value: number;
  completedAt: string;
}

export interface Settings {
  userName: string;
  language: Language;
  weekStartDay: number;
  dailyReviewEnabled: boolean;
  dailyReviewTime: string;
  dailyReviewDays: number[];
  notificationTitle: string;
  notificationMessage: string;
  theme: ThemeMode;
}

export interface HeatmapCell {
  date: string;
  column: number;
  row: number;
  fill: string;
  isToday: boolean;
}

export interface MonthLabel {
  label: string;
  column: number;
}

export interface DayInfo {
  date: string;
  dayLabel: string;
  dayNumber: number;
}
