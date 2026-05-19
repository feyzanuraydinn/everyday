# Everyday

**English** · [Türkçe](README.tr.md)

A modern, offline-first habit tracking app built with React Native. Track daily habits with beautiful visualizations, streak tracking, custom reminders, and multiple view modes.

## Features

- **Multiple View Modes** — Year heatmap (GitHub-style), day columns, and month card grid
- **Streak Tracking** — Current and longest streak calculation with optional streak goals
- **Flexible Tracking** — Step-by-step (tap to increment) or custom value targets per habit
- **Beyond-Target Tracking** — Optionally continue counting past your daily goal
- **Custom Categories** — Built-in categories (Health, Fitness, Productivity, etc.) plus user-created ones with custom icons
- **Push Notifications** — Multiple daily reminders per habit with time selection
- **Dark & Light Themes** — Full theme support across the entire app
- **Bilingual** — English and Turkish language support
- **Data Export/Import** — Full backup and restore of all habits and completions
- **Drag-and-Drop Reorder** — Rearrange habits in your preferred order
- **Smooth Animations** — Slide-down modal transitions with backdrop blur, bounce feedback on completions
- **Offline-First** — All data stored locally with MMKV; no internet required

## Screenshots

<!-- Add screenshots here -->

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native 0.84 (New Architecture / Fabric) |
| UI | React 19, NativeWind (Tailwind CSS), Reanimated 4 |
| Graphics | @shopify/react-native-skia (heatmaps, backdrop blur) |
| Charts | Victory Native |
| Navigation | React Navigation (native-stack) |
| State | Zustand 5 + MMKV persistence |
| Forms | React Hook Form + Zod validation |
| Lists | @shopify/flash-list, react-native-draggable-flatlist |
| Notifications | @notifee/react-native |
| Haptics | react-native-haptic-feedback |
| i18n | react-i18next |
| Language | TypeScript (strict mode) |

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── habits/       # Habit-specific (HabitCard, HabitIcon, HeatMap, Calendar)
│   ├── home/         # Home screen views (YearHeatmap, DayColumns, MonthCards)
│   ├── layout/       # ModalScreen, ScreenHeader, ScreenWrapper
│   ├── shared/       # EmptyState, ConfirmModal, HabitActionSheet
│   ├── stats/        # Statistics charts and breakdowns
│   ├── forms/        # HabitForm, color/icon pickers, reminders
│   └── ui/           # Badge, Button, Text, IconButton, DropdownMenu, etc.
├── config/           # Theme colors and constants
├── hooks/            # Custom hooks (useHabitCompletionMap, useNotifications, etc.)
├── i18n/             # Translation files (en.ts, tr.ts)
├── lib/              # Utilities (dateUtils, haptics, storage, colors)
├── navigation/       # RootNavigator, SettingsNavigator, typed hooks
├── screens/          # Screen components (Home, HabitDetail, Stats, Settings, etc.)
├── stores/           # Zustand stores (habits, completions, settings, categories, UI)
└── types/            # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js >= 22.11
- JDK 17+
- Android Studio with SDK 35
- React Native CLI (`@react-native-community/cli`)

### Installation

```bash
# Clone the repository
git clone https://github.com/feyzanuraydinn/everyday.git
cd everyday

# Install dependencies
npm install
```

### Development

```bash
# Start Metro bundler
npm start

# Run on Android (emulator or connected device)
npm run android

# Run on iOS
npm run ios
```

### Release Build

```bash
# Android APK
cd android && ./gradlew assembleRelease

# The APK will be at:
# android/app/build/outputs/apk/release/app-release.apk
```

## Architecture Highlights

### State Management
All app state is managed through Zustand stores with MMKV persistence. Data is available immediately on app launch without async loading.

### Modal System
Custom modal screens use `presentation: 'transparentModal'` with Reanimated-powered slide-up/down animations and Skia backdrop blur. A `ModalCloseContext` provides animated close functions to child components.

### View Modes
The home screen pre-renders all three view modes simultaneously (year heatmap, day columns, month cards) and toggles visibility with opacity. This eliminates first-switch jank and provides instant transitions.

### Heatmap Rendering
Year heatmaps are rendered using `@shopify/react-native-skia` for GPU-accelerated drawing, enabling smooth 365-cell grids with dynamic color interpolation.

## License

This project is private and not licensed for distribution.
