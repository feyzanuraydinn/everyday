import {View} from 'react-native';
import {useTranslation} from 'react-i18next';

import {Card} from '@/components/ui/Card';
import {Text} from '@/components/ui/Text';
import {ProgressRing} from '@/components/ui/ProgressRing';
import {cn} from '@/lib/utils';

interface StreakCardProps {
  className?: string;
  name: string;
  color: string;
  currentStreak: number;
  longestStreak: number;
  completionRate: number;
}

const RING_SIZE = 44;

export function StreakCard({
  className,
  name,
  color,
  currentStreak,
  longestStreak,
  completionRate,
}: StreakCardProps) {
  const {t} = useTranslation();

  return (
    <Card className={cn('p-4', className)}>
      {/* Habit name centered on top */}
      <View className="mb-3 flex-row items-center justify-center gap-2">
        <View style={{backgroundColor: color}} className="h-2.5 w-2.5 rounded-full" />
        <Text variant="body" className="font-semibold" numberOfLines={1}>
          {name}
        </Text>
      </View>

      {/* Stats row: all 3 columns aligned at bottom via items-end */}
      <View className="flex-row items-end">
        <View className="flex-1 items-center">
          <View className="items-center justify-center" style={{height: RING_SIZE}}>
            <Text variant="h3" className="font-bold">
              {currentStreak}
            </Text>
          </View>
          <Text variant="caption" className="mt-1 text-center text-xs">
            {t('stats.currentStreak')}
          </Text>
        </View>
        <View className="flex-1 items-center">
          <View className="items-center justify-center" style={{height: RING_SIZE}}>
            <Text variant="h3" className="font-bold">
              {longestStreak}
            </Text>
          </View>
          <Text variant="caption" className="mt-1 text-center text-xs">
            {t('stats.longestStreak')}
          </Text>
        </View>
        <View className="flex-1 items-center">
          <ProgressRing rate={completionRate} color={color} size={RING_SIZE} strokeWidth={3.5} />
          <Text variant="caption" className="mt-1 text-center text-xs">
            {t('stats.completionRate')}
          </Text>
        </View>
      </View>
    </Card>
  );
}
