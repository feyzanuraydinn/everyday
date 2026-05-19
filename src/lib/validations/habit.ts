import {z} from 'zod';

import type {Habit} from '@/types';

export const habitReminderSchema = z.object({
  id: z.string().min(1),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  days: z.array(z.number().min(0).max(6)),
});

export const habitSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(500).nullable(),
  icon: z.string().min(1),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  category: z.string().nullable(),
  frequency: z.union([
    z.literal('daily'),
    z.object({daysOfWeek: z.array(z.number().min(0).max(6))}),
  ]),
  trackingMode: z.enum(['step', 'custom_value']),
  dailyTarget: z.number().int().min(1).max(999),
  streakGoal: z.number().int().min(1).nullable(),
  reminders: z.array(habitReminderSchema),
  allowBeyondTarget: z.boolean(),
});

export type HabitFormData = z.infer<typeof habitSchema>;

/** Maps a stored Habit to the form's input shape. `reminders` and
 *  `allowBeyondTarget` were added later, so fall back to safe defaults for
 *  habits saved before they existed. */
export function habitToFormData(habit: Habit): HabitFormData {
  return {
    name: habit.name,
    description: habit.description,
    icon: habit.icon,
    color: habit.color,
    category: habit.category,
    frequency: habit.frequency,
    trackingMode: habit.trackingMode,
    dailyTarget: habit.dailyTarget,
    streakGoal: habit.streakGoal,
    reminders: habit.reminders ?? [],
    allowBeyondTarget: habit.allowBeyondTarget ?? false,
  };
}

