import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useColorScheme} from 'nativewind';

import {ACCENT, DARK_THEME, LIGHT_THEME} from '@/config/theme';
import {Card} from '@/components/ui/Card';
import {Text} from '@/components/ui/Text';
import {useSettingsStore} from '@/stores/useSettingsStore';
import {getWeekDayLabels} from '@/lib/dateUtils';
import {cn} from '@/lib/utils';

interface WeeklyBarChartProps {
  className?: string;
  data: number[];
}

const BAR_MAX_HEIGHT = 100;

export function WeeklyBarChart({className, data}: WeeklyBarChartProps) {
  const {t, i18n} = useTranslation();
  const {colorScheme} = useColorScheme();
  const weekStartDay = useSettingsStore(s => s.settings.weekStartDay);
  const dayLabels = getWeekDayLabels(i18n.language, weekStartDay);
  const emptyBarColor = colorScheme === 'dark' ? DARK_THEME.border : LIGHT_THEME.border;

  return (
    <Card className={cn('p-4', className)}>
      <Text variant="label" className="mb-4">
        {t('stats.weeklyOverview')}
      </Text>
      <View className="flex-row items-end justify-between" style={{height: BAR_MAX_HEIGHT + 24}}>
        {data.map((value, index) => {
          const barHeight = Math.max(value * BAR_MAX_HEIGHT, 4);
          return (
            <View key={index} className="flex-1 items-center">
              <View
                style={{
                  height: barHeight,
                  backgroundColor: value > 0 ? ACCENT : emptyBarColor,
                }}
                className="w-6 rounded-t-md"
              />
              <Text variant="caption" className="mt-2 text-xs">
                {dayLabels[index]}
              </Text>
            </View>
          );
        })}
      </View>
    </Card>
  );
}
