import {View} from 'react-native';
import {useTranslation} from 'react-i18next';

import {Card} from '@/components/ui/Card';
import {Text} from '@/components/ui/Text';
import {ProgressRing} from '@/components/ui/ProgressRing';
import {ACCENT} from '@/config/theme';
import {cn} from '@/lib/utils';

interface CompletionRateCardProps {
  className?: string;
  todayRate: number;
  weekRate: number;
  monthRate: number;
}

interface RateColumnProps {
  rate: number;
  label: string;
}

function RateColumn({rate, label}: RateColumnProps) {
  return (
    <View className="flex-1 items-center">
      <ProgressRing
        rate={rate}
        color={ACCENT}
        size={64}
        strokeWidth={5}
        textClassName="text-sm font-bold"
      />
      <Text variant="caption" className="mt-2">
        {label}
      </Text>
    </View>
  );
}

export function CompletionRateCard({
  className,
  todayRate,
  weekRate,
  monthRate,
}: CompletionRateCardProps) {
  const {t} = useTranslation();

  const columns: ReadonlyArray<{key: string; rate: number; label: string}> = [
    {key: 'today', rate: todayRate, label: t('stats.today')},
    {key: 'week', rate: weekRate, label: t('stats.thisWeek')},
    {key: 'month', rate: monthRate, label: t('stats.thisMonth')},
  ];

  return (
    <Card className={cn('p-4', className)}>
      <Text variant="label" className="mb-4">
        {t('stats.overallRate')}
      </Text>
      <View className="flex-row">
        {columns.map(col => (
          <RateColumn key={col.key} rate={col.rate} label={col.label} />
        ))}
      </View>
    </Card>
  );
}
