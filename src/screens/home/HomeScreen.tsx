import {useMemo} from 'react';
import {View, StyleSheet} from 'react-native';
import {useTranslation} from 'react-i18next';

import {ScreenWrapper} from '@/components/layout/ScreenWrapper';
import {HomeHeader} from '@/components/home/HomeHeader';
import {ViewModeSwitcher} from '@/components/home/ViewModeSwitcher';
import {YearHeatmapView} from '@/components/home/YearHeatmapView';
import {DayColumnsView} from '@/components/home/DayColumnsView';
import {MonthCardGridView} from '@/components/home/MonthCardGridView';
import {EmptyState} from '@/components/shared/EmptyState';
import {useHabitStore} from '@/stores/useHabitStore';
import {useUIStore} from '@/stores/useUIStore';
import {useAppNavigation} from '@/navigation/types';

export function HomeScreen() {
  const {t} = useTranslation();
  const navigation = useAppNavigation();
  const habits = useHabitStore(s => s.habits);
  const activeHabits = useMemo(
    () => habits.filter(h => !h.isArchived).sort((a, b) => a.sortOrder - b.sortOrder),
    [habits],
  );
  const viewMode = useUIStore(s => s.viewMode);
  const hasHabits = activeHabits.length > 0;

  // All 3 views are always mounted (pre-loaded during splash).
  // Hidden views sit behind with opacity 0 + pointerEvents none.
  // This eliminates any first-switch jank.

  return (
    <ScreenWrapper padded={false}>
      <HomeHeader />
      <View className="flex-1">
        {hasHabits ? (
          <View style={styles.container}>
            <View
              style={[
                styles.viewLayer,
                viewMode === 'yearHeatmap'
                  ? styles.active
                  : styles.hidden,
              ]}
              pointerEvents={
                viewMode === 'yearHeatmap' ? 'auto' : 'none'
              }>
              <YearHeatmapView habits={activeHabits} />
            </View>
            <View
              style={[
                styles.viewLayer,
                viewMode === 'dayColumns'
                  ? styles.active
                  : styles.hidden,
              ]}
              pointerEvents={
                viewMode === 'dayColumns' ? 'auto' : 'none'
              }>
              <DayColumnsView habits={activeHabits} />
            </View>
            <View
              style={[
                styles.viewLayer,
                viewMode === 'monthCards'
                  ? styles.active
                  : styles.hidden,
              ]}
              pointerEvents={
                viewMode === 'monthCards' ? 'auto' : 'none'
              }>
              <MonthCardGridView habits={activeHabits} />
            </View>
          </View>
        ) : (
          <EmptyState
            icon="add-circle-outline"
            title={t('home.noHabitsTitle')}
            subtitle={t('home.noHabitsSubtitle')}
            actionLabel={t('home.addHabit')}
            onAction={() => navigation.navigate('AddHabit')}
          />
        )}
      </View>
      {hasHabits ? <ViewModeSwitcher /> : null}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  viewLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  active: {
    opacity: 1,
  },
  hidden: {
    opacity: 0,
  },
});
