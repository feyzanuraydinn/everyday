import {useTranslation} from 'react-i18next';

import {BottomSheet} from '@/components/ui/BottomSheet';
import {PillRadioGroup, type PillRadioOption} from '@/components/ui/PillRadioGroup';
import {STREAK_PRESETS} from '@/config/constants';

interface StreakGoalSheetProps {
  visible: boolean;
  onClose: () => void;
  value: number | null;
  onSelect: (value: number | null) => void;
}

export function StreakGoalSheet({
  visible,
  onClose,
  value,
  onSelect,
}: StreakGoalSheetProps) {
  const {t} = useTranslation();

  const options: ReadonlyArray<PillRadioOption<number | null>> = [
    {value: null, label: t('common.none')},
    ...STREAK_PRESETS.map<PillRadioOption<number | null>>(p => ({
      value: p,
      label: `${p} ${t('stats.dayUnit')}`,
    })),
  ];

  return (
    <BottomSheet visible={visible} onClose={onClose} title={t('habit.streakGoal')}>
      <PillRadioGroup<number | null>
        options={options}
        value={value}
        onChange={next => {
          onSelect(next);
          onClose();
        }}
        className="flex-wrap gap-3"
        pillClassName="flex-none px-5"
        labelClassName="font-medium text-sm"
      />
    </BottomSheet>
  );
}
