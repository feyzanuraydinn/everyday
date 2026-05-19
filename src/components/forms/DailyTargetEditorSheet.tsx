import {View, Pressable, TextInput} from 'react-native';
import {useTranslation} from 'react-i18next';
import MaterialIcons from '@react-native-vector-icons/material-icons';

import {ICON_ON_ACCENT} from '@/config/theme';
import {BottomSheet} from '@/components/ui/BottomSheet';
import {Card} from '@/components/ui/Card';
import {Text} from '@/components/ui/Text';
import {SegmentedControl} from '@/components/ui/SegmentedControl';
import {haptics} from '@/lib/haptics';

interface DailyTargetEditorSheetProps {
  visible: boolean;
  onClose: () => void;
  dailyTarget: number;
  onDailyTargetChange: (value: number) => void;
  allowBeyond: boolean;
  onAllowBeyondChange: (value: boolean) => void;
}

export function DailyTargetEditorSheet({
  visible,
  onClose,
  dailyTarget,
  onDailyTargetChange,
  allowBeyond,
  onAllowBeyondChange,
}: DailyTargetEditorSheetProps) {
  const {t} = useTranslation();

  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <View className="mb-6 flex-row items-center gap-3">
        <View className="flex-1 flex-row items-center rounded-xl bg-zinc-100 dark:bg-zinc-900 px-4 py-3">
          <TextInput
            value={String(dailyTarget)}
            onChangeText={text => {
              const num = parseInt(text, 10);
              if (!isNaN(num) && num >= 1 && num <= 999) {
                onDailyTargetChange(num);
              }
            }}
            keyboardType="number-pad"
            className="text-lg font-bold text-zinc-900 dark:text-white"
            style={{minWidth: 40}}
            aria-label={t('habit.dailyCompletions')}
          />
          <Text className="ml-2 text-zinc-500">{t('habit.perDay')}</Text>
        </View>
        <Pressable
          onPress={() => {
            haptics.selection();
            onClose();
          }}
          className="h-12 w-12 items-center justify-center rounded-full bg-accent"
          role="button"
          aria-label={t('common.done')}>
          <MaterialIcons name="check" size={24} color={ICON_ON_ACCENT} />
        </Pressable>
      </View>

      <Card className="p-4">
        <Text variant="body" className="font-bold">
          {t('habit.beyondTargetTitle')}
        </Text>
        <Text variant="caption" className="mt-1.5 text-zinc-500">
          {t('habit.beyondTargetDescription')}
        </Text>
        <View className="mt-3">
          <SegmentedControl
            options={[
              {label: t('habit.stopAtTarget'), value: 'stop'},
              {label: t('habit.allowBeyond'), value: 'allow'},
            ]}
            selectedValue={allowBeyond ? 'allow' : 'stop'}
            onValueChange={val => onAllowBeyondChange(val === 'allow')}
          />
        </View>
      </Card>
    </BottomSheet>
  );
}
