/** Theme-agnostic colors — identical in both light and dark themes */
export const ACCENT = '#7C3AED' as const;
export const MUTED_FOREGROUND = '#71717A' as const;
export const MUTED = '#A1A1AA' as const;
export const ICON_ON_ACCENT = '#FFFFFF' as const;
export const ICON_ON_LIGHT_BG = '#000000' as const;
export const ICON_UNCHECKED = '#52525B' as const;
export const ICON_MUTED_DARK = '#3F3F46' as const;
export const ICON_SUBTLE = '#D4D4D8' as const;
export const DESTRUCTIVE = '#EF4444' as const;
export const RING_BG = '#27272A' as const;
export const BUTTON_OVERLAY = 'rgba(39, 39, 42, 0.9)' as const;
export const BACKDROP_COLOR = 'rgb(0,0,0)' as const;

/** Decorative settings icon colors */
export const SETTINGS_ICON_COLORS = {
  pink: '#EC4899',
  yellow: '#EAB308',
  blue: '#3B82F6',
  green: '#22C55E',
  purple: '#A855F7',
} as const;

export const DARK_THEME = {
  background: '#0A0A0A',
  card: '#1A1A1A',
  border: '#2A2A2A',
  foreground: '#FFFFFF',
  mutedForeground: MUTED_FOREGROUND,
  accent: ACCENT,
  accentForeground: '#FFFFFF',
  destructive: '#EF4444',
  muted: MUTED,
  secondaryBg: '#18181B',
  inputBg: '#27272A',
  inputBorder: '#3F3F46',
  trackFalse: '#3F3F46',
} as const;

export const LIGHT_THEME = {
  background: '#FFFFFF',
  card: '#F4F4F5',
  border: '#E4E4E7',
  foreground: '#09090B',
  mutedForeground: MUTED_FOREGROUND,
  accent: ACCENT,
  accentForeground: '#FFFFFF',
  destructive: '#EF4444',
  muted: MUTED,
  secondaryBg: '#F4F4F5',
  inputBg: '#F4F4F5',
  inputBorder: '#D4D4D8',
  trackFalse: '#D4D4D8',
} as const;

export type ThemeColors = typeof DARK_THEME;
